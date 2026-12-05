import {
	AccessLogEntry,
	AccessRule,
	AdminAuthorization,
	Bundle,
	BundleFile,
	BundleFileSummary,
	IssuedSession,
	PlatformApi,
	SessionAuthorization,
	Team,
	User,
	type UserFields,
} from "@opencap/api";
import { Auth, CurrentSession, type IssuedSession as IssuedSessionWithSecret } from "@opencap/auth";
import { accessLog, accessRules, Db, teams, users } from "@opencap/db";
import {
	type BundleFileContent,
	type BundleFileEntry,
	type BundleRow,
	BundleService,
} from "@opencap/storage";
import { and, asc, desc, eq } from "drizzle-orm";
import * as Arr from "effect/Array";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Random from "effect/Random";
import * as Redacted from "effect/Redacted";
import * as HttpApiBuilder from "effect/http-api/HttpApiBuilder";
import * as HttpApiError from "effect/http-api/HttpApiError";
import { AdminBootstrap } from "../auth/AdminBootstrap.ts";
import { Knowledge } from "../knowledge/Knowledge.ts";

const toTeam = (row: typeof teams.$inferSelect) =>
	new Team({ id: row.id, name: row.name, description: row.description });

const toUser = (row: typeof users.$inferSelect) =>
	new User({
		id: row.id,
		name: row.name,
		role: row.role,
		teamId: row.teamId,
		email: row.email,
		isAdmin: row.isAdmin,
		hasPassword: row.passwordHash !== null,
	});

const toBundle = (row: BundleRow) =>
	new Bundle({
		id: row.id,
		group: row.group,
		title: row.title,
		description: row.description,
		ownerTeam: row.ownerTeam,
		okfVersion: row.okfVersion,
		conceptCount: row.conceptCount,
		sizeBytes: row.sizeBytes,
		registeredAt: DateTime.fromDateUnsafe(row.registeredAt),
		updatedAt: DateTime.fromDateUnsafe(row.updatedAt),
	});

const toBundleFileSummary = (entry: BundleFileEntry) =>
	new BundleFileSummary({
		path: entry.path,
		sizeBytes: entry.sizeBytes,
		etag: entry.etag,
		updatedAt: entry.updatedAt,
	});

const toBundleFile = (file: BundleFileContent) =>
	new BundleFile({
		path: file.path,
		content: file.content,
		sizeBytes: file.sizeBytes,
		etag: file.etag,
		updatedAt: file.updatedAt,
	});

const toIssued = (issued: IssuedSessionWithSecret) =>
	new IssuedSession({ token: Redacted.value(issued.token), session: issued.session });

const toRule = (row: typeof accessRules.$inferSelect) =>
	new AccessRule({
		id: row.id,
		subjectKind: row.subjectKind,
		subjectId: row.subjectId,
		bundlePattern: row.bundlePattern,
		sensitivity: row.sensitivity,
		effect: row.effect,
		reason: row.reason,
	});

/**
 * Ids to try, in order, for a new user without one: the name as a slug, such
 * as `delphine-achterberg`, then the slug with a counter, then the slug with
 * `randomSuffix` once the counter runs out (names without Latin letters all
 * share the slug `user`).
 */
const userIdCandidates = (name: string, randomSuffix: string) => {
	const slug =
		name
			.normalize("NFKD")
			.replaceAll(/[\u0300-\u036f]/g, "")
			.toLowerCase()
			.replaceAll(/[^a-z0-9]+/g, "-")
			.slice(0, 48)
			.replaceAll(/^-+|-+$/g, "") || "user";
	return [slug, ...Arr.makeBy(19, (i) => `${slug}-${i + 2}`), `${slug}-${randomSuffix}`];
};

/** Fails with an empty 404 when an update or delete matched no row. */
const requireRow = (rows: ReadonlyArray<{ readonly id: string }>) =>
	rows.length === 0 ? Effect.fail(new HttpApiError.NotFound()) : Effect.void;

