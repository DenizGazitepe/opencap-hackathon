import type { AccessLogEntry, AccessRule } from "@/features/access/model";
import type { Bundle, BundleFile, BundleInput, BundleStatus } from "@/features/bundles/model";
import type { Team } from "@/features/teams/model";
import type { IssuedAgentSession, User, UserInput } from "@/features/users/model";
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
		isAuthenticated: api.isAuthenticated,
		login: wrap("login", api.login),
		logout: wrap("logout", api.logout),
		me: wrap("me", api.me),
		listUsers: wrap("listUsers", api.listUsers),
		getUser: wrap("getUser", api.getUser),
		createUser: wrap("createUser", api.createUser),
		updateUser: wrap("updateUser", api.updateUser),
		deleteUser: wrap("deleteUser", api.deleteUser),
		issueSession: wrap("issueSession", api.issueSession),
		revokeSession: wrap("revokeSession", api.revokeSession),
		listTeams: wrap("listTeams", api.listTeams),
		putTeam: wrap("putTeam", api.putTeam),
		deleteTeam: wrap("deleteTeam", api.deleteTeam),
		listBundles: wrap("listBundles", api.listBundles),
		getBundle: wrap("getBundle", api.getBundle),
		registerBundle: wrap("registerBundle", api.registerBundle),
		updateBundle: wrap("updateBundle", api.updateBundle),
		deleteBundle: wrap("deleteBundle", api.deleteBundle),
		setBundleEnabled: wrap("setBundleEnabled", api.setBundleEnabled),
		syncBundle: wrap("syncBundle", api.syncBundle),
		listBundleFiles: wrap("listBundleFiles", api.listBundleFiles),
		getBundleFile: wrap("getBundleFile", api.getBundleFile),
		putBundleFile: wrap("putBundleFile", api.putBundleFile),
		deleteBundleFile: wrap("deleteBundleFile", api.deleteBundleFile),
		listAccessRules: wrap("listAccessRules", api.listAccessRules),
		createAccessRule: wrap("createAccessRule", api.createAccessRule),
		updateAccessRule: wrap("updateAccessRule", api.updateAccessRule),
		deleteAccessRule: wrap("deleteAccessRule", api.deleteAccessRule),
		listAccessLog: wrap("listAccessLog", api.listAccessLog),
	};
}

