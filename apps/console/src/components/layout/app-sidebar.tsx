import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpenIcon, LayoutGridIcon, SettingsIcon, ShieldIcon, UsersIcon } from "lucide-react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { UserMenu } from "./user-menu";

const workspace = [
	{ to: "/", label: "Overview", icon: LayoutGridIcon, exact: true },
	{ to: "/bundles", label: "Knowledge bundles", icon: BookOpenIcon, exact: false },
	{ to: "/users", label: "Users", icon: UsersIcon, exact: false },
	{ to: "/access", label: "Access policy", icon: ShieldIcon, exact: false },
] as const;

const system = [{ to: "/settings", label: "Settings", icon: SettingsIcon, exact: false }] as const;

type NavItem = (typeof workspace)[number] | (typeof system)[number];

function NavItems({ items }: { items: ReadonlyArray<NavItem> }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const { isMobile, setOpenMobile } = useSidebar();
	return (
		<SidebarMenu>
			{items.map((item) => {
				const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
				return (
					<SidebarMenuItem key={item.to}>
						<SidebarMenuButton
							isActive={active}
							tooltip={item.label}
							render={
								<Link
									to={item.to}
									onClick={() => isMobile && setOpenMobile(false)}
								/>
							}
						>
							<item.icon />
							<span>{item.label}</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				);
			})}
		</SidebarMenu>
	);
}

export function AppSidebar() {
	return (
		<Sidebar collapsible="icon">
			<SidebarHeader className="h-(--h-header) justify-center px-3.5">
				<div className="flex items-center gap-2 overflow-hidden">
					<span
						aria-hidden
						className="grid size-(--h-chip) shrink-0 place-items-center rounded-xs bg-primary text-2xs font-semibold text-on-primary"
					>
						OC
					</span>
					<span className="truncate text-base font-medium text-ink group-data-[collapsible=icon]:hidden">
						OpenCap Console
					</span>
				</div>
			</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Workspace</SidebarGroupLabel>
					<NavItems items={workspace} />
				</SidebarGroup>
				<SidebarGroup className="mt-auto">
					<NavItems items={system} />
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter className="border-t border-rule p-2">
				<UserMenu />
			</SidebarFooter>
		</Sidebar>
	);
}
