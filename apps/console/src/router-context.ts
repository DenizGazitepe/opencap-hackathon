import { createQueryClient } from "@/shared/api/query-client";

/**
 * Builds the context every route receives (loaders, `beforeLoad`, hooks).
 * Called once per router, so each router owns its own cache.
 */
export function createRouterContext() {
	return { queryClient: createQueryClient() };
}

/** The root route's context type, derived from the factory so the two never drift. */
export type RouterContext = ReturnType<typeof createRouterContext>;
