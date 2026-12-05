import { Db, sessions, users, viewTokens } from "@opencap/db";
import { and, eq, isNull } from "drizzle-orm";
import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as Kdf from "effect/crypto/Kdf";
import * as Password from "effect/crypto/Password";
import * as SecureRandom from "effect/crypto/SecureRandom";
import * as DateTime from "effect/DateTime";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import {
	AuthSession,
	InvalidCredentials,
	type IssuedSession,
	Principal,
	type SessionKind,
	Unauthenticated,
	UserNotFound,
} from "./Domain.ts";
import * as Token from "./Token.ts";

/** How long a newly issued session of each kind authenticates. */
export interface SessionLifetimes {
	readonly agent: Duration.Input;
	readonly admin: Duration.Input;
}

/** How long a view token from `issueViewToken` reads its session's workspace. */
export const viewTokenLifetime = Duration.hours(12);

export const defaultLifetimes: SessionLifetimes = {
	agent: Duration.days(30),
	admin: Duration.hours(12),
};

/**
 * PBKDF2-SHA256 at 100,000 iterations, the most the Workers runtime allows.
 * Hashes record their parameters, so raising this later keeps old ones valid.
 */
export const passwordAlgorithm = Kdf.pbkdf2({ hash: Digest.sha256, iterations: 100_000 });

type UserRow = typeof users.$inferSelect;

const toPrincipal = (user: UserRow) =>
	new Principal({
		userId: user.id,
		name: user.name,
		role: user.role,
		teamId: user.teamId,
		isAdmin: user.isAdmin,
	});

/**
 * Sessions and sign-in for the platform. Agent sessions authenticate MCP
 * clients; admin sessions authenticate the admin API and need a user with
 * `isAdmin`. Clients hold random bearer tokens, and the database only stores
 * their SHA-256 hashes.
 */
export class Auth extends Context.Service<
	Auth,
	{
		/** Starts a session for a user and returns its token, shown only this once. */
		readonly issueSession: (options: {
			readonly userId: string;
			readonly kind: SessionKind;
			readonly lifetime?: Duration.Input | undefined;
		}) => Effect.Effect<IssuedSession, UserNotFound>;
		/** Checks a bearer token for a session of `kind` that is live right now. */
		readonly authenticate: (
			token: Redacted.Redacted,
			kind: SessionKind,
		) => Effect.Effect<AuthSession, Unauthenticated>;
		/** Revokes a session; `false` when no live session has this id. */
		/**
		 * A read-only token for the inline view of an agent session, valid for
		 * `viewTokenLifetime` and never longer than the session itself.
		 */
		readonly issueViewToken: (session: AuthSession) => Effect.Effect<Redacted.Redacted>;
		/** The live agent session a view token belongs to. */
		readonly authenticateView: (
			token: Redacted.Redacted,
		) => Effect.Effect<AuthSession, Unauthenticated>;
		readonly revokeSession: (sessionId: string) => Effect.Effect<boolean>;
		/** Revokes every live session of this kind the user has, and returns how many. */
		readonly revokeUserSessions: (userId: string, kind: SessionKind) => Effect.Effect<number>;
		/** Signs an admin in by email and password and starts an admin session. */
		readonly login: (
			email: string,
			password: Redacted.Redacted,
		) => Effect.Effect<IssuedSession, InvalidCredentials>;
		/** The PHC string to store in `users.password_hash`. */
		readonly hashPassword: (password: Redacted.Redacted) => Effect.Effect<string>;
		/**
		 * Creates an admin with this email and password when there is no admin
		 * at all (and no user has the email). Run before `login` so a fresh
		 * database has a way in. Once an admin exists, renaming or deleting the
		 * bootstrap admin does not bring it back.
		 */
		readonly ensureAdmin: (options: {
			readonly email: string;
			readonly name: string;
			readonly password: Redacted.Redacted;
		}) => Effect.Effect<void>;
	}
