import { AuthSession, CurrentSession } from "@opencap/auth/domain";
import * as Schema from "effect/Schema";
import * as HttpApi from "effect/http-api/HttpApi";
import * as HttpApiEndpoint from "effect/http-api/HttpApiEndpoint";
import * as HttpApiError from "effect/http-api/HttpApiError";
import * as HttpApiGroup from "effect/http-api/HttpApiGroup";
import * as HttpApiMiddleware from "effect/http-api/HttpApiMiddleware";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as HttpApiSecurity from "effect/http-api/HttpApiSecurity";

/**
 * Requires a bearer token of a live admin session and provides it as
 * `CurrentSession`. Every failure is the same empty 401.
 */
export class AdminAuthorization extends HttpApiMiddleware.Service<
	AdminAuthorization,
	{ provides: CurrentSession; requires: never }
>()("@opencap/api/AdminAuthorization", {
	requiredForClient: true,
	security: { bearer: HttpApiSecurity.bearer },
	error: HttpApiError.Unauthorized,
}) {}

/**
 * Requires a bearer token of any live signed-in session (admin or agent) and
 * provides it as `CurrentSession`. Every failure is the same empty 401.
 */
export class SessionAuthorization extends HttpApiMiddleware.Service<
	SessionAuthorization,
	{ provides: CurrentSession; requires: never }
>()("@opencap/api/SessionAuthorization", {
	requiredForClient: true,
	security: { bearer: HttpApiSecurity.bearer },
	error: HttpApiError.Unauthorized,
}) {}

/** A new session and its bearer token. The token is returned only once. */
export class IssuedSession extends Schema.Class<IssuedSession, { readonly brand: unique symbol }>(
	"@opencap/api/IssuedSession",
)({
	token: Schema.String,
	session: AuthSession,
}) {}

export class Team extends Schema.Class<Team, { readonly brand: unique symbol }>(
	"@opencap/api/Team",
)({
	id: Schema.String,
	name: Schema.String,
	description: Schema.NullOr(Schema.String),
}) {}

/** A user as admins see them. The password hash never leaves the server. */
export class User extends Schema.Class<User, { readonly brand: unique symbol }>(
	"@opencap/api/User",
)({
	id: Schema.String,
	name: Schema.String,
	role: Schema.NullOr(Schema.String),
	teamId: Schema.NullOr(Schema.String),
	email: Schema.NullOr(Schema.String),
	isAdmin: Schema.Boolean,
	hasPassword: Schema.Boolean,
}) {}

export const BundleGroup = Schema.Literals(["account", "portfolio"]);
export type BundleGroup = typeof BundleGroup.Type;

export class Bundle extends Schema.Class<Bundle, { readonly brand: unique symbol }>(
	"@opencap/api/Bundle",
)({
	id: Schema.String,
	group: BundleGroup,
	title: Schema.String,
	description: Schema.String,
	ownerTeam: Schema.NullOr(Schema.String),
	okfVersion: Schema.NullOr(Schema.String),
	conceptCount: Schema.Finite,
	sizeBytes: Schema.Finite,
	registeredAt: Schema.DateTimeUtc,
	updatedAt: Schema.DateTimeUtc,
}) {}

export class BundleFileSummary extends Schema.Class<
	BundleFileSummary,
	{ readonly brand: unique symbol }
>("@opencap/api/BundleFileSummary")({
	path: Schema.String,
	sizeBytes: Schema.Finite,
	etag: Schema.String,
	updatedAt: Schema.DateTimeUtc,
}) {}

export class BundleFile extends Schema.Class<BundleFile, { readonly brand: unique symbol }>(
	"@opencap/api/BundleFile",
)({
	path: Schema.String,
	content: Schema.String,
	sizeBytes: Schema.Finite,
	etag: Schema.String,
	updatedAt: Schema.DateTimeUtc,
}) {}

const Id = Schema.NonEmptyString;

const Level = Schema.Literals(["public", "internal", "confidential"]);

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

/** A user id chosen by the admin: lowercase letters, digits and dashes, such as `delphine-achterberg`. */
const UserId = Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,63}$/));

