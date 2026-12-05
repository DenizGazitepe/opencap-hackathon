import { AuthSession, CurrentSession } from "@opencap/auth";
import * as Schema from "effect/Schema";
import * as HttpApi from "effect/http-api/HttpApi";
import * as HttpApiEndpoint from "effect/http-api/HttpApiEndpoint";
import * as HttpApiError from "effect/http-api/HttpApiError";
import * as HttpApiGroup from "effect/http-api/HttpApiGroup";
import * as HttpApiMiddleware from "effect/http-api/HttpApiMiddleware";
import * as HttpApiSecurity from "effect/http-api/HttpApiSecurity";

/**
 * Requires a bearer token of a live admin session and provides it as
 * `CurrentSession`. Every failure is the same empty 401.
 */
export class AdminAuthorization extends HttpApiMiddleware.Service<
	AdminAuthorization,
	{ provides: CurrentSession; requires: never }
>()("@opencap/platform/api/AdminAuthorization", {
	requiredForClient: true,
	security: { bearer: HttpApiSecurity.bearer },
	error: HttpApiError.Unauthorized,
}) {}

/** A new session and its bearer token. The token is returned only once. */
export class IssuedSession extends Schema.Class<IssuedSession, { readonly brand: unique symbol }>(
	"@opencap/platform/IssuedSession",
)({
	token: Schema.String,
	session: AuthSession,
}) {}

export class Team extends Schema.Class<Team, { readonly brand: unique symbol }>(
	"@opencap/platform/Team",
)({
	id: Schema.String,
	name: Schema.String,
	description: Schema.NullOr(Schema.String),
}) {}

/** A user as admins see them. The password hash never leaves the server. */
export class User extends Schema.Class<User, { readonly brand: unique symbol }>(
	"@opencap/platform/User",
)({
	id: Schema.String,
	name: Schema.String,
	role: Schema.NullOr(Schema.String),
	teamId: Schema.NullOr(Schema.String),
	email: Schema.NullOr(Schema.String),
	isAdmin: Schema.Boolean,
	hasPassword: Schema.Boolean,
}) {}

export class Bundle extends Schema.Class<Bundle, { readonly brand: unique symbol }>(
	"@opencap/platform/Bundle",
)({
	id: Schema.String,
	group: Schema.String,
	title: Schema.String,
	description: Schema.String,
	ownerTeam: Schema.NullOr(Schema.String),
	conceptCount: Schema.Finite,
	sizeBytes: Schema.Finite,
	updatedAt: Schema.DateTimeUtc,
}) {}

const Id = Schema.NonEmptyString;

const Level = Schema.Literals(["public", "internal", "confidential"]);

/** One parsed concept of a bundle, as the registration script sends it. */
export const ConceptInput = Schema.Struct({
	path: Id,
	type: Schema.NullOr(Schema.String),
	title: Schema.String,
	description: Schema.NullOr(Schema.String),
	sensitivity: Level,
	tags: Schema.Array(Schema.String),
	frontmatter: Schema.JsonObject,
	body: Schema.String,
	generatedAt: Schema.NullOr(Schema.String),
	staleAfter: Schema.NullOr(Schema.String),
	links: Schema.Array(Schema.Struct({ toPath: Schema.String, label: Schema.String })),
	aliases: Schema.Array(Schema.String),
});

export const AccessRuleInput = Schema.Struct({
	subjectKind: Schema.Literals(["user", "team", "role", "everyone"]),
	subjectId: Schema.NullOr(Schema.String),
	bundlePattern: Schema.String,
	sensitivity: Schema.NullOr(Level),
	effect: Schema.Literals(["allow", "deny"]),
	reason: Schema.String,
});

export class AccessRule extends Schema.Class<AccessRule, { readonly brand: unique symbol }>(
	"@opencap/platform/AccessRule",
)({ id: Schema.Finite, ...AccessRuleInput.fields }) {}

export class AccessLogEntry extends Schema.Class<AccessLogEntry, { readonly brand: unique symbol }>(
	"@opencap/platform/AccessLogEntry",
)({
	id: Schema.Finite,
	at: Schema.String,
	sessionId: Schema.String,
	userId: Schema.String,
	action: Schema.String,
	bundleId: Schema.NullOr(Schema.String),
	conceptId: Schema.NullOr(Schema.String),
	query: Schema.NullOr(Schema.String),
	decision: Schema.String,
	ruleId: Schema.NullOr(Schema.Finite),
	reason: Schema.String,
}) {}

/** A bundle id such as `portfolio/cloud`, split into its two path segments. */
const BundlePath = { group: Id, name: Id };

