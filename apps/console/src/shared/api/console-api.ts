import type { AccessRule } from "@/features/access/model";
import type { Bundle, BundleInput } from "@/features/bundles/model";
import type { Team } from "@/features/teams/model";
import type { User, UserInput } from "@/features/users/model";

/**
 * The console's typed API contract. Every screen talks to the backend only
 * through this interface, so swapping the mock adapter for an HTTP adapter is
 * a one-line change in `./index.ts`.
 *
 * The platform has no HTTP management API yet (only the D1 schema in
 * `@opencap/db` and a hello-world MCP endpoint). Row shapes come from that
 * schema; methods and PROVISIONAL fields are proposals to align with the
 * backend team, not existing endpoints.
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