/** The fields an admin sets on a user. Omitted fields keep their value on update. */
export const UserFields = Schema.Struct({
	name: Id,
	role: Schema.optional(Schema.NullOr(Schema.String)),
	teamId: Schema.optional(Schema.NullOr(Schema.String)),
	email: Schema.optional(Schema.NullOr(Schema.String)),
	isAdmin: Schema.optional(Schema.Boolean),
	password: Schema.optional(Schema.Redacted(Schema.String)),
});
export type UserFields = typeof UserFields.Type;

/** A bundle id such as `portfolio/cloud`, split into its two path segments. */
const BundlePath = { group: BundleGroup, name: Id };

const FileQuery = { path: Id };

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
		// Creates a user and never overwrites one. Without an id, the server
		// derives one from the name. NotFound for an unknown team, Conflict for
		// a taken id or email.
		HttpApiEndpoint.post("createUser", "/users", {
			payload: Schema.Struct({
				id: Schema.optional(UserId),
				...UserFields.fields,
			}),
			success: User.pipe(HttpApiSchema.status(201)),
			error: [HttpApiError.NotFound, HttpApiError.Conflict],
		}),
		HttpApiEndpoint.get("getUser", "/users/:userId", {
			params: { userId: Id },
			success: User,
			error: HttpApiError.NotFound,
		}),
		// Creates or updates the user with this id.
		HttpApiEndpoint.put("putUser", "/users/:userId", {
			params: { userId: Id },
			payload: UserFields,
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
		HttpApiEndpoint.put("putBundle", "/bundles/:group/:name", {
			params: BundlePath,
			payload: Schema.Struct({
				title: Id,
				description: Schema.String,
				ownerTeam: Schema.optional(Schema.NullOr(Schema.String)),
			}),
			success: Bundle,
			error: [HttpApiError.NotFound, HttpApiError.BadRequest],
		}),
		HttpApiEndpoint.patch("updateBundle", "/bundles/:group/:name", {
			params: BundlePath,
			payload: Schema.Struct({
				title: Schema.optional(Id),
				description: Schema.optional(Schema.String),
				ownerTeam: Schema.optional(Schema.NullOr(Schema.String)),
			}),
			success: Bundle,
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.delete("deleteBundle", "/bundles/:group/:name", {
			params: BundlePath,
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

/**
 * Bundle and file endpoints accessible to any signed-in user (admin or agent).
 * Fine-grained write permissions will be layered on later.
 */
export class BundlesGroup extends HttpApiGroup.make("bundles")
	.add(
		HttpApiEndpoint.get("list", "/", { success: Schema.Array(Bundle) }),
		HttpApiEndpoint.get("get", "/:group/:name", {
			params: BundlePath,
			success: Bundle,
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.get("listFiles", "/:group/:name/files", {
			params: BundlePath,
			success: Schema.Array(BundleFileSummary),
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.get("getFile", "/:group/:name/file", {
			params: BundlePath,
			query: FileQuery,
			success: BundleFile,
			error: [HttpApiError.NotFound, HttpApiError.BadRequest],
		}),
		HttpApiEndpoint.put("putFile", "/:group/:name/file", {
			params: BundlePath,
			query: FileQuery,
			payload: Schema.Struct({
				content: Schema.String,
				createOnly: Schema.optional(Schema.Boolean),
			}),
			success: BundleFile,
			error: [
				HttpApiError.NotFound,
				HttpApiError.BadRequest,
				HttpApiError.Conflict,
				HttpApiError.Forbidden,
			],
		}),
		HttpApiEndpoint.delete("deleteFile", "/:group/:name/file", {
			params: BundlePath,
			query: FileQuery,
			error: [HttpApiError.NotFound, HttpApiError.BadRequest, HttpApiError.Forbidden],
		}),
	)
	.middleware(SessionAuthorization)
	.prefix("/api/bundles") {}

/** The platform's HTTP API: admin sign-in, admin management, and bundle/file operations. */
export class PlatformApi extends HttpApi.make("platform")
	.add(AuthGroup)
	.add(AdminGroup)
	.add(BundlesGroup) {}
