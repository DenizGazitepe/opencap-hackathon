import { assert, layer } from "@effect/vitest";
import { Db, sessions, teams, users } from "@opencap/db";
import { DbTest } from "@opencap/db/testing";
import { eq } from "drizzle-orm";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import * as TestClock from "effect/testing/TestClock";
import { Auth, InvalidCredentials, Principal, Token, UserNotFound } from "../src/index.ts";

const TestLayer = Auth.layer.pipe(Layer.provideMerge(Layer.mergeAll(DbTest, Auth.layerCrypto)));

const insertUser = Effect.fnUntraced(function* (
	id: string,
	options: { readonly isAdmin?: boolean; readonly teamId?: string } = {},
) {
	const db = yield* Db;
	yield* db.insert(users).values({
		id,
		name: `User ${id}`,
		role: "bid-manager",
		teamId: options.teamId ?? null,
		isAdmin: options.isAdmin ?? false,
	});
});

const reasonOf = <A, R>(effect: Effect.Effect<A, { readonly reason: string }, R>) =>
	Effect.map(Effect.flip(effect), (error) => error.reason);

layer(TestLayer, { timeout: 60_000 })("Auth", (it) => {
	it.effect("issues an agent session whose token authenticates as its user", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			const db = yield* Db;
			yield* db.insert(teams).values({ id: "ferrostahl", name: "Ferrostahl account team" });
			yield* insertUser("delphine", { teamId: "ferrostahl" });

			const issued = yield* auth.issueSession({ userId: "delphine", kind: "agent" });
			const token = Redacted.value(issued.token);
			assert.isTrue(token.startsWith(Token.prefix));

			const session = yield* auth.authenticate(issued.token, "agent");
			assert.strictEqual(session.sessionId, issued.session.sessionId);
			assert.strictEqual(session.kind, "agent");
			assert.deepStrictEqual(
				session.principal,
				new Principal({
					userId: "delphine",
					name: "User delphine",
					role: "bid-manager",
					teamId: "ferrostahl",
					isAdmin: false,
				}),
			);

			const [row] = yield* db
				.select()
				.from(sessions)
				.where(eq(sessions.id, session.sessionId));
			assert.notStrictEqual(row?.tokenHash, token);
			assert.strictEqual(row?.tokenHash, yield* Token.hash(issued.token));
		}),
	);

	it.effect("rejects malformed, unknown and wrong-kind tokens", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			yield* insertUser("teodoro");
			const issued = yield* auth.issueSession({ userId: "teodoro", kind: "agent" });

			assert.strictEqual(
				yield* reasonOf(auth.authenticate(Redacted.make("not-a-token"), "agent")),
				"invalid_token",
			);
			assert.strictEqual(
				yield* reasonOf(
					auth.authenticate(Redacted.make(`${Token.prefix}unknown`), "agent"),
				),
				"invalid_token",
			);
			assert.strictEqual(
				yield* reasonOf(auth.authenticate(issued.token, "admin")),
				"invalid_token",
			);
		}),
	);

	it.effect("rejects revoked and expired sessions", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			yield* insertUser("claudia");
			const revoked = yield* auth.issueSession({ userId: "claudia", kind: "agent" });
			assert.isTrue(yield* auth.revokeSession(revoked.session.sessionId));
			assert.isFalse(yield* auth.revokeSession(revoked.session.sessionId));
			assert.strictEqual(
				yield* reasonOf(auth.authenticate(revoked.token, "agent")),
				"revoked",
			);

			const shortLived = yield* auth.issueSession({
				userId: "claudia",
				kind: "agent",
				lifetime: Duration.hours(1),
			});
			yield* auth.authenticate(shortLived.token, "agent");
			yield* TestClock.adjust(Duration.hours(1));
			assert.strictEqual(
				yield* reasonOf(auth.authenticate(shortLived.token, "agent")),
				"expired",
			);
		}),
	);

	it.effect("fails to issue a session for an unknown user", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			const error = yield* Effect.flip(
				auth.issueSession({ userId: "nobody", kind: "agent" }),
			);
			assert.instanceOf(error, UserNotFound);
		}),
	);

	it.effect("signs admins in by email and password, and only admins", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			const db = yield* Db;
			const password = Redacted.make("correct horse battery staple");
			yield* auth.ensureAdmin({ email: " Admin@Example.test ", name: "Admin", password });
			yield* auth.ensureAdmin({
				email: "admin@example.test",
				name: "Admin again",
				password: Redacted.make("other"),
			});
			const admins = yield* db
				.select()
				.from(users)
				.where(eq(users.email, "admin@example.test"));
			assert.strictEqual(admins.length, 1);
			assert.isTrue(admins[0]?.passwordHash?.startsWith("$pbkdf2-sha256$i=100000,"));

			const issued = yield* auth.login("ADMIN@example.test", password);
			const session = yield* auth.authenticate(issued.token, "admin");
			assert.strictEqual(session.kind, "admin");
			assert.isTrue(session.principal.isAdmin);
			assert.strictEqual(
				yield* reasonOf(auth.authenticate(issued.token, "agent")),
				"invalid_token",
			);

			const wrong = yield* Effect.flip(
				auth.login("admin@example.test", Redacted.make("nope")),
			);
			assert.instanceOf(wrong, InvalidCredentials);
			const unknown = yield* Effect.flip(auth.login("ghost@example.test", password));
			assert.instanceOf(unknown, InvalidCredentials);

			yield* db.insert(users).values({
				id: "member",
				name: "Member",
				email: "member@example.test",
				passwordHash: yield* auth.hashPassword(password),
			});
			const member = yield* Effect.flip(auth.login("member@example.test", password));
			assert.instanceOf(member, InvalidCredentials);

			// Once an admin exists, the bootstrap admin is not recreated.
			yield* db
				.update(users)
				.set({ email: "renamed@example.test" })
				.where(eq(users.email, "admin@example.test"));
			yield* auth.ensureAdmin({ email: "admin@example.test", name: "Admin", password });
			const recreated = yield* db
				.select()
				.from(users)
				.where(eq(users.email, "admin@example.test"));
			assert.strictEqual(recreated.length, 0);
			yield* auth.login("renamed@example.test", password);
		}),
	);

	it.effect("ends admin sessions of a user who is no longer an admin", () =>
		Effect.gen(function* () {
			const auth = yield* Auth;
			const db = yield* Db;
			yield* insertUser("former-admin", { isAdmin: true });
			const issued = yield* auth.issueSession({ userId: "former-admin", kind: "admin" });
			yield* auth.authenticate(issued.token, "admin");
			yield* db.update(users).set({ isAdmin: false }).where(eq(users.id, "former-admin"));
			assert.strictEqual(
				yield* reasonOf(auth.authenticate(issued.token, "admin")),
				"not_admin",
			);
		}),
	);
});
