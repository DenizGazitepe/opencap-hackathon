import {
	type AccessLogEntry as ApiAccessLogEntry,
	type AccessRule as ApiAccessRule,
	AdminAuthorization,
	type Bundle as ApiBundle,
	type BundleFile as ApiBundleFile,
	type BundleFileSummary as ApiBundleFileSummary,
	type BundleGroup,
	PlatformApi,
	SessionAuthorization,
	type Team as ApiTeam,
	type User as ApiUser,
} from "@opencap/api";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import * as Predicate from "effect/Predicate";
import * as Redacted from "effect/Redacted";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpApiClient from "effect/http-api/HttpApiClient";
import * as HttpApiMiddleware from "effect/http-api/HttpApiMiddleware";
import type { AccessLogEntry, AccessRule, AccessRuleInput } from "@/features/access/model";
import type { Bundle, BundleFile, BundleFileSummary, BundleInput } from "@/features/bundles/model";
import type { Team, TeamInput } from "@/features/teams/model";
import type { IssuedAgentSession, User, UserInput } from "@/features/users/model";
import { ApiError, type ConsoleApi } from "./console-api";

const TOKEN_STORAGE_KEY = "opencap.admin.token";

const getSessionToken = (): string | null => {
	if (typeof window === "undefined") return null;
	return window.localStorage.getItem(TOKEN_STORAGE_KEY);
};