export const AdminAuthorizationLive = Layer.effect(
	AdminAuthorization,
	Effect.gen(function* () {
		const auth = yield* Auth;
		return AdminAuthorization.of({
			bearer: (httpEffect, { credential }) =>
				Effect.provideServiceEffect(
					httpEffect,
					CurrentSession,
					auth
						.authenticate(credential, "admin")
						.pipe(Effect.mapError(() => new HttpApiError.Unauthorized())),
				),
		});
	}),
);

export const SessionAuthorizationLive = Layer.effect(
	SessionAuthorization,
	Effect.gen(function* () {
		const auth = yield* Auth;
		return SessionAuthorization.of({
			bearer: (httpEffect, { credential }) =>
				Effect.provideServiceEffect(
					httpEffect,
					CurrentSession,
					auth.authenticate(credential, "admin").pipe(
						Effect.catch(() => auth.authenticate(credential, "agent")),
						Effect.mapError(() => new HttpApiError.Unauthorized()),
					),
				),
		});
	}),
);

const AuthGroupLive = HttpApiBuilder.group(
	PlatformApi,
	"auth",
	Effect.fn("AuthGroupLive")(function* (handlers) {
		const auth = yield* Auth;
		return handlers
			.handle(
				"login",
				Effect.fn("PlatformApi.login")(function* ({ payload }) {
					const bootstrap = yield* Effect.orDie(AdminBootstrap);
					if (Option.isSome(bootstrap)) {
						yield* auth.ensureAdmin({ ...bootstrap.value, name: "Platform admin" });
					}
					const issued = yield* auth
						.login(payload.email, payload.password)
						.pipe(Effect.mapError(() => new HttpApiError.Unauthorized()));
					return toIssued(issued);
				}),
			)
			.handle(
				"logout",
				Effect.fn("PlatformApi.logout")(function* () {
					const session = yield* CurrentSession;
					yield* auth.revokeSession(session.sessionId);
				}),
			)
			.handle("me", () => CurrentSession);
	}),
);

