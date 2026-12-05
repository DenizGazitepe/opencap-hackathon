import {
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
import type { AccessRule } from "@/features/access/model";
import type { Bundle, BundleFile, BundleFileSummary, BundleInput } from "@/features/bundles/model";
import type { Team } from "@/features/teams/model";
import type { User, UserInput } from "@/features/users/model";
import { ApiError, type ConsoleApi } from "./console-api";

const TOKEN_STORAGE_KEY = "opencap.admin.token";

const getSessionToken = (): string | null => {
	if (typeof window === "undefined") return null;
	return window.localStorage.getItem(TOKEN_STORAGE_KEY);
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
	mcp: { enabled: true, tools: ["list_bundles", "search", "open", "follow_link"] },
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
	permission: r.permission,
	reason: r.reason,
	createdAt: DateTime.toDateUtc(r.createdAt),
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
	createdAt: new Date(0),
	status: "active",
	lastActiveAt: null,
});

const toApiError = (error: unknown): ApiError => {
	if (error instanceof ApiError) return error;
	if (Predicate.isTagged(error, "NotFound")) return new ApiError(404, "Not found");
	if (Predicate.isTagged(error, "Unauthorized")) return new ApiError(401, "Unauthorized");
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

		getUser: async (id) => {
			const users = await run((client) => client.admin.listUsers({}));
			const found = users.find((u) => u.id === id);
			if (found === undefined) throw new ApiError(404, `User ${id} not found`);
			return mapUser(found);
		},

		createUser: (input: UserInput) => {
			const id =
				input.email
					.split("@")[0]
					?.toLowerCase()
					.replaceAll(/[^a-z0-9-]/g, "-") || "user";
			return run((client) =>
				client.admin.putUser({
					params: { userId: id },
					payload: {
						name: input.name,
						role: input.role,
						teamId: input.teamId,
						email: input.email,
						isAdmin: input.role === "admin",
					},
				}),
			).then(mapUser);
		},

		updateUser: (id: string, input: UserInput) =>
			run((client) =>
				client.admin.putUser({
					params: { userId: id },
					payload: {
						name: input.name,
						role: input.role,
						teamId: input.teamId,
						email: input.email,
						isAdmin: input.role === "admin",
					},
				}),
			).then(mapUser),

		listTeams: () =>
			run((client) => client.admin.listTeams({})).then((rows) => rows.map(mapTeam)),

		listBundles: () =>
			run((client) => client.bundles.list({})).then((rows) => rows.map(mapBundle)),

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
	};
}
