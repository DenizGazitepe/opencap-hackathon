import { QueryClientProvider } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { api } from "./shared/api";
import { createQueryClient } from "./shared/api/query-client";
import { routeTree } from "./routeTree.gen";

export function createAppRouter() {
	let handlingUnauthorized = false;

	const queryClient = createQueryClient(() => {
		if (handlingUnauthorized) return;
		if (router.state.location.pathname === "/login") return;
		handlingUnauthorized = true;
		const redirect = router.state.location.href;
		void api.logout().finally(() => {
			queryClient.clear();
			void router
				.navigate({
					to: "/login",
					search: { redirect },
					replace: true,
				})
				.finally(() => {
					handlingUnauthorized = false;
				});
		});
	});

	const router = createRouter({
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

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof createAppRouter>;
	}
}
