# @opencap/auth

Sessions and sign-in for the platform, built on Effect's crypto modules (`effect/crypto`) and the `users` and `sessions` tables of [`@opencap/db`](../db/README.md). It holds the auth domain logic only; the platform Worker (`apps/platform`) turns it into HTTP middleware.

| File                | Contents                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/Auth.ts`       | The `Auth` service: issue, authenticate and revoke sessions, admin sign-in, password hashing, the bootstrap admin |
| `src/Domain.ts`     | `Principal`, `AuthSession`, the `CurrentSession` service, `SessionKind` and the errors                            |
| `src/Token.ts`      | Bearer tokens: generation and the SHA-256 hash they are stored and looked up by                                   |
| `test/Auth.test.ts` | Runs `Auth` against a local D1 in workerd (`@opencap/db/testing`)                                                 |

## Model

- **Two kinds of session.** An `agent` session lets an MCP client (OpenCode) act for one user. An `admin` session lets a signed-in admin use the admin API. A token of one kind never authenticates as the other.
- **Opaque bearer tokens.** A token is `ocp_` plus 256 random bits in base64url. The database stores only its SHA-256 hex digest, so a database leak gives away no usable token, and the token is shown once, when the session is issued.
- **Checked on every request.** `authenticate` accepts a token only when its session exists, has the right kind, is not revoked and has not expired. Admin sessions also need the user to still be an admin, so removing `isAdmin` ends their admin sessions at once. Each successful check updates `last_active_at`.
- **Admin sign-in.** Admins sign in with email and password. Passwords are stored as PHC strings, hashed with PBKDF2-SHA256 at 100,000 iterations (the most the Workers runtime allows; Argon2id needs Node). Every failure, whether an unknown email, a wrong password or a user who is not an admin, is the same `InvalidCredentials`, and an unknown email still costs one hash, so responses do not reveal which accounts exist.
- **Bootstrap admin.** `ensureAdmin` creates an admin with a given email and password when the database has no admin at all. The platform runs it before each sign-in with `OPENCAP_ADMIN_EMAIL` and `OPENCAP_ADMIN_PASSWORD`, so a fresh database has a way in. Once any admin exists it does nothing, so renaming or deleting the bootstrap admin does not bring it back.
- **Lifetimes.** Agent sessions last 30 days and admin sessions 12 hours by default (`Auth.layerWith` takes others). An admin can issue an agent session with a shorter lifetime.

The session's `Principal` (user id, name, role, team, admin flag) is what access checks use ([access policy](../../docs/access-policy.md)): the platform provides the authenticated `AuthSession` as `CurrentSession`, and the MCP tools read it from there. The agent can never choose who it acts for; identity comes only from the verified token.

## Use it

```ts
import { Auth } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Redacted from "effect/Redacted";

// Provide Auth.layer, which needs Db and brings its own WebCrypto services.
const whoIsCalling = (bearerToken: string) =>
	Effect.gen(function* () {
		const auth = yield* Auth;
		// Fails with Unauthenticated (reason: invalid_token, expired, revoked, ...).
		return yield* auth.authenticate(Redacted.make(bearerToken), "agent");
	});
```

## MCP authorization

The platform answers unauthenticated MCP requests the way the MCP authorization spec asks of a protected resource: HTTP 401 with a `WWW-Authenticate: Bearer` challenge (`error="invalid_token"` when a token was sent but is not valid). Today an admin issues agent sessions through the admin API. An OAuth 2.1 authorization server, so that OpenCode can sign users in by itself, can later issue the same agent sessions without changing how tokens are checked.

## Test

`bun run test` (here or at the root) starts a throwaway D1 in a local workerd, applies the migrations and runs the session and sign-in checks, including expiry with `TestClock`.