const AdminGroupLive = HttpApiBuilder.group(
	PlatformApi,
	"admin",
	Effect.fn("AdminGroupLive")(function* (handlers) {
		const auth = yield* Auth;
		const db = yield* Db;
		const bundleService = yield* BundleService;

		/**
		 * Checks the fields an admin sets on the user `userId` (a new user when
		 * undefined) and turns them into column values. Fails with NotFound for
		 * an unknown team and Conflict for an email another user has. Drizzle
		 * leaves fields that are undefined unchanged.
		 */
		const userChanges = Effect.fnUntraced(function* (
			userId: string | undefined,
			payload: UserFields,
		) {
			if (payload.teamId !== undefined && payload.teamId !== null) {
				const team = yield* db.query.teams
					.findFirst({ where: { id: payload.teamId }, columns: { id: true } })
					.pipe(Effect.orDie);
				if (team === undefined) {
					return yield* new HttpApiError.NotFound();
				}
			}
			const email =
				payload.email === undefined || payload.email === null
					? payload.email
					: payload.email.trim().toLowerCase();
			if (email !== undefined && email !== null) {
				const owner = yield* db.query.users
					.findFirst({ where: { email }, columns: { id: true } })
					.pipe(Effect.orDie);
				if (owner !== undefined && owner.id !== userId) {
					return yield* new HttpApiError.Conflict();
				}
			}
			const passwordHash =
				payload.password === undefined
					? undefined
					: yield* auth.hashPassword(payload.password);
			return {
				name: payload.name,
				role: payload.role,
				teamId: payload.teamId,
				email,
				isAdmin: payload.isAdmin,
				passwordHash,
			};
		});

		return handlers
			.handle("listTeams", () =>
				db
					.select()
					.from(teams)
					.orderBy(asc(teams.id))
					.pipe(
						Effect.map((rows) => rows.map(toTeam)),
						Effect.orDie,
					),
			)
			.handle("putTeam", ({ params, payload }) =>
				db
					.insert(teams)
					.values({
						id: params.teamId,
						name: payload.name,
						description: payload.description ?? null,
					})
					.onConflictDoUpdate({
						target: teams.id,
						set: {
							name: payload.name,
							description: payload.description,
						},
					})
					.returning()
					.pipe(
						Effect.map(([row]) => toTeam(row!)),
						Effect.orDie,
					),
			)
			.handle(
				"deleteTeam",
				Effect.fn("PlatformApi.deleteTeam")(function* ({ params }) {
					// A bundle's owner is not a foreign key, so check it here.
					const owned = yield* db.query.bundles
						.findFirst({ where: { ownerTeam: params.teamId }, columns: { id: true } })
						.pipe(Effect.orDie);
					if (owned !== undefined) {
						return yield* new HttpApiError.Conflict();
					}
					const rows = yield* db
						.delete(teams)
						.where(eq(teams.id, params.teamId))
						.returning({ id: teams.id })
						.pipe(Effect.orDie);
					return yield* requireRow(rows);
				}),
			)
			.handle("listUsers", () =>
				db
					.select()
					.from(users)
					.orderBy(asc(users.id))
					.pipe(
						Effect.map((rows) => rows.map(toUser)),
						Effect.orDie,
					),
			)
			.handle(
				"createUser",
				Effect.fn("PlatformApi.createUser")(function* ({ payload }) {
					const { id, ...fields } = payload;
					const values = yield* userChanges(undefined, fields);
					const candidates =
						id === undefined
							? userIdCandidates(
									fields.name,
									(yield* Random.nextIntBetween(0, 36 ** 6))
										.toString(36)
										.padStart(6, "0"),
								)
							: [id];
					for (const candidate of candidates) {
						// Skips a taken id (or an email taken since the check) instead of overwriting it.
						const [row] = yield* db
							.insert(users)
							.values({ id: candidate, ...values })
							.onConflictDoNothing()
							.returning()
							.pipe(Effect.orDie);
						if (row !== undefined) {
							return toUser(row);
						}
					}
					return yield* new HttpApiError.Conflict();
				}),
			)
			.handle(
				"getUser",
				Effect.fn("PlatformApi.getUser")(function* ({ params }) {
					const row = yield* db.query.users
						.findFirst({ where: { id: params.userId } })
						.pipe(Effect.orDie);
					if (row === undefined) {
						return yield* new HttpApiError.NotFound();
					}
					return toUser(row);
				}),
			)
			.handle(
				"putUser",
				Effect.fn("PlatformApi.putUser")(function* ({ params, payload }) {
					const changes = yield* userChanges(params.userId, payload);
					const [row] = yield* db
						.insert(users)
						.values({ id: params.userId, ...changes })
						.onConflictDoUpdate({ target: users.id, set: changes })
						.returning()
						.pipe(Effect.orDie);
					// A demoted admin, or one whose password changed, signs in again.
					if (payload.isAdmin === false || changes.passwordHash !== undefined) {
						yield* auth.revokeUserSessions(params.userId, "admin");
					}
					return toUser(row!);
				}),
			)
			.handle(
				"deleteUser",
				Effect.fn("PlatformApi.deleteUser")(function* ({ params }) {
					const rows = yield* db
						.delete(users)
						.where(eq(users.id, params.userId))
						.returning({ id: users.id })
						.pipe(Effect.orDie);
					yield* requireRow(rows);
					// Rules naming the user would otherwise apply to the next user given this id.
					yield* db
						.delete(accessRules)
						.where(
							and(
								eq(accessRules.subjectKind, "user"),
								eq(accessRules.subjectId, params.userId),
							),
						)
						.pipe(Effect.orDie);
				}),
			)
			.handle("issueSession", ({ params, payload }) =>
				auth
					.issueSession({
						userId: params.userId,
						kind: "agent",
						lifetime:
							payload.lifetimeHours === undefined
								? undefined
								: Duration.hours(payload.lifetimeHours),
					})
					.pipe(
						Effect.map(toIssued),
						Effect.mapError(() => new HttpApiError.NotFound()),
					),
			)
			.handle(
				"revokeSession",
				Effect.fn("PlatformApi.revokeSession")(function* ({ params }) {
					const row = yield* db.query.sessions
						.findFirst({ where: { id: params.sessionId }, columns: { id: true } })
						.pipe(Effect.orDie);
					if (row === undefined) {
						return yield* new HttpApiError.NotFound();
					}
					return yield* Effect.asVoid(auth.revokeSession(params.sessionId));
				}),
			)
			.handle("listBundles", () =>
				bundleService.listBundles.pipe(Effect.map((rows) => rows.map(toBundle))),
			)
			.handle("putBundle", ({ params, payload }) =>
				bundleService
					.upsertBundle({
						group: params.group,
						name: params.name,
						title: payload.title,
						description: payload.description,
						ownerTeam: payload.ownerTeam,
					})
					.pipe(
						Effect.map(toBundle),
						Effect.catchTag("TeamNotFound", () =>
							Effect.fail(new HttpApiError.NotFound()),
						),
					),
			)
			.handle("updateBundle", ({ params, payload }) =>
				bundleService
					.updateBundle(`${params.group}/${params.name}`, {
						title: payload.title,
						description: payload.description,
						ownerTeam: payload.ownerTeam,
					})
					.pipe(
						Effect.map(toBundle),
						Effect.catchTags({
							BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							TeamNotFound: () => Effect.fail(new HttpApiError.NotFound()),
						}),
					),
			)
			.handle("listAccessRules", () =>
				db
					.select()
					.from(accessRules)
					.orderBy(asc(accessRules.id))
					.pipe(
						Effect.map((rows) => rows.map(toRule)),
						Effect.orDie,
					),
			)
			.handle(
				"putAccessRules",
				Effect.fn("PlatformApi.putAccessRules")(function* ({ payload }) {
					yield* db.delete(accessRules).pipe(Effect.orDie);
					const inserted = yield* Effect.forEach(
						Arr.chunksOf(payload.rules, 12),
						(chunk) =>
							db
								.insert(accessRules)
								.values([...chunk])
								.returning()
								.pipe(Effect.orDie),
					);
					return inserted.flat().map(toRule);
				}),
			)
			.handle("listAccessLog", ({ query }) =>
				db
					.select()
					.from(accessLog)
					.where(
						query.sessionId === undefined
							? undefined
							: eq(accessLog.sessionId, query.sessionId),
					)
					.orderBy(desc(accessLog.id))
					.limit(Math.min(Math.max(Math.trunc(query.limit ?? 500), 1), 5000))
					.pipe(
						Effect.map((rows) =>
							rows.map(
								(row) =>
									new AccessLogEntry({
										id: row.id,
										at: row.createdAt.toISOString(),
										sessionId: row.sessionId,
										userId: row.userId,
										action: row.action,
										bundleId: row.bundleId,
										conceptId: row.conceptId,
										query: row.query,
										decision: row.decision,
										ruleId: row.ruleId,
										reason: row.reason,
									}),
							),
						),
						Effect.orDie,
					),
			)
			.handle("deleteBundle", ({ params }) =>
				bundleService.deleteBundle(`${params.group}/${params.name}`).pipe(
					Effect.catchTags({
						BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
						StorageError: (error) => Effect.die(error),
					}),
				),
			);
	}),
);

