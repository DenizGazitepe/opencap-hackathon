import type { Bundle, BundleFile, BundleInput, BundleStatus } from "@/features/bundles/model";
import type { User, UserInput } from "@/features/users/model";
import { ApiError, type ConsoleApi } from "@/shared/api/console-api";
import { seedAccessRules, seedBundles, seedTeams, seedUsers } from "./fixtures";
import type { MockMethod, MockOptions } from "./options";

const LATENCY_MS = 280;
const SYNC_MS = 2400;

const delay = (ms: number) =>
	new Promise<void>((resolve) => {
		setTimeout(resolve, ms);
	});

const respond = async <A>(value: A) => {
	await delay(LATENCY_MS);
	return structuredClone(value);
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const applyUser = (user: User, input: UserInput) =>
	Object.assign(user, {
		name: input.name.trim(),
		email: normalizeEmail(input.email),
		role: input.role,
		teamId: input.teamId,
		status: input.status,
	});
const applyBundle = (bundle: Bundle, input: BundleInput) =>
	Object.assign(bundle, {
		group: input.group,
		title: input.title.trim(),
		description: input.description.trim(),
		ownerTeam: input.ownerTeam,
		domains: input.domains,
		source: input.source,
		mcp: { ...bundle.mcp, enabled: input.mcpEnabled },
		updatedAt: new Date(),
	});

/** Sync health, tracked apart from MCP exposure; `run` ties a timer to the sync that started it. */
type SyncHealth = { state: Exclude<BundleStatus, "disabled">; run: number };

/**
 * An in-memory implementation of `ConsoleApi` with realistic latency. State
 * lives in this closure and resets on reload.
 */
export function createMockApi(options: MockOptions = { latencyMs: 0, fail: [] }): ConsoleApi {
	return withOptions(createStore(), options);
}

/** Applies the test knobs: extra latency and injected failures per method. */
function withOptions(api: ConsoleApi, options: MockOptions): ConsoleApi {
	const wrap =
		<Args extends Array<unknown>, Result>(
			name: MockMethod,
			call: (...args: Args) => Promise<Result>,
		) =>
		async (...args: Args) => {
			if (options.latencyMs > 0) await delay(options.latencyMs);
			if (options.fail.includes(name)) {
				await delay(LATENCY_MS);
				throw new ApiError(503, `The platform did not respond (mock failure for ${name}).`);
			}
			return call(...args);
		};
	return {
		mode: api.mode,
		me: wrap("me", api.me),
		listUsers: wrap("listUsers", api.listUsers),
		getUser: wrap("getUser", api.getUser),
		createUser: wrap("createUser", api.createUser),
		updateUser: wrap("updateUser", api.updateUser),
		listTeams: wrap("listTeams", api.listTeams),
		listBundles: wrap("listBundles", api.listBundles),
		getBundle: wrap("getBundle", api.getBundle),
		registerBundle: wrap("registerBundle", api.registerBundle),
		updateBundle: wrap("updateBundle", api.updateBundle),
		setBundleEnabled: wrap("setBundleEnabled", api.setBundleEnabled),
		syncBundle: wrap("syncBundle", api.syncBundle),
		listBundleFiles: wrap("listBundleFiles", api.listBundleFiles),
		getBundleFile: wrap("getBundleFile", api.getBundleFile),
		putBundleFile: wrap("putBundleFile", api.putBundleFile),
		deleteBundleFile: wrap("deleteBundleFile", api.deleteBundleFile),
		listAccessRules: wrap("listAccessRules", api.listAccessRules),
	};
}

function createStore(): ConsoleApi {
	const now = Date.now();
	const teams = seedTeams();
	const users = seedUsers(now);
	const bundles = seedBundles(now);
	const rules = seedAccessRules();
	const meId = "u-ines";

	const findUser = (id: string) => {
		const user = users.find((candidate) => candidate.id === id);
		if (user === undefined) throw new ApiError(404, `User ${id} not found`);
		return user;
	};
	const ensureUniqueEmail = (email: string, exceptId: string | null) => {
		const normalized = normalizeEmail(email);
		const taken = users.some((user) => user.email === normalized && user.id !== exceptId);
		if (taken) throw new ApiError(409, `A user with ${normalized} already exists`);
	};

	// The bundle status is derived: "disabled" while MCP exposure is off,
	// otherwise the sync health. Toggling exposure never fakes a sync result,
	// and a running sync completes even while exposure is off.
	const health = new Map<string, SyncHealth>();
	const refreshStatus = (bundle: Bundle) =>
		Object.assign(bundle, {
			status: bundle.mcp.enabled ? (health.get(bundle.id)?.state ?? "connected") : "disabled",
		});
	const startSync = (bundle: Bundle) => {
		const run = (health.get(bundle.id)?.run ?? 0) + 1;
		health.set(bundle.id, { state: "syncing", run });
		Object.assign(bundle, { lastError: null });
		refreshStatus(bundle);
		setTimeout(() => {
			if (health.get(bundle.id)?.run !== run) return;
			health.set(bundle.id, { state: "connected", run });
			Object.assign(bundle, { lastSyncedAt: new Date(), updatedAt: new Date() });
			refreshStatus(bundle);
		}, SYNC_MS);
	};
	for (const bundle of bundles) {
		health.set(bundle.id, {
			state: bundle.status === "disabled" ? "connected" : bundle.status,
			run: 0,
		});
		// Seeded syncs need a completion path like any other sync.
		if (bundle.status === "syncing") startSync(bundle);
	}

	const findBundle = (id: string) => {
		const bundle = bundles.find((candidate) => candidate.id === id);
		if (bundle === undefined) throw new ApiError(404, `Bundle ${id} not found`);
		return bundle;
	};

	const encoder = new TextEncoder();
	const makeFile = (path: string, content: string, updatedAt: Date): BundleFile => ({
		path,
		content,
		sizeBytes: encoder.encode(content).byteLength,
		etag: `mock-${path.length}-${content.length}`,
		updatedAt,
	});
	const bundleFiles = new Map<string, Map<string, BundleFile>>();
	for (const bundle of bundles) {
		const files = new Map<string, BundleFile>();
		files.set(
			"index.md",
			makeFile(
				"index.md",
				`---\nokf_version: "${bundle.okfVersion ?? "0.2"}"\n---\n\n# ${bundle.title}\n\n${bundle.description}\n`,
				bundle.updatedAt,
			),
		);
		files.set(
			"overview/summary.md",
			makeFile(
				"overview/summary.md",
				`---\ntype: Overview\ntitle: ${bundle.title} Overview\ndescription: ${bundle.description}\nsensitivity: internal\ntags: [${bundle.tags.join(", ")}]\n---\n\n# ${bundle.title}\n\n${bundle.description}\n`,
				bundle.updatedAt,
			),
		);
		bundleFiles.set(bundle.id, files);
	}
	const filesFor = (bundleId: string) => {
		findBundle(bundleId);
		let files = bundleFiles.get(bundleId);
		if (files === undefined) {
			files = new Map();
			bundleFiles.set(bundleId, files);
		}
		return files;
	};
	return {
		mode: "mock",
		me: async () => respond(findUser(meId)),

		listUsers: async () => respond(users),
		getUser: async (id) => {
			await delay(LATENCY_MS);
			return structuredClone(findUser(id));
		},
		createUser: async (input) => {
			await delay(LATENCY_MS);
			ensureUniqueEmail(input.email, null);
			const user = applyUser(
				{
					id: `u-${crypto.randomUUID().slice(0, 8)}`,
					name: "",
					email: "",
					isAdmin: input.role === "admin",
					role: null,
					teamId: null,
					status: "invited",
					createdAt: new Date(),
					lastActiveAt: null,
				},
				input,
			);
			users.push(user);
			return structuredClone(user);
		},
		updateUser: async (id, input) => {
			await delay(LATENCY_MS);
			const user = findUser(id);
			ensureUniqueEmail(input.email, user.id);
			return structuredClone(applyUser(user, input));
		},

		listTeams: async () => respond(teams),

		listBundles: async () => respond(bundles),
		getBundle: async (id) => {
			await delay(LATENCY_MS);
			return structuredClone(findBundle(id));
		},
		registerBundle: async (input) => {
			await delay(LATENCY_MS);
			if (bundles.some((bundle) => bundle.id === input.id)) {
				throw new ApiError(409, `Bundle ${input.id} is already registered`);
			}
			const registered = new Date();
			const bundle = applyBundle(
				{
					id: input.id,
					group: input.group,
					title: "",
					description: "",
					ownerTeam: null,
					okfVersion: null,
					conceptCount: 0,
					sizeBytes: 0,
					contentHash: null,
					sourceUpdatedAt: null,
					registeredAt: registered,
					updatedAt: registered,
					status: "syncing",
					lastSyncedAt: null,
					lastError: null,
					domains: [],
					tags: [],
					source: input.source,
					mcp: {
						enabled: input.mcpEnabled,
						tools: ["list_bundles", "search", "open", "follow_link"],
					},
				},
				input,
			);
			bundles.push(bundle);
			startSync(bundle);
			return structuredClone(bundle);
		},
		updateBundle: async (id, input) => {
			await delay(LATENCY_MS);
			return structuredClone(refreshStatus(applyBundle(findBundle(id), input)));
		},
		setBundleEnabled: async (id, enabled) => {
			await delay(LATENCY_MS);
			const bundle = findBundle(id);
			Object.assign(bundle, { mcp: { ...bundle.mcp, enabled }, updatedAt: new Date() });
			return structuredClone(refreshStatus(bundle));
		},
		syncBundle: async (id) => {
			await delay(LATENCY_MS);
			const bundle = findBundle(id);
			startSync(bundle);
			return structuredClone(bundle);
		},

		listBundleFiles: async (bundleId) => {
			await delay(LATENCY_MS);
			const files = filesFor(bundleId);
			return structuredClone(
				Array.from(files.values())
					.map(({ path, sizeBytes, etag, updatedAt }) => ({
						path,
						sizeBytes,
						etag,
						updatedAt,
					}))
					.toSorted((a, b) => a.path.localeCompare(b.path)),
			);
		},
		getBundleFile: async (bundleId, path) => {
			await delay(LATENCY_MS);
			const file = filesFor(bundleId).get(path);
			if (file === undefined) throw new ApiError(404, `File ${path} not found`);
			return structuredClone(file);
		},
		putBundleFile: async (bundleId, path, content, options) => {
			await delay(LATENCY_MS);
			const files = filesFor(bundleId);
			if (options?.createOnly === true && files.has(path)) {
				throw new ApiError(409, `File ${path} already exists`);
			}
			const file = makeFile(path, content, new Date());
			files.set(path, file);
			const bundle = findBundle(bundleId);
			Object.assign(bundle, { updatedAt: file.updatedAt });
			return structuredClone(file);
		},
		deleteBundleFile: async (bundleId, path) => {
			await delay(LATENCY_MS);
			const files = filesFor(bundleId);
			if (!files.delete(path)) throw new ApiError(404, `File ${path} not found`);
		},

		listAccessRules: async () => respond(rules),
	};
}
