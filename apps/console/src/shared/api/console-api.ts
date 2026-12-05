import type { AccessRule } from "@/features/access/model";
import type { Bundle, BundleFile, BundleFileSummary, BundleInput } from "@/features/bundles/model";
import type { Team } from "@/features/teams/model";
import type { User, UserInput } from "@/features/users/model";

/**
 * The console's typed API contract. Every screen talks to the backend only
 * through this interface, so swapping the mock adapter for the `@opencap/api`
 * HTTP adapter is controlled in `./index.ts`.
 */
export type ConsoleApi = {
	readonly mode: "mock" | "http";
	me: () => Promise<User>;

	listUsers: () => Promise<ReadonlyArray<User>>;
	getUser: (id: string) => Promise<User>;
	createUser: (input: UserInput) => Promise<User>;
	updateUser: (id: string, input: UserInput) => Promise<User>;

	listTeams: () => Promise<ReadonlyArray<Team>>;

	listBundles: () => Promise<ReadonlyArray<Bundle>>;
	getBundle: (id: string) => Promise<Bundle>;
	registerBundle: (input: BundleInput) => Promise<Bundle>;
	updateBundle: (id: string, input: BundleInput) => Promise<Bundle>;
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