const BundlesGroupLive = HttpApiBuilder.group(
	PlatformApi,
	"bundles",
	Effect.fn("BundlesGroupLive")(function* (handlers) {
		const bundleService = yield* BundleService;
		const knowledge = yield* Knowledge;
		return handlers
			.handle("list", () =>
				bundleService.listBundles.pipe(Effect.map((rows) => rows.map(toBundle))),
			)
			.handle("get", ({ params }) =>
				bundleService.getBundle(`${params.group}/${params.name}`).pipe(
					Effect.map(toBundle),
					Effect.catchTag("BundleNotFound", () =>
						Effect.fail(new HttpApiError.NotFound()),
					),
				),
			)
			.handle(
				"listFiles",
				Effect.fn("PlatformApi.listFiles")(function* ({ params }) {
					const bundleId = `${params.group}/${params.name}`;
					const session = yield* CurrentSession;
					const files = yield* bundleService.listFiles(bundleId).pipe(
						Effect.catchTags({
							BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							StorageError: (error) => Effect.die(error),
						}),
					);
					const readable = new Set(
						yield* knowledge
							.fileFilter(
								session,
								bundleId,
								files.map((file) => file.path),
							)
							.pipe(Effect.mapError(() => new HttpApiError.NotFound())),
					);
					return files.filter((file) => readable.has(file.path)).map(toBundleFileSummary);
				}),
			)
			.handle(
				"getFile",
				Effect.fn("PlatformApi.getFile")(function* ({ params, query }) {
					const bundleId = `${params.group}/${params.name}`;
					const session = yield* CurrentSession;
					const serve = yield* knowledge
						.fileRead(session, bundleId, query.path)
						.pipe(Effect.mapError(() => new HttpApiError.NotFound()));
					const file = yield* bundleService.readFile(bundleId, query.path).pipe(
						Effect.catchTags({
							BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							BundleFileNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							InvalidBundlePath: () => Effect.fail(new HttpApiError.BadRequest()),
							StorageError: (error) => Effect.die(error),
						}),
					);
					return toBundleFile({
						...file,
						content: yield* serve(file).pipe(
							Effect.mapError(() => new HttpApiError.NotFound()),
						),
					});
				}),
			)
			.handle(
				"putFile",
				Effect.fn("PlatformApi.putFile")(function* ({ params, query, payload }) {
					const bundleId = `${params.group}/${params.name}`;
					yield* knowledge
						.fileWrite(yield* CurrentSession, bundleId, {
							path: query.path,
							content: payload.content,
						})
						.pipe(Effect.mapError(() => new HttpApiError.Forbidden()));
					return yield* bundleService
						.writeFile(bundleId, query.path, payload.content, {
							createOnly: payload.createOnly,
						})
						.pipe(
							Effect.map(toBundleFile),
							Effect.catchTags({
								BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
								BundleFileAlreadyExists: () =>
									Effect.fail(new HttpApiError.Conflict()),
								InvalidBundlePath: () => Effect.fail(new HttpApiError.BadRequest()),
								StorageError: (error) => Effect.die(error),
							}),
						);
				}),
			)
			.handle(
				"deleteFile",
				Effect.fn("PlatformApi.deleteFile")(function* ({ params, query }) {
					const bundleId = `${params.group}/${params.name}`;
					yield* knowledge
						.fileWrite(yield* CurrentSession, bundleId)
						.pipe(Effect.mapError(() => new HttpApiError.Forbidden()));
					yield* bundleService.deleteFile(bundleId, query.path).pipe(
						Effect.catchTags({
							BundleNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							BundleFileNotFound: () => Effect.fail(new HttpApiError.NotFound()),
							InvalidBundlePath: () => Effect.fail(new HttpApiError.BadRequest()),
							StorageError: (error) => Effect.die(error),
						}),
					);
				}),
			);
	}),
);

/** The platform's HTTP API routes. Needs `Auth`, `Db` and `BundleService`. */
export const ApiLive = HttpApiBuilder.layer(PlatformApi).pipe(
	Layer.provide([
		AuthGroupLive,
		AdminGroupLive,
		BundlesGroupLive.pipe(Layer.provide(Knowledge.layer)),
	]),
	Layer.provide([AdminAuthorizationLive, SessionAuthorizationLive]),
);
