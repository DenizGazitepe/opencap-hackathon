import { QueryClientProvider } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createRouterContext } from "./router-context";
import { routeTree } from "./routeTree.gen";

export function createAppRouter() {
	const context = createRouterContext();
	return createRouter({
		routeTree,
		context,
		// Let TanStack Query own freshness; the router only coordinates loading.
		defaultPreloadStaleTime: 0,
		defaultPreload: "intent",
		defaultPendingMs: 150,
		defaultPendingMinMs: 300,
		scrollRestoration: true,
		Wrap: ({ children }) => (
			<QueryClientProvider client={context.queryClient}>{children}</QueryClientProvider>
		),
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof createAppRouter>;
	}
}
