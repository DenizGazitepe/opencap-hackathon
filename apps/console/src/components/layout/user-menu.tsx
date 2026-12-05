import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronsUpDownIcon, LogOutIcon, SettingsIcon, UserIcon } from "lucide-react";
import { UserAvatar } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuLinkItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { roleLabel } from "@/features/users/model";
import { meQuery, useLogout } from "@/features/users/queries";

export function UserMenu() {
	const { data: me } = useQuery(meQuery());
	const logout = useLogout();
	const navigate = useNavigate();
	const { isMobile, setOpenMobile } = useSidebar();
	const closeMobile = () => isMobile && setOpenMobile(false);

	const handleSignOut = () => {
		closeMobile();
		logout.mutate(undefined, {
			onSettled: () => {
				void navigate({ to: "/login", replace: true });
			},
		});
	};

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger
						render={
							<SidebarMenuButton
								size="lg"
								className="h-10 gap-2.5"
								aria-label="Open user menu"
							/>
						}
					>
						{me === undefined ? (
							<Skeleton className="size-6 rounded-full" />
						) : (
							<UserAvatar name={me.name} />
						)}
						<span className="flex min-w-0 flex-1 flex-col leading-tight">
							<span className="truncate text-base text-ink">{me?.name ?? "…"}</span>
							<span className="truncate text-2xs text-ink-3">
								{roleLabel(me?.role ?? null)}
							</span>
						</span>
						<ChevronsUpDownIcon className="ml-auto text-ink-3" />
					</DropdownMenuTrigger>
					<DropdownMenuContent side="top" align="start" className="w-(--anchor-width)">
						<DropdownMenuLabel>
							<span className="block truncate text-ink">{me?.name}</span>
							<span className="block truncate text-2xs text-ink-3">{me?.email}</span>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						{me === undefined ? null : (
							<DropdownMenuLinkItem
								render={
									<Link
										to="/users/$userId"
										params={{ userId: me.id }}
										onClick={closeMobile}
									/>
								}
							>
								<UserIcon />
								Profile
							</DropdownMenuLinkItem>
						)}
						<DropdownMenuLinkItem
							render={<Link to="/settings" onClick={closeMobile} />}
						>
							<SettingsIcon />
							Settings
						</DropdownMenuLinkItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem disabled={logout.isPending} onClick={handleSignOut}>
							<LogOutIcon />
							Sign out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
