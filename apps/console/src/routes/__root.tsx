import {
	createRootRouteWithContext,
	type ErrorComponentProps,
	Link,
	Outlet,
	useRouter,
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

export const Route = createRootRouteWithContext<RouterContext>()({
	component: RootLayout,
	notFoundComponent: NotFound,
	errorComponent: RootError,
});

/** Retry reruns the failed route loaders (`router.invalidate`), not only the boundary. */
function RootError({ error, reset }: ErrorComponentProps) {
	const router = useRouter();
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
	return (
		<MotionConfig reducedMotion="user">
			<TooltipProvider>
				<AppShell>
					<Outlet />
				</AppShell>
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
