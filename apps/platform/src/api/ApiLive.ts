import { Auth, CurrentSession, type IssuedSession as IssuedSessionWithSecret } from "@opencap/auth";
import {
	accessLog,
	accessRules,
	bundles,
	conceptAliases,
	conceptLinks,
	concepts,
	Db,
	teams,
	users,
} from "@opencap/db";
import { asc, desc, eq, sql } from "drizzle-orm";
import * as Arr from "effect/Array";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Redacted from "effect/Redacted";
import * as HttpApiBuilder from "effect/http-api/HttpApiBuilder";
import * as HttpApiError from "effect/http-api/HttpApiError";
import { AdminBootstrap } from "../auth/AdminBootstrap.ts";
import {
	AccessLogEntry,
	AccessRule,
	AdminAuthorization,
	Bundle,
	IssuedSession,
	PlatformApi,
	Team,
	User,
} from "./Api.ts";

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

const toBundle = (row: typeof bundles.$inferSelect) =>
	new Bundle({
		id: row.id,
		group: row.group,
		title: row.title,
		description: row.description,
		ownerTeam: row.ownerTeam,
		conceptCount: row.conceptCount,
		sizeBytes: row.sizeBytes,
		updatedAt: DateTime.fromDateUnsafe(row.updatedAt),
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

/** A Date from an ISO string, or null when it is missing or invalid. */
const toDate = (value: string | null): Date | null =>
	Option.getOrNull(Option.map(DateTime.make(value ?? ""), DateTime.toDateUtc));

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
				"putUser",
				Effect.fn("PlatformApi.putUser")(function* ({ params, payload }) {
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
						if (owner !== undefined && owner.id !== params.userId) {
							return yield* new HttpApiError.Conflict();
						}
					}
					const passwordHash =
						payload.password === undefined
							? undefined
							: yield* auth.hashPassword(payload.password);
					// Drizzle leaves fields that are undefined unchanged.
					const changes = {
						name: payload.name,
						role: payload.role,
						teamId: payload.teamId,
						email,
						isAdmin: payload.isAdmin,
						passwordHash,
					};
					const [row] = yield* db
						.insert(users)
						.values({ id: params.userId, ...changes })
						.onConflictDoUpdate({ target: users.id, set: changes })
						.returning()
						.pipe(Effect.orDie);
					// A demoted admin, or one whose password changed, signs in again.
					if (payload.isAdmin === false || passwordHash !== undefined) {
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
				db
					.select()
					.from(bundles)
					.orderBy(asc(bundles.id))
					.pipe(
						Effect.map((rows) => rows.map(toBundle)),
						Effect.orDie,
					),
			)
			.handle(
				"updateBundle",
				Effect.fn("PlatformApi.updateBundle")(function* ({ params, payload }) {
					if (payload.ownerTeam !== null) {
						const team = yield* db.query.teams
							.findFirst({ where: { id: payload.ownerTeam }, columns: { id: true } })
							.pipe(Effect.orDie);
						if (team === undefined) {
							return yield* new HttpApiError.NotFound();
						}
					}
					const now = yield* DateTime.now;
					const rows = yield* db
						.update(bundles)
						.set({ ownerTeam: payload.ownerTeam, updatedAt: DateTime.toDateUtc(now) })
						.where(eq(bundles.id, `${params.group}/${params.name}`))
						.returning()
						.pipe(Effect.orDie);
					const [row] = rows;
					if (row === undefined) {
						return yield* new HttpApiError.NotFound();
					}
					return toBundle(row);
				}),
			)
			.handle(
				"putBundle",
				Effect.fn("PlatformApi.putBundle")(function* ({ params, payload }) {
					const id = `${params.group}/${params.name}`;
					const group = params.group === "account" ? "account" : "portfolio";
					const now = DateTime.toDateUtc(yield* DateTime.now);
					const values = {
						title: payload.title,
						description: payload.description,
						ownerTeam: payload.ownerTeam,
						okfVersion: payload.okfVersion,
						conceptCount: 0,
						sizeBytes: 0,
						updatedAt: now,
					};
					// Re-registering replaces every concept; links, aliases and the
					// search index follow through cascades and triggers.
					yield* db.delete(concepts).where(eq(concepts.bundleId, id)).pipe(Effect.orDie);
					const [row] = yield* db
						.insert(bundles)
						.values({ id, group, ...values })
						.onConflictDoUpdate({ target: bundles.id, set: values })
						.returning()
						.pipe(Effect.orDie);
					return toBundle(row!);
				}),
			)
			.handle(
				"addConcepts",
				Effect.fn("PlatformApi.addConcepts")(function* ({ params, payload }) {
					const bundleId = `${params.group}/${params.name}`;
					const bundle = yield* db.query.bundles
						.findFirst({ where: { id: bundleId }, columns: { id: true } })
						.pipe(Effect.orDie);
					if (bundle === undefined) {
						return yield* new HttpApiError.NotFound();
					}
					const rows = payload.concepts.map((concept) => ({
						id: `${bundleId}/${concept.path}`,
						bundleId,
						path: concept.path,
						type: concept.type,
						title: concept.title,
						description: concept.description,
						sensitivity: concept.sensitivity,
						tags: concept.tags,
						frontmatter: concept.frontmatter,
						body: concept.body,
						generatedAt: toDate(concept.generatedAt),
						staleAfter: toDate(concept.staleAfter),
					}));
					// D1 binds at most 100 parameters per statement.
					yield* Effect.forEach(
						Arr.chunksOf(rows, 8),
						(chunk) => db.insert(concepts).values(chunk).pipe(Effect.orDie),
						{ discard: true },
					);
					const links = payload.concepts.flatMap((concept) => {
						const seen = new Set<string>();
						return concept.links.flatMap((link) => {
							if (seen.has(link.toPath)) {
								return [];
							}
							seen.add(link.toPath);
							return [
								{
									fromConceptId: `${bundleId}/${concept.path}`,
									toPath: link.toPath,
									label: link.label,
								},
							];
						});
					});
					yield* Effect.forEach(
						Arr.chunksOf(links, 30),
						(chunk) => db.insert(conceptLinks).values(chunk).pipe(Effect.orDie),
						{ discard: true },
					);
					const aliases = payload.concepts.flatMap((concept) =>
						concept.aliases.map((alias) => ({
							bundleId,
							alias,
							conceptId: `${bundleId}/${concept.path}`,
						})),
					);
					yield* Effect.forEach(
						Arr.chunksOf(aliases, 30),
						(chunk) =>
							db
								.insert(conceptAliases)
								.values(chunk)
								.onConflictDoNothing()
								.pipe(Effect.orDie),
						{ discard: true },
					);
					return { added: rows.length };
				}),
			)
			.handle(
				"finalizeBundle",
				Effect.fn("PlatformApi.finalizeBundle")(function* ({ params }) {
					const id = `${params.group}/${params.name}`;
					yield* db
						.run(
							sql`update concept_links set to_concept_id = (
								select c.id from concepts c where c.bundle_id = ${id} and c.path = concept_links.to_path
							) where from_concept_id in (select id from concepts where bundle_id = ${id})`,
						)
						.pipe(Effect.orDie);
					const stats = yield* db
						.get<{ n: number; size: number; latest: number | null }>(
							sql`select count(*) as n, coalesce(sum(length(body)), 0) as size, max(generated_at) as latest
							from concepts where bundle_id = ${id}`,
						)
						.pipe(Effect.orDie);
					const now = DateTime.toDateUtc(yield* DateTime.now);
					const rows = yield* db
						.update(bundles)
						.set({
							conceptCount: stats?.n ?? 0,
							sizeBytes: stats?.size ?? 0,
							sourceUpdatedAt:
								stats?.latest === null || stats?.latest === undefined
									? null
									: DateTime.toDateUtc(DateTime.makeUnsafe(stats.latest)),
							updatedAt: now,
						})
						.where(eq(bundles.id, id))
						.returning()
						.pipe(Effect.orDie);
					const [row] = rows;
					if (row === undefined) {
						return yield* new HttpApiError.NotFound();
					}
					return toBundle(row);
				}),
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
			.handle(
				"deleteBundle",
				Effect.fn("PlatformApi.deleteBundle")(function* ({ params }) {
					const rows = yield* db
						.delete(bundles)
						.where(eq(bundles.id, `${params.group}/${params.name}`))
						.returning({ id: bundles.id })
						.pipe(Effect.orDie);
					yield* requireRow(rows);
				}),
			);
	}),
);

/** The platform's HTTP API routes. Needs `Auth` and `Db`. */
export const ApiLive = HttpApiBuilder.layer(PlatformApi).pipe(
	Layer.provide([AuthGroupLive, AdminGroupLive]),
	Layer.provide(AdminAuthorizationLive),
);
