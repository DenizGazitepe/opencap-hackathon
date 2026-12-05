import { AdminAuthorization, PlatformApi, SessionAuthorization } from "@opencap/api";
import { Auth, CurrentSession } from "@opencap/auth";
import { accessLog, accessRules, Db, teams, users } from "@opencap/db";
import { BundleService } from "@opencap/storage";
import { and, asc, eq } from "drizzle-orm";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as HttpApiBuilder from "effect/http-api/HttpApiBuilder";
import * as HttpApiError from "effect/http-api/HttpApiError";
import { BundleAccess } from "../access/BundleAccess.ts";
import { AdminBootstrap } from "../auth/AdminBootstrap.ts";
import {
	toAccessLogEntry,
	toAccessRule,
	toBundle,
	toBundleFile,
	toBundleFileSummary,
	toIssued,
	toTeam,
	toUser,
} from "./convert.ts";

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
			.handle("listAccessRules", () =>
				db
					.select()
					.from(accessRules)
					.orderBy(asc(accessRules.id))
					.pipe(
						Effect.map((rows) => rows.map(toAccessRule)),
						Effect.orDie,
					),
			)
			.handle(
				"createAccessRule",
				Effect.fn("PlatformApi.createAccessRule")(function* ({ payload }) {
					if ((payload.subjectKind === "everyone") !== (payload.subjectId === null)) {
						return yield* new HttpApiError.BadRequest();
					}
					const [row] = yield* db
						.insert(accessRules)
						.values({
							subjectKind: payload.subjectKind,
							subjectId: payload.subjectId,
							bundlePattern: payload.bundlePattern,
							sensitivity: payload.sensitivity,
							effect: payload.effect,
							permission: payload.permission ?? "read",
							reason: payload.reason,
						})
						.returning()
						.pipe(Effect.orDie);
					return toAccessRule(row!);
				}),
			)
			.handle(
				"deleteAccessRule",
				Effect.fn("PlatformApi.deleteAccessRule")(function* ({ params }) {
					const rows = yield* db
						.delete(accessRules)
						.where(eq(accessRules.id, params.ruleId))
						.returning({ id: accessRules.id })
						.pipe(Effect.orDie);
					return yield* rows.length === 0 ? notFound() : Effect.void;
				}),
			)
			.handle("listAccessLog", ({ query }) =>
				db
					.select()
					.from(accessLog)
					.where(
						and(
							query.sessionId === undefined
								? undefined
								: eq(accessLog.sessionId, query.sessionId),
							query.userId === undefined
								? undefined
								: eq(accessLog.userId, query.userId),
						),
					)
					.orderBy(asc(accessLog.id))
					.pipe(
						Effect.map((rows) => rows.map(toAccessLogEntry)),
						Effect.orDie,
					),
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

const notFound = () => Effect.fail(new HttpApiError.NotFound());
const badRequest = () => Effect.fail(new HttpApiError.BadRequest());
const forbidden = () => Effect.fail(new HttpApiError.Forbidden());

/**
 * The bundle routes for any signed-in session. They go through
 * `BundleAccess`, so an agent token gets the same view here as over MCP.
 */
const BundlesGroupLive = HttpApiBuilder.group(
	PlatformApi,
	"bundles",
	Effect.fn("BundlesGroupLive")(function* (handlers) {
		const access = yield* BundleAccess;
		return handlers
			.handle("list", () =>
				access.listBundles.pipe(
					Effect.map((visible) => visible.map((entry) => toBundle(entry.row))),
				),
			)
			.handle("get", ({ params }) =>
				access
					.getBundle(`${params.group}/${params.name}`)
					.pipe(Effect.map(toBundle), Effect.catchTag("BundleNotFound", notFound)),
			)
			.handle("listFiles", ({ params }) =>
				access.listFiles(`${params.group}/${params.name}`).pipe(
					Effect.map((files) => files.map(toBundleFileSummary)),
					Effect.catchTags({
						BundleNotFound: notFound,
						StorageError: (error) => Effect.die(error),
					}),
				),
			)
			.handle("getFile", ({ params, query }) =>
				access.readFile(`${params.group}/${params.name}`, query.path).pipe(
					Effect.map(toBundleFile),
					Effect.catchTags({
						BundleNotFound: notFound,
						BundleFileNotFound: notFound,
						InvalidBundlePath: badRequest,
						StorageError: (error) => Effect.die(error),
					}),
				),
			)
			.handle("putFile", ({ params, query, payload }) =>
				access
					.writeFile(`${params.group}/${params.name}`, query.path, payload.content, {
						createOnly: payload.createOnly,
					})
					.pipe(
						Effect.map(toBundleFile),
						Effect.catchTags({
							BundleNotFound: notFound,
							BundleFileAlreadyExists: () => Effect.fail(new HttpApiError.Conflict()),
							InvalidBundlePath: badRequest,
							WriteDenied: forbidden,
							StorageError: (error) => Effect.die(error),
						}),
					),
			)
			.handle("deleteFile", ({ params, query }) =>
				access.deleteFile(`${params.group}/${params.name}`, query.path).pipe(
					Effect.catchTags({
						BundleNotFound: notFound,
						BundleFileNotFound: notFound,
						InvalidBundlePath: badRequest,
						WriteDenied: forbidden,
						StorageError: (error) => Effect.die(error),
					}),
				),
			);
	}),
);

/** The platform's HTTP API routes. Needs `Auth`, `Db`, `BundleService` and `BundleAccess`. */
export const ApiLive = HttpApiBuilder.layer(PlatformApi).pipe(
	Layer.provide([AuthGroupLive, AdminGroupLive, BundlesGroupLive]),
	Layer.provide([AdminAuthorizationLive, SessionAuthorizationLive]),
);
