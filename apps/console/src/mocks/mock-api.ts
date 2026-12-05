import type { Bundle, BundleInput } from "@/features/bundles/model";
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

const applyUser = (user: User, input: UserInput) =>
	Object.assign(user, {
		name: input.name.trim(),
		email: input.email.trim(),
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
const startSync = (bundle: Bundle) => {
	Object.assign(bundle, { status: "syncing", lastError: null });
	setTimeout(() => {
		Object.assign(bundle, {
			status: "connected",
			lastSyncedAt: new Date(),
			updatedAt: new Date(),
		});
	}, SYNC_MS);
};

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
	const findBundle = (id: string) => {
		const bundle = bundles.find((candidate) => candidate.id === id);
		if (bundle === undefined) throw new ApiError(404, `Bundle ${id} not found`);
		return bundle;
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
			const email = input.email.trim().toLowerCase();
			if (users.some((user) => user.email === email)) {
				await delay(LATENCY_MS);
				throw new ApiError(409, `A user with ${email} already exists`);
			}
			const user = applyUser(
				{
					id: `u-${crypto.randomUUID().slice(0, 8)}`,
					name: "",
					email: "",
					role: null,
					teamId: null,
					status: "invited",
					createdAt: new Date(),
					lastActiveAt: null,
				},
				{ ...input, email },
			);
			users.push(user);
			return respond(user);
		},
		updateUser: async (id, input) => {
			await delay(LATENCY_MS);
			return structuredClone(applyUser(findUser(id), input));
		},

		listTeams: async () => respond(teams),

		listBundles: async () => respond(bundles),
		getBundle: async (id) => {
			await delay(LATENCY_MS);
			return structuredClone(findBundle(id));
		},
		registerBundle: async (input) => {
			if (bundles.some((bundle) => bundle.id === input.id)) {
				await delay(LATENCY_MS);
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
			return respond(bundle);
		},
		updateBundle: async (id, input) => {
			await delay(LATENCY_MS);
			return structuredClone(applyBundle(findBundle(id), input));
		},
		setBundleEnabled: async (id, enabled) => {
			await delay(LATENCY_MS);
			const bundle = findBundle(id);
			Object.assign(bundle, {
				status: enabled ? "connected" : "disabled",
				mcp: { ...bundle.mcp, enabled },
				updatedAt: new Date(),
			});
			return structuredClone(bundle);
		},
		syncBundle: async (id) => {
			await delay(LATENCY_MS);
			const bundle = findBundle(id);
			startSync(bundle);
			return structuredClone(bundle);
		},

		listAccessRules: async () => respond(rules),
	};
}