>()("@opencap/auth/Auth") {
	static readonly layerWith = (lifetimes: SessionLifetimes) =>
		Layer.effect(
			Auth,
			Effect.gen(function* () {
				const db = yield* Db;
				const password = yield* Password.Password;
				const random = yield* SecureRandom.SecureRandom;
				const digest = yield* Digest.Digest;
				const provideCrypto = <A, E>(
					effect: Effect.Effect<A, E, SecureRandom.SecureRandom | Digest.Digest>,
				) =>
					effect.pipe(
						Effect.provideService(SecureRandom.SecureRandom, random),
						Effect.provideService(Digest.Digest, digest),
					);

				const issue = Effect.fnUntraced(function* (
					user: UserRow,
					kind: SessionKind,
					lifetime: Duration.Input,
				) {
					const token = yield* provideCrypto(Token.generate);
					const tokenHash = yield* provideCrypto(Token.hash(token));
					const sessionId = yield* random.uuidV4();
					const now = yield* DateTime.now;
					const expiresAt = DateTime.addDuration(now, lifetime);
					yield* db.insert(sessions).values({
						id: sessionId,
						userId: user.id,
						kind,
						tokenHash,
						expiresAt: DateTime.toDateUtc(expiresAt),
					});
					return {
						token,
						session: new AuthSession({
							sessionId,
							kind,
							expiresAt,
							principal: toPrincipal(user),
						}),
					} satisfies IssuedSession;
				}, Effect.orDie);

				const issueSession = Effect.fn("Auth.issueSession")(function* (options: {
					readonly userId: string;
					readonly kind: SessionKind;
					readonly lifetime?: Duration.Input | undefined;
				}) {
					const user = yield* db.query.users
						.findFirst({ where: { id: options.userId } })
						.pipe(Effect.orDie);
					if (user === undefined) {
						return yield* new UserNotFound({ userId: options.userId });
					}
					return yield* issue(
						user,
						options.kind,
						options.lifetime ?? lifetimes[options.kind],
					);
				});

				const authenticate = Effect.fn("Auth.authenticate")(function* (
					token: Redacted.Redacted,
					kind: SessionKind,
				) {
					if (!Redacted.value(token).startsWith(Token.prefix)) {
						return yield* new Unauthenticated({ reason: "invalid_token" });
					}
					const tokenHash = yield* provideCrypto(Token.hash(token));
					const row = yield* db.query.sessions
						.findFirst({ where: { tokenHash }, with: { user: true } })
						.pipe(Effect.orDie);
					if (row === undefined || row.kind !== kind) {
						return yield* new Unauthenticated({ reason: "invalid_token" });
					}
					if (row.revokedAt !== null) {
						return yield* new Unauthenticated({ reason: "revoked" });
					}
					const now = yield* DateTime.now;
					const expiresAt = DateTime.fromDateUnsafe(row.expiresAt);
					if (!DateTime.isLessThan(now, expiresAt)) {
						return yield* new Unauthenticated({ reason: "expired" });
					}
					if (kind === "admin" && !row.user.isAdmin) {
						return yield* new Unauthenticated({ reason: "not_admin" });
					}
					yield* db
						.update(sessions)
						.set({ lastActiveAt: DateTime.toDateUtc(now) })
						.where(eq(sessions.id, row.id))
						.pipe(Effect.orDie);
					return new AuthSession({
						sessionId: row.id,
						kind: row.kind,
						expiresAt,
						principal: toPrincipal(row.user),
					});
				});

				const issueViewToken = Effect.fn("Auth.issueViewToken")(function* (
					session: AuthSession,
				) {
					const token = yield* provideCrypto(Token.generate);
					const tokenHash = yield* provideCrypto(Token.hash(token));
					const now = yield* DateTime.now;
					const expiresAt = DateTime.min(
						DateTime.addDuration(now, viewTokenLifetime),
						session.expiresAt,
					);
					yield* db
						.insert(viewTokens)
						.values({
							tokenHash,
							sessionId: session.sessionId,
							expiresAt: DateTime.toDateUtc(expiresAt),
						})
						.pipe(Effect.orDie);
					return token;
				});

				const authenticateView = Effect.fn("Auth.authenticateView")(function* (
					token: Redacted.Redacted,
				) {
					if (!Redacted.value(token).startsWith(Token.prefix)) {
						return yield* new Unauthenticated({ reason: "invalid_token" });
					}
					const tokenHash = yield* provideCrypto(Token.hash(token));
					const view = yield* db.query.viewTokens
						.findFirst({ where: { tokenHash } })
						.pipe(Effect.orDie);
					if (view === undefined) {
						return yield* new Unauthenticated({ reason: "invalid_token" });
					}
					const now = yield* DateTime.now;
					if (!DateTime.isLessThan(now, DateTime.fromDateUnsafe(view.expiresAt))) {
						return yield* new Unauthenticated({ reason: "expired" });
					}
					const row = yield* db.query.sessions
						.findFirst({ where: { id: view.sessionId }, with: { user: true } })
						.pipe(Effect.orDie);
					if (row === undefined || row.kind !== "agent") {
						return yield* new Unauthenticated({ reason: "invalid_token" });
					}
					if (row.revokedAt !== null) {
						return yield* new Unauthenticated({ reason: "revoked" });
					}
					const expiresAt = DateTime.fromDateUnsafe(row.expiresAt);
					if (!DateTime.isLessThan(now, expiresAt)) {
						return yield* new Unauthenticated({ reason: "expired" });
					}
					return new AuthSession({
						sessionId: row.id,
						kind: row.kind,
						expiresAt,
						principal: toPrincipal(row.user),
					});
				});

				const revokeSession = Effect.fn("Auth.revokeSession")(function* (
					sessionId: string,
				) {
					const now = yield* DateTime.now;
					const revoked = yield* db
						.update(sessions)
						.set({ revokedAt: DateTime.toDateUtc(now) })
						.where(and(eq(sessions.id, sessionId), isNull(sessions.revokedAt)))
						.returning({ id: sessions.id })
						.pipe(Effect.orDie);
					return revoked.length > 0;
				});

				const revokeUserSessions = Effect.fn("Auth.revokeUserSessions")(function* (
					userId: string,
					kind: SessionKind,
				) {
					const now = yield* DateTime.now;
					const revoked = yield* db
						.update(sessions)
						.set({ revokedAt: DateTime.toDateUtc(now) })
						.where(
							and(
								eq(sessions.userId, userId),
								eq(sessions.kind, kind),
								isNull(sessions.revokedAt),
							),
						)
						.returning({ id: sessions.id })
						.pipe(Effect.orDie);
					return revoked.length;
				});

				const login = Effect.fn("Auth.login")(function* (
					email: string,
					secret: Redacted.Redacted,
				) {
					const user = yield* db.query.users
						.findFirst({ where: { email: email.trim().toLowerCase() } })
						.pipe(Effect.orDie);
					if (user === undefined || user.passwordHash === null) {
						// Spend the same time as a real check, so timing does not reveal accounts.
						yield* password.hash(secret).pipe(Effect.orDie);
						return yield* new InvalidCredentials();
					}
					const valid = yield* password
						.verify(secret, user.passwordHash)
						.pipe(Effect.orElseSucceed(() => false));
					if (!valid || !user.isAdmin) {
						return yield* new InvalidCredentials();
					}
					return yield* issue(user, "admin", lifetimes.admin);
				});

				const hashPassword = (secret: Redacted.Redacted) =>
					password.hash(secret).pipe(Effect.orDie);

				const ensureAdmin = Effect.fn("Auth.ensureAdmin")(function* (options: {
					readonly email: string;
					readonly name: string;
					readonly password: Redacted.Redacted;
				}) {
					const admin = yield* db.query.users
						.findFirst({ where: { isAdmin: true }, columns: { id: true } })
						.pipe(Effect.orDie);
					if (admin !== undefined) {
						return;
					}
					const email = options.email.trim().toLowerCase();
					const passwordHash = yield* hashPassword(options.password);
					const id = yield* random.uuidV4();
					yield* db
						.insert(users)
						.values({ id, name: options.name, email, passwordHash, isAdmin: true })
						.onConflictDoNothing()
						.pipe(Effect.orDie);
				});

				return Auth.of({
					issueSession,
					authenticate,
					issueViewToken,
					authenticateView,
					revokeSession,
					revokeUserSessions,
					login,
					hashPassword,
					ensureAdmin,
				});
			}),
		);

	/** WebCrypto implementations of the crypto services `Auth` needs. */
	static readonly layerCrypto = Password.layer({ algorithm: passwordAlgorithm }).pipe(
		Layer.provideMerge(Layer.mergeAll(SecureRandom.layerWebCrypto, Digest.layerWebCrypto)),
		Layer.provide(Kdf.layerWebCrypto),
	);

	/** `Auth` with the default session lifetimes and WebCrypto. Needs `Db`. */
	static readonly layer = Auth.layerWith(defaultLifetimes).pipe(Layer.provide(Auth.layerCrypto));
}
