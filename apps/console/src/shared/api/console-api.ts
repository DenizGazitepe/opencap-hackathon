import type { AccessLogEntry, AccessRule, AccessRuleInput } from "@/features/access/model";
import type { Bundle, BundleFile, BundleFileSummary, BundleInput } from "@/features/bundles/model";
import type { Team, TeamInput } from "@/features/teams/model";
import type { IssuedAgentSession, User, UserInput } from "@/features/users/model";

/**
 * The console's typed API contract. Every screen talks to the backend only
 * through this interface, so swapping the mock adapter for the `@opencap/api`
 * HTTP adapter is controlled in `./index.ts`.
 */
export type ConsoleApi = {
	readonly mode: "mock" | "http";
	isAuthenticated: () => boolean;
	login: (email: string, password: string) => Promise<User>;
	logout: () => Promise<void>;
	me: () => Promise<User>;

	listUsers: () => Promise<ReadonlyArray<User>>;
	getUser: (id: string) => Promise<User>;
	createUser: (input: UserInput) => Promise<User>;
	updateUser: (id: string, input: UserInput) => Promise<User>;
	deleteUser: (id: string) => Promise<void>;
	issueSession: (userId: string, lifetimeHours?: number) => Promise<IssuedAgentSession>;
	revokeSession: (sessionId: string) => Promise<void>;

	listTeams: () => Promise<ReadonlyArray<Team>>;
	putTeam: (id: string, input: TeamInput) => Promise<Team>;
	deleteTeam: (id: string) => Promise<void>;

	listBundles: () => Promise<ReadonlyArray<Bundle>>;
	getBundle: (id: string) => Promise<Bundle>;
	registerBundle: (input: BundleInput) => Promise<Bundle>;
	updateBundle: (id: string, input: BundleInput) => Promise<Bundle>;
	deleteBundle: (id: string) => Promise<void>;
	setBundleEnabled: (id: string, enabled: boolean) => Promise<Bundle>;
	syncBundle: (id: string) => Promise<Bundle>;

	listBundleFiles: (bundleId: string) => Promise<ReadonlyArray<BundleFileSummary>>;
	getBundleFile: (bundleId: string, path: string) => Promise<BundleFile>;
	putBundleFile: (
		bundleId: string,
		path: string,
		content: string,
		options?: { createOnly?: boolean },
	) => Promise<BundleFile>;
	deleteBundleFile: (bundleId: string, path: string) => Promise<void>;

	listAccessRules: () => Promise<ReadonlyArray<AccessRule>>;
	createAccessRule: (input: AccessRuleInput) => Promise<AccessRule>;
	updateAccessRule: (ruleId: number, input: AccessRuleInput) => Promise<AccessRule>;
	deleteAccessRule: (ruleId: number) => Promise<void>;
	listAccessLog: (filter?: {
		sessionId?: string;
		userId?: string;
	}) => Promise<ReadonlyArray<AccessLogEntry>>;
};

/** A typed API failure the UI can show; `notFound` drives 404 states. */
export class ApiError extends Error {
	readonly status: number;
	constructor(status: number, message: string) {
		super(message);
		this.name = "ApiError";
		this.status = status;
	}
}

export function isNotFound(error: unknown) {
	return error instanceof ApiError && error.status === 404;
}

export function isUnauthorized(error: unknown) {
	return error instanceof ApiError && error.status === 401;
}