export class AuthGroup extends HttpApiGroup.make("auth")
	.add(
		HttpApiEndpoint.post("login", "/login", {
			payload: Schema.Struct({
				email: Schema.String,
				password: Schema.Redacted(Schema.String),
			}),
			success: IssuedSession,
			error: HttpApiError.Unauthorized,
		}),
		HttpApiEndpoint.post("logout", "/logout").middleware(AdminAuthorization),
		HttpApiEndpoint.get("me", "/me", { success: AuthSession }).middleware(AdminAuthorization),
	)
	.prefix("/api/auth") {}

export class AdminGroup extends HttpApiGroup.make("admin")
	.add(
		HttpApiEndpoint.get("listTeams", "/teams", { success: Schema.Array(Team) }),
		HttpApiEndpoint.put("putTeam", "/teams/:teamId", {
			params: { teamId: Id },
			payload: Schema.Struct({
				name: Id,
				description: Schema.optional(Schema.NullOr(Schema.String)),
			}),
			success: Team,
		}),
		HttpApiEndpoint.delete("deleteTeam", "/teams/:teamId", {
			params: { teamId: Id },
			// Conflict while the team still owns bundles.
			error: [HttpApiError.NotFound, HttpApiError.Conflict],
		}),
		HttpApiEndpoint.get("listUsers", "/users", { success: Schema.Array(User) }),
		HttpApiEndpoint.put("putUser", "/users/:userId", {
			params: { userId: Id },
			payload: Schema.Struct({
				name: Id,
				role: Schema.optional(Schema.NullOr(Schema.String)),
				teamId: Schema.optional(Schema.NullOr(Schema.String)),
				email: Schema.optional(Schema.NullOr(Schema.String)),
				isAdmin: Schema.optional(Schema.Boolean),
				password: Schema.optional(Schema.Redacted(Schema.String)),
			}),
			success: User,
			error: [HttpApiError.NotFound, HttpApiError.Conflict],
		}),
		HttpApiEndpoint.delete("deleteUser", "/users/:userId", {
			params: { userId: Id },
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.post("issueSession", "/users/:userId/sessions", {
			params: { userId: Id },
			payload: Schema.Struct({
				lifetimeHours: Schema.optional(Schema.Finite.check(Schema.isGreaterThan(0))),
			}),
			success: IssuedSession,
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.delete("revokeSession", "/sessions/:sessionId", {
			params: { sessionId: Id },
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.get("listBundles", "/bundles", { success: Schema.Array(Bundle) }),
		HttpApiEndpoint.patch("updateBundle", "/bundles/:group/:name", {
			params: BundlePath,
			payload: Schema.Struct({ ownerTeam: Schema.NullOr(Schema.String) }),
			success: Bundle,
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.delete("deleteBundle", "/bundles/:group/:name", {
			params: BundlePath,
			error: HttpApiError.NotFound,
		}),
		// Registration: reset the bundle, add its concepts in batches, then finalize.
		HttpApiEndpoint.put("putBundle", "/bundles/:group/:name", {
			params: BundlePath,
			payload: Schema.Struct({
				title: Id,
				description: Schema.String,
				ownerTeam: Schema.NullOr(Schema.String),
				okfVersion: Schema.NullOr(Schema.String),
			}),
			success: Bundle,
		}),
		HttpApiEndpoint.post("addConcepts", "/bundles/:group/:name/concepts", {
			params: BundlePath,
			payload: Schema.Struct({ concepts: Schema.Array(ConceptInput) }),
			success: Schema.Struct({ added: Schema.Finite }),
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.post("finalizeBundle", "/bundles/:group/:name/finalize", {
			params: BundlePath,
			success: Bundle,
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.get("listAccessRules", "/access-rules", {
			success: Schema.Array(AccessRule),
		}),
		HttpApiEndpoint.put("putAccessRules", "/access-rules", {
			payload: Schema.Struct({ rules: Schema.Array(AccessRuleInput) }),
			success: Schema.Array(AccessRule),
		}),
		HttpApiEndpoint.get("listAccessLog", "/access-log", {
			query: {
				sessionId: Schema.optional(Schema.String),
				limit: Schema.optional(Schema.FiniteFromString),
			},
			success: Schema.Array(AccessLogEntry),
		}),
	)
	.middleware(AdminAuthorization)
	.prefix("/api/admin") {}

/** The platform's HTTP API: admin sign-in and management of teams, users and bundles. */
export class PlatformApi extends HttpApi.make("platform").add(AuthGroup).add(AdminGroup) {}
