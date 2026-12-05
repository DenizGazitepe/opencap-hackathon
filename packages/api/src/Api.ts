import { AuthSession, CurrentSession } from "@opencap/auth/domain";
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

export const Sensitivity = Schema.Literals(["public", "internal", "confidential"]);
export type Sensitivity = typeof Sensitivity.Type;

export const SubjectKind = Schema.Literals(["user", "team", "role", "everyone"]);
export const RuleEffect = Schema.Literals(["allow", "deny"]);
export const RulePermission = Schema.Literals(["read", "write"]);

/**
 * One rule of the access policy. It matches a subject (a user, a team, a
 * role, or everyone when `subjectId` is null), a bundle pattern (an exact id,
 * `prefix/*` or `*`) and one sensitivity, or every level when null. Access
 * needs a matching allow rule and no matching deny rule; `write` on an allow
 * rule also grants changing content.
 */
export class AccessRule extends Schema.Class<AccessRule, { readonly brand: unique symbol }>(
	"@opencap/api/AccessRule",
)({
	id: Schema.Int,
	subjectKind: SubjectKind,
	subjectId: Schema.NullOr(Schema.String),
	bundlePattern: Schema.String,
	sensitivity: Schema.NullOr(Sensitivity),
	effect: RuleEffect,
	permission: RulePermission,
	reason: Schema.String,
	createdAt: Schema.DateTimeUtc,
}) {}

/** One access decision of an agent session, for the audit trail. */
export class AccessLogEntry extends Schema.Class<AccessLogEntry, { readonly brand: unique symbol }>(
	"@opencap/api/AccessLogEntry",
)({
	id: Schema.Int,
	sessionId: Schema.String,
	userId: Schema.String,
	action: Schema.String,
	bundleId: Schema.NullOr(Schema.String),
	conceptId: Schema.NullOr(Schema.String),
	decision: Schema.Literals(["allowed", "denied"]),
	ruleId: Schema.NullOr(Schema.Int),
	reason: Schema.String,
	createdAt: Schema.DateTimeUtc,
}) {}

const Id = Schema.NonEmptyString;

/**
 * A bundle id such as `portfolio/cloud`, split into its two path segments.
 * The name is one segment, so no bundle's storage prefix holds another bundle.
 */
const BundlePath = { group: BundleGroup, name: Id.check(Schema.isPattern(/^[^/]+$/)) };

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
		HttpApiEndpoint.get("listAccessRules", "/access-rules", {
			success: Schema.Array(AccessRule),
		}),
		HttpApiEndpoint.post("createAccessRule", "/access-rules", {
			payload: Schema.Struct({
				subjectKind: SubjectKind,
				// Null exactly when the subject is everyone.
				subjectId: Schema.NullOr(Id),
				// `*`, a prefix such as `portfolio/*`, or an exact id such as `portfolio/cloud`.
				bundlePattern: Id.check(Schema.isPattern(/^(?:\*|[^*]+\/\*|[^*]+)$/)),
				sensitivity: Schema.NullOr(Sensitivity),
				effect: RuleEffect,
				permission: Schema.optional(RulePermission),
				reason: Id,
			}),
			success: AccessRule,
			error: HttpApiError.BadRequest,
		}),
		HttpApiEndpoint.delete("deleteAccessRule", "/access-rules/:ruleId", {
			params: { ruleId: Schema.FiniteFromString.check(Schema.isInt()) },
			error: HttpApiError.NotFound,
		}),
		HttpApiEndpoint.get("listAccessLog", "/access-log", {
			query: {
				sessionId: Schema.optional(Id),
				userId: Schema.optional(Id),
			},
			success: Schema.Array(AccessLogEntry),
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
	)
	.middleware(AdminAuthorization)
	.prefix("/api/admin") {}

/**
 * Bundle and file endpoints for any signed-in session. Admin sessions manage
 * every bundle; agent sessions get exactly what their MCP tools get: the
 * bundles the access policy lets them read, content only from the bundles
 * they have selected, and 403 on a change they may not make. Hidden bundles
 * and files are 404, like missing ones.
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
