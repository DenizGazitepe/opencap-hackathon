import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";
import { CompassIcon } from "lucide-react";
import { MotionConfig } from "motion/react";
import { AppShell } from "@/components/layout/app-shell";
import { Panel } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
	component: RootLayout,
	notFoundComponent: NotFound,
	errorComponent: ({ error, reset }) => (
		<Panel>
			<ErrorState title="Something went wrong" error={error} onRetry={reset} />
		</Panel>
	),
});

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
					<Button size="sm" asChild>
						<Link to="/">Back to overview</Link>
					</Button>
				}
			/>
		</Panel>
	);
}
