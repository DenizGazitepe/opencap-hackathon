import { Auth, CurrentSession, type IssuedSession as IssuedSessionWithSecret } from "@opencap/auth";
import { bundles, Db, teams, users } from "@opencap/db";
import { asc, eq } from "drizzle-orm";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Redacted from "effect/Redacted";
import * as HttpApiBuilder from "effect/http-api/HttpApiBuilder";
import * as HttpApiError from "effect/http-api/HttpApiError";
import { AdminBootstrap } from "../auth/AdminBootstrap.ts";
import { AdminAuthorization, Bundle, IssuedSession, PlatformApi, Team, User } from "./Api.ts";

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