const setSessionToken = (token: string | null) => {
	if (typeof window === "undefined") return;
	if (token === null) window.localStorage.removeItem(TOKEN_STORAGE_KEY);
	else window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

const splitBundleId = (id: string): { group: BundleGroup; name: string } => {
	const [group, ...rest] = id.split("/");
	const name = rest.join("/");
	if ((group !== "account" && group !== "portfolio") || name.length === 0) {
		throw new ApiError(400, `Invalid bundle id: ${id}`);
	}
	return { group, name };
};

const mapBundle = (b: ApiBundle): Bundle => ({
	id: b.id,
	group: b.group,
	title: b.title,
	description: b.description,
	ownerTeam: b.ownerTeam,
	okfVersion: b.okfVersion,
	conceptCount: b.conceptCount,
	sizeBytes: b.sizeBytes,
	contentHash: null,
	sourceUpdatedAt: null,
	registeredAt: DateTime.toDateUtc(b.registeredAt),
	updatedAt: DateTime.toDateUtc(b.updatedAt),
	status: "connected",
	lastSyncedAt: DateTime.toDateUtc(b.updatedAt),
	domains: [],
	tags: [],
	source: { kind: "git", repository: "R2 object storage", path: b.id, ref: "live" },
	mcp: {
		enabled: true,
		tools: ["list_bundles", "search", "open", "follow_link"],
	},
	lastError: null,
});

const mapBundleFileSummary = (f: ApiBundleFileSummary): BundleFileSummary => ({
	path: f.path,
	sizeBytes: f.sizeBytes,
	etag: f.etag,
	updatedAt: DateTime.toDateUtc(f.updatedAt),
});

const mapBundleFile = (f: ApiBundleFile): BundleFile => ({
	path: f.path,
	content: f.content,
	sizeBytes: f.sizeBytes,
	etag: f.etag,
	updatedAt: DateTime.toDateUtc(f.updatedAt),
});

const mapAccessRule = (r: ApiAccessRule): AccessRule => ({
	id: r.id,
	subjectKind: r.subjectKind,
	subjectId: r.subjectId,
	bundlePattern: r.bundlePattern,
	sensitivity: r.sensitivity,
	effect: r.effect,
	reason: r.reason,
	createdAt: new Date(0),
});

const toApiRuleInput = (r: {
	subjectKind: AccessRule["subjectKind"];
	subjectId: string | null;
	bundlePattern: string;
	sensitivity: AccessRule["sensitivity"];
	effect: AccessRule["effect"];
	reason: string;
}) => ({
	subjectKind: r.subjectKind,
	subjectId: r.subjectKind === "everyone" ? null : r.subjectId,
	bundlePattern: r.bundlePattern,
	sensitivity: r.sensitivity,
	effect: r.effect,
	reason: r.reason,
});

const mapAccessLogEntry = (entry: ApiAccessLogEntry): AccessLogEntry => ({
	id: entry.id,
	sessionId: entry.sessionId,
	userId: entry.userId,
	action: entry.action,
	bundleId: entry.bundleId,
	conceptId: entry.conceptId,
	decision: entry.decision === "allowed" ? "allowed" : "denied",
	ruleId: entry.ruleId,
	reason: entry.reason,
	createdAt: new Date(entry.at),
});

const mapTeam = (t: ApiTeam): Team => ({
	id: t.id,
	name: t.name,
	description: t.description,
	createdAt: new Date(0),
});

const mapUser = (u: ApiUser): User => ({
	id: u.id,
	name: u.name,
	role: u.role ?? "viewer",
	teamId: u.teamId,
	email: u.email ?? "",
	isAdmin: u.isAdmin,
	hasPassword: u.hasPassword,
	createdAt: new Date(0),
	status: "active",
	lastActiveAt: null,
});

const toApiError = (error: unknown): ApiError => {
	if (error instanceof ApiError) return error;
	if (Predicate.isTagged(error, "NotFound")) return new ApiError(404, "Not found");
	if (Predicate.isTagged(error, "Unauthorized")) return new ApiError(401, "Unauthorized");
	if (Predicate.isTagged(error, "Forbidden")) return new ApiError(403, "Forbidden");
	if (Predicate.isTagged(error, "Conflict")) return new ApiError(409, "Conflict");
	if (Predicate.isTagged(error, "BadRequest")) return new ApiError(400, "Bad request");
	return new ApiError(500, error instanceof Error ? error.message : String(error));
};

const tokenEffect = Effect.sync(() => Redacted.make(getSessionToken() ?? ""));

const adminAuthClientLayer = HttpApiMiddleware.layerClientSecurity(
	AdminAuthorization,
	"bearer",
	tokenEffect,
);

const sessionAuthClientLayer = HttpApiMiddleware.layerClientSecurity(
	SessionAuthorization,
	"bearer",
	tokenEffect,
);

const httpRuntime = ManagedRuntime.make(
	Layer.mergeAll(FetchHttpClient.layer, adminAuthClientLayer, sessionAuthClientLayer),
);

/**
 * Live HTTP adapter for `ConsoleApi` backed by the shared `@opencap/api`
 * `PlatformApi` contract.
 */
export function createHttpApi(baseUrl: string): ConsoleApi {
	const run = async <A, E>(
		fn: (client: HttpApiClient.ForApi<typeof PlatformApi>) => Effect.Effect<A, E>,
	): Promise<A> => {
		const program = Effect.gen(function* () {
			const client = yield* HttpApiClient.make(PlatformApi, { baseUrl });
			return yield* fn(client);
		});

		try {
			return await httpRuntime.runPromise(program);
		} catch (error) {
			throw toApiError(error);
		}
	};

	return {
		mode: "http",

		isAuthenticated: () => {
			const token = getSessionToken();
			return token !== null && token.length > 0;
		},

		login: async (email: string, password: string) => {
			const issued = await run((client) =>
				client.auth.login({
					payload: { email: email.trim(), password: Redacted.make(password) },
				}),
			);
			setSessionToken(issued.token);
			return {
				id: issued.session.principal.userId,
				name: issued.session.principal.name,
				role: issued.session.principal.role ?? "admin",
				teamId: issued.session.principal.teamId,
				email: email.trim(),
				isAdmin: issued.session.principal.isAdmin,
				hasPassword: true,
				createdAt: new Date(0),
				status: "active",
				lastActiveAt: new Date(),
			};
		},

		logout: async () => {
			try {
				await run((client) => client.auth.logout({}));
			} catch {
				// Always clear the local session even if the token is already expired or revoked.
			} finally {
				setSessionToken(null);
			}
		},

		me: () =>
			run((client) => client.auth.me({})).then((session) => ({
				id: session.principal.userId,
				name: session.principal.name,
				role: session.principal.role ?? "admin",
				teamId: session.principal.teamId,
				email: "",
				isAdmin: session.principal.isAdmin,
				createdAt: new Date(0),
				status: "active",
				lastActiveAt: new Date(),
			})),

		listUsers: () =>
			run((client) => client.admin.listUsers({})).then((rows) => rows.map(mapUser)),

		getUser: (id) =>
			run((client) => client.admin.getUser({ params: { userId: id } })).then(mapUser),

		createUser: (input: UserInput) => {
			const password = input.password;
			return run((client) =>
				client.admin.createUser({
					payload: {
						name: input.name,
						role: input.role,
						teamId: input.teamId,
						email: input.email,
						isAdmin: input.role === "admin",
						...(password !== undefined && password.length > 0
							? { password: Redacted.make(password) }
							: {}),
					},
				}),
			).then(mapUser);
		},

		updateUser: (id: string, input: UserInput) => {
			const password = input.password;
			return run((client) =>
				client.admin.putUser({
					params: { userId: id },
					payload: {
						name: input.name,
						role: input.role,
						teamId: input.teamId,
						email: input.email,
						isAdmin: input.role === "admin",
						...(password !== undefined && password.length > 0
							? { password: Redacted.make(password) }
							: {}),
					},
				}),
			).then(mapUser);
		},

		deleteUser: (id: string) =>
			run((client) => client.admin.deleteUser({ params: { userId: id } })).then(
				() => undefined,
			),

		issueSession: (userId: string, lifetimeHours?: number): Promise<IssuedAgentSession> =>
			run((client) =>
				client.admin.issueSession({
					params: { userId },
					payload: lifetimeHours === undefined ? {} : { lifetimeHours },
				}),
			).then((issued) => ({
				token: issued.token,
				sessionId: issued.session.sessionId,
				userId: issued.session.principal.userId,
				expiresAt: DateTime.toDateUtc(issued.session.expiresAt),
			})),

		revokeSession: (sessionId: string) =>
			run((client) => client.admin.revokeSession({ params: { sessionId } })).then(
				() => undefined,
			),

		listTeams: () =>
			run((client) => client.admin.listTeams({})).then((rows) => rows.map(mapTeam)),

		putTeam: (id: string, input: TeamInput) =>
			run((client) =>
				client.admin.putTeam({
					params: { teamId: id },
					payload: {
						name: input.name,
						description: input.description,
					},
				}),
			).then(mapTeam),

		deleteTeam: (id: string) =>
			run((client) => client.admin.deleteTeam({ params: { teamId: id } })).then(
				() => undefined,
			),

		listBundles: () =>
			run((client) => client.admin.listBundles({})).then((rows) => rows.map(mapBundle)),

		getBundle: (id: string) =>
			run((client) => client.bundles.get({ params: splitBundleId(id) })).then(mapBundle),

		registerBundle: (input: BundleInput) =>
			run((client) =>
				client.admin.putBundle({
					params: splitBundleId(input.id),
					payload: {
						title: input.title,
						description: input.description,
						ownerTeam: input.ownerTeam,
					},
				}),
			).then(mapBundle),

		updateBundle: (id: string, input: BundleInput) =>
			run((client) =>
				client.admin.updateBundle({
					params: splitBundleId(id),
					payload: {
						title: input.title,
						description: input.description,
						ownerTeam: input.ownerTeam,
					},
				}),
			).then(mapBundle),

		deleteBundle: (id: string) =>
			run((client) => client.admin.deleteBundle({ params: splitBundleId(id) })).then(
				() => undefined,
			),

		setBundleEnabled: () =>
			Promise.reject(
				new ApiError(501, "Toggling MCP exposure is not yet supported by the platform"),
			),

		syncBundle: () =>
			Promise.reject(new ApiError(501, "Manual sync is not yet supported by the platform")),

		listBundleFiles: (bundleId: string) =>
			run((client) => client.bundles.listFiles({ params: splitBundleId(bundleId) })).then(
				(files) => files.map(mapBundleFileSummary),
			),

		getBundleFile: (bundleId: string, path: string) =>
			run((client) =>
				client.bundles.getFile({ params: splitBundleId(bundleId), query: { path } }),
			).then(mapBundleFile),

		putBundleFile: (
			bundleId: string,
			path: string,
			content: string,
			options?: { createOnly?: boolean },
		) =>
			run((client) =>
				client.bundles.putFile({
					params: splitBundleId(bundleId),
					query: { path },
					payload: { content, createOnly: options?.createOnly },
				}),
			).then(mapBundleFile),

		deleteBundleFile: (bundleId: string, path: string) =>
			run((client) =>
				client.bundles.deleteFile({ params: splitBundleId(bundleId), query: { path } }),
			).then(() => undefined),

		listAccessRules: () =>
			run((client) => client.admin.listAccessRules({})).then((rows) =>
				rows.map(mapAccessRule),
			),

		createAccessRule: async (input: AccessRuleInput) => {
			const existing = await run((client) => client.admin.listAccessRules({}));
			const updated = await run((client) =>
				client.admin.putAccessRules({
					payload: {
						rules: [...existing.map(toApiRuleInput), toApiRuleInput(input)],
					},
				}),
			);
			const created = updated.at(-1);
			if (created === undefined) {
				throw new ApiError(500, "Platform did not return the created access rule");
			}
			return mapAccessRule(created);
		},

		updateAccessRule: async (ruleId: number, input: AccessRuleInput) => {
			const existing = await run((client) => client.admin.listAccessRules({}));
			const index = existing.findIndex((rule) => rule.id === ruleId);
			if (index === -1) {
				throw new ApiError(404, `Rule ${ruleId} not found`);
			}
			const nextRules = existing.map((rule, idx) =>
				idx === index ? toApiRuleInput(input) : toApiRuleInput(rule),
			);
			const updated = await run((client) =>
				client.admin.putAccessRules({
					payload: { rules: nextRules },
				}),
			);
			const saved = updated[index];
			if (saved === undefined) {
				throw new ApiError(500, "Platform did not return the updated access rule");
			}
			return mapAccessRule(saved);
		},

		deleteAccessRule: async (ruleId: number) => {
			const existing = await run((client) => client.admin.listAccessRules({}));
			const remaining = existing.filter((rule) => rule.id !== ruleId);
			if (remaining.length === existing.length) {
				throw new ApiError(404, `Rule ${ruleId} not found`);
			}
			await run((client) =>
				client.admin.putAccessRules({
					payload: { rules: remaining.map(toApiRuleInput) },
				}),
			);
		},

		listAccessLog: (filter) =>
			run((client) =>
				client.admin.listAccessLog({
					query: filter?.sessionId ? { sessionId: filter.sessionId } : {},
				}),
			).then((rows) => {
				const mapped = rows.map(mapAccessLogEntry);
				return filter?.userId === undefined
					? mapped
					: mapped.filter((entry) => entry.userId === filter.userId);
			}),
	};
}
