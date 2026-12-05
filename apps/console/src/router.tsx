import { QueryClientProvider } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createQueryClient } from "@/shared/api/query-client";
import { routeTree } from "./routeTree.gen";

export function createAppRouter() {
	const queryClient = createQueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		// Let TanStack Query own freshness; the router only coordinates loading.
		defaultPreloadStaleTime: 0,
		defaultPreload: "intent",
		defaultPendingMs: 150,
		defaultPendingMinMs: 300,
		scrollRestoration: true,
		Wrap: ({ children }) => (
			<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
		),
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof createAppRouter>;
	}
}