function createStore(): ConsoleApi {
	const now = Date.now();
	const teams = seedTeams();
	const users = seedUsers(now);
	const bundles = seedBundles(now);
	const rules = seedAccessRules();
	let nextRuleId = Math.max(0, ...rules.map((rule) => rule.id)) + 1;
	const accessLog: Array<AccessLogEntry> = [
		{
			id: 1,
			sessionId: "sess-mock-ferrostahl",
			userId: "u-amira",
			action: "open",
			bundleId: "account/ferrostahl",
			conceptId: "account/ferrostahl/overview/summary",
			decision: "allowed",
			ruleId: 3,
			reason: "Ferrostahl account team reads all Ferrostahl concepts",
			createdAt: new Date(now - 12 * 60_000),
		},
		{
			id: 2,
			sessionId: "sess-mock-alutech",
			userId: "u-leonie",
			action: "open",
			bundleId: "account/ferrostahl",
			conceptId: "account/ferrostahl/commercial/pricing",
			decision: "denied",
			ruleId: 5,
			reason: "AluTech team cannot read internal or confidential Ferrostahl content",
			createdAt: new Date(now - 5 * 60_000),
		},
		{
			id: 3,
			sessionId: "sess-mock-alutech",
			userId: "u-leonie",
			action: "select_bundles",
			bundleId: "account/alutech",
			conceptId: null,
			decision: "allowed",
			ruleId: 4,
			reason: "AluTech account team reads all AluTech concepts",
			createdAt: new Date(now - 2 * 60_000),
		},
	];
	const activeSessions = new Set<string>(["sess-mock-ferrostahl", "sess-mock-alutech"]);
	let signedIn = true;
	let meId = "u-ines";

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
		isAuthenticated: () => signedIn,
		login: async (email, password) => {
			await delay(LATENCY_MS);
			if (password.trim().length === 0) {
				throw new ApiError(401, "Invalid email or password");
			}
			const found =
				users.find((u) => u.email === normalizeEmail(email) && u.isAdmin) ?? findUser(meId);
			meId = found.id;
			signedIn = true;
			return structuredClone(found);
		},
		logout: async () => {
			await delay(LATENCY_MS);
			signedIn = false;
		},
		me: async () => {
			if (!signedIn) throw new ApiError(401, "Unauthorized");
			return respond(findUser(meId));
		},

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
					hasPassword: input.password !== undefined && input.password.length > 0,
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
			if (input.password !== undefined && input.password.length > 0) {
				user.hasPassword = true;
			}
			return structuredClone(applyUser(user, input));
		},
		deleteUser: async (id) => {
			await delay(LATENCY_MS);
			const idx = users.findIndex((user) => user.id === id);
			if (idx === -1) throw new ApiError(404, `User ${id} not found`);
			users.splice(idx, 1);
		},
		issueSession: async (userId, lifetimeHours = 24): Promise<IssuedAgentSession> => {
			await delay(LATENCY_MS);
			findUser(userId);
			const sessionId = `sess-${crypto.randomUUID().slice(0, 8)}`;
			activeSessions.add(sessionId);
			return {
				token: `oc_mock_${crypto.randomUUID().replaceAll("-", "")}`,
				sessionId,
				userId,
				expiresAt: new Date(Date.now() + lifetimeHours * 3_600_000),
			};
		},
		revokeSession: async (sessionId) => {
			await delay(LATENCY_MS);
			if (!activeSessions.delete(sessionId)) {
				throw new ApiError(404, `Session ${sessionId} not found`);
			}
		},

		listTeams: async () => respond(teams),
		putTeam: async (id, input) => {
			await delay(LATENCY_MS);
			const existing = teams.find((team) => team.id === id);
			if (existing !== undefined) {
				existing.name = input.name.trim();
				existing.description = input.description?.trim() || null;
				return structuredClone(existing);
			}
			const created: Team = {
				id,
				name: input.name.trim(),
				description: input.description?.trim() || null,
				createdAt: new Date(),
			};
			teams.push(created);
			return structuredClone(created);
		},
		deleteTeam: async (id) => {
			await delay(LATENCY_MS);
			if (bundles.some((bundle) => bundle.ownerTeam === id)) {
				throw new ApiError(409, `Team ${id} still owns bundles`);
			}
			const idx = teams.findIndex((team) => team.id === id);
			if (idx === -1) throw new ApiError(404, `Team ${id} not found`);
			teams.splice(idx, 1);
		},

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
		deleteBundle: async (id) => {
			await delay(LATENCY_MS);
			const idx = bundles.findIndex((bundle) => bundle.id === id);
			if (idx === -1) throw new ApiError(404, `Bundle ${id} not found`);
			bundles.splice(idx, 1);
			bundleFiles.delete(id);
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
		createAccessRule: async (input) => {
			await delay(LATENCY_MS);
			const created: AccessRule = {
				id: nextRuleId++,
				subjectKind: input.subjectKind,
				subjectId: input.subjectKind === "everyone" ? null : input.subjectId,
				bundlePattern: input.bundlePattern.trim(),
				sensitivity: input.sensitivity,
				effect: input.effect,
				reason: input.reason.trim(),
				createdAt: new Date(),
			};
			rules.push(created);
			return structuredClone(created);
		},
		updateAccessRule: async (ruleId, input) => {
			await delay(LATENCY_MS);
			const existing = rules.find((rule) => rule.id === ruleId);
			if (existing === undefined) throw new ApiError(404, `Rule ${ruleId} not found`);
			Object.assign(existing, {
				subjectKind: input.subjectKind,
				subjectId: input.subjectKind === "everyone" ? null : input.subjectId,
				bundlePattern: input.bundlePattern.trim(),
				sensitivity: input.sensitivity,
				effect: input.effect,
				reason: input.reason.trim(),
			});
			return structuredClone(existing);
		},
		deleteAccessRule: async (ruleId) => {
			await delay(LATENCY_MS);
			const idx = rules.findIndex((rule) => rule.id === ruleId);
			if (idx === -1) throw new ApiError(404, `Rule ${ruleId} not found`);
			rules.splice(idx, 1);
		},
		listAccessLog: async (filter) => {
			const filtered = accessLog.filter(
				(entry) =>
					(filter?.userId === undefined || entry.userId === filter.userId) &&
					(filter?.sessionId === undefined || entry.sessionId === filter.sessionId),
			);
			return respond(
				filtered.toSorted((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
			);
		},
	};
}
