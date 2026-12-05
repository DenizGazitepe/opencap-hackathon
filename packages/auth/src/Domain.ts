import * as Context from "effect/Context";
import type * as Redacted from "effect/Redacted";
import * as Schema from "effect/Schema";

/** `agent`: an MCP client acting for a user. `admin`: a signed-in platform admin. */
export const SessionKind = Schema.Literals(["agent", "admin"]);
export type SessionKind = typeof SessionKind.Type;

/** The user a session acts for, as the access policy sees them. */
export class Principal extends Schema.Class<Principal, { readonly brand: unique symbol }>(
	"@opencap/auth/Principal",
)({
	userId: Schema.String,
	name: Schema.String,
	role: Schema.NullOr(Schema.String),
	teamId: Schema.NullOr(Schema.String),
	isAdmin: Schema.Boolean,
}) {}

/** A session that passed authentication: who it acts for and until when. */
export class AuthSession extends Schema.Class<AuthSession, { readonly brand: unique symbol }>(
	"@opencap/auth/AuthSession",
)({
	sessionId: Schema.String,
	kind: SessionKind,
	expiresAt: Schema.DateTimeUtc,
	principal: Principal,
}) {}

/**
 * A newly issued session and its bearer token. The token is shown once: only
 * its hash is stored, so it cannot be read back later.
 */
export interface IssuedSession {
	readonly token: Redacted.Redacted;
	readonly session: AuthSession;
}

/** The authenticated session of the current request. */
export class CurrentSession extends Context.Service<CurrentSession, AuthSession>()(
	"@opencap/auth/CurrentSession",
) {}

/**
 * Why a bearer token was rejected. Clients get the same response for each
 * reason; the reason is for logs and tests.
 */
export const UnauthenticatedReason = Schema.Literals([
	"missing_token",
	"invalid_token",
	"expired",
	"revoked",
	"not_admin",
]);

export class Unauthenticated extends Schema.TaggedError<
	Unauthenticated,
	{ readonly brand: unique symbol }
>()("Unauthenticated", {
	reason: UnauthenticatedReason,
}) {}

/** Wrong email or password, or a user who may not sign in. Deliberately vague. */
export class InvalidCredentials extends Schema.TaggedError<
	InvalidCredentials,
	{ readonly brand: unique symbol }
>()("InvalidCredentials", {}) {}

export class UserNotFound extends Schema.TaggedError<
	UserNotFound,
	{ readonly brand: unique symbol }
>()("UserNotFound", {
	userId: Schema.String,
}) {}
