import { useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import type * as React from "react";
import { ClaudeCodeInstall } from "@/components/claude-code-install";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { api } from "@/shared/api";
import { pageEnter } from "@/shared/motion";
import { AppSidebar } from "./app-sidebar";
import { Breadcrumbs } from "./breadcrumbs";
import { ThemeToggle } from "./theme-toggle";

/** Sidebar, top bar with breadcrumbs, and the scrollable main content area. */
export function AppShell({ children }: { children: React.ReactNode }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });

	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset className="min-w-0 bg-canvas">
				<header className="sticky top-0 z-20 flex h-(--h-header) shrink-0 items-center gap-2 border-b border-rule bg-canvas/85 px-3 backdrop-blur-md">
					<SidebarTrigger className="text-ink-3" />
					<Separator orientation="vertical" className="mr-1 h-4!" />
					<Breadcrumbs />
					<div className="ml-auto flex items-center gap-2">
						{api.mode === "mock" ? (
							<Tooltip>
								<TooltipTrigger
									render={
										<Badge
											tone="wait"
											tabIndex={0}
											className="outline-none focus-visible:shadow-focus"
										/>
									}
								>
									Mock data
								</TooltipTrigger>
								<TooltipContent side="bottom" align="end" className="max-w-64">
									The platform has no management API yet. Changes live in memory
									and reset on reload.
								</TooltipContent>
							</Tooltip>
						) : null}
						<ClaudeCodeInstall />
						<ThemeToggle />
					</div>
				</header>
				<motion.div
					key={pathname}
					initial={pageEnter.initial}
					animate={pageEnter.animate}
					transition={pageEnter.transition}
					className="mx-auto w-full max-w-(--w-content) flex-1 px-6 pt-6 pb-12"
				>
					{children}
				</motion.div>
			</SidebarInset>
		</SidebarProvider>
	);
}
