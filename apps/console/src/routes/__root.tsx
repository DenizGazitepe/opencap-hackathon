import {
	createRootRouteWithContext,
	type ErrorComponentProps,
	Link,
	Outlet,
	redirect,
	useRouter,
	useRouterState,
} from "@tanstack/react-router";
import { CompassIcon } from "lucide-react";
import { MotionConfig } from "motion/react";
import { AppShell } from "@/components/layout/app-shell";
import { Panel } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { buttonVariants } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { RouterContext } from "@/router-context";
import { api, isUnauthorized } from "@/shared/api";

export const Route = createRootRouteWithContext<RouterContext>()({
	beforeLoad: ({ location }) => {
		if (location.pathname !== "/login" && !api.isAuthenticated()) {
			throw redirect({
				to: "/login",
				search: { redirect: location.href },
			});
		}
	},
	component: RootLayout,
	notFoundComponent: NotFound,
	errorComponent: RootError,
});

/** Retry reruns the failed route loaders (`router.invalidate`), not only the boundary. */
function RootError({ error, reset }: ErrorComponentProps) {
	const router = useRouter();
	// 401s are handled centrally by the QueryClient cache error handler in router.tsx.
	if (isUnauthorized(error)) return null;

	return (
		<Panel>
			<ErrorState
				title="Something went wrong"
				error={error}
				onRetry={() => {
					reset();
					void router.invalidate();
				}}
			/>
		</Panel>
	);
}

function RootLayout() {
	const isLogin = useRouterState({
		select: (state) => state.location.pathname === "/login",
	});

	return (
		<MotionConfig reducedMotion="user">
			<TooltipProvider>
				{isLogin ? (
					<Outlet />
				) : (
					<AppShell>
						<Outlet />
					</AppShell>
				)}
				<Toaster />
			</TooltipProvider>
		</MotionConfig>
	);
}

function NotFound() {
	return (
		<Panel>
			<EmptyState
				icon={CompassIcon}
				title="Page not found"
				hint="The page does not exist or was moved."
				action={
					<Link to="/" className={buttonVariants({ size: "sm" })}>
						Back to overview
					</Link>
				}
			/>
		</Panel>
	);
}
