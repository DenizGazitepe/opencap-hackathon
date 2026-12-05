import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { FilterTabs, SearchField, TableToolbar } from "@/components/data-table/toolbar";
import { PageHeader } from "@/components/layout/page-header";
import { Panel } from "@/components/panel";
import { ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { useTeamName } from "@/features/teams/queries";
import { type UserStatus, userStatuses } from "@/features/users/model";
import { usersQuery } from "@/features/users/queries";
import { UserFormDialog } from "@/features/users/user-form-dialog";
import { userStatusLabel } from "@/features/users/user-status-badge";
import { UsersTable } from "@/features/users/users-table";

type StatusFilter = UserStatus | "all";
type UsersSearch = { q?: string; status?: StatusFilter };

const isStatusFilter = (value: unknown): value is StatusFilter =>
	value === "all" || userStatuses.some((status) => status === value);

/** Drops defaults so the URL only carries active filters. */
const cleanSearch = (search: Record<string, unknown>): UsersSearch => ({
	...(typeof search["q"] === "string" && search["q"] !== "" ? { q: search["q"] } : {}),
	...(isStatusFilter(search["status"]) && search["status"] !== "all"
		? { status: search["status"] }
		: {}),
});

export const Route = createFileRoute("/users/")({
	validateSearch: cleanSearch,
	loader: ({ context }) => {
		void context.queryClient.prefetchQuery(usersQuery());
	},
	component: UsersPage,
});

function UsersPage() {
	const { q = "", status = "all" } = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });
	const users = useQuery(usersQuery());
	const teamName = useTeamName();
	const [inviteOpen, setInviteOpen] = useState(false);
	const [highlightedId, setHighlightedId] = useState<string | null>(null);

	const setSearch = (next: UsersSearch) =>
		navigate({ search: (previous) => cleanSearch({ ...previous, ...next }), replace: true });

	const counts = useMemo(() => {
		const all = users.data ?? [];
		return Object.fromEntries(
			userStatuses.map((value) => [
				value,
				all.filter((user) => user.status === value).length,
			]),
		);
	}, [users.data]);

	const visible = useMemo(
		() =>
			status === "all" ? users.data : users.data?.filter((user) => user.status === status),
		[users.data, status],
	);

	const invite = (
		<Button variant="primary" onClick={() => setInviteOpen(true)}>
			<PlusIcon />
			Invite user
		</Button>
	);

	return (
		<>
			<PageHeader
				title="Users"
				description="People who connect their agent to the platform. Role and team decide which bundles they can read."
				actions={invite}
			/>
			<Panel>
				<TableToolbar>
					<FilterTabs
						label="Filter by status"
						value={status}
						onChange={(value) => setSearch({ status: value })}
						options={[
							{ value: "all", label: "All", count: users.data?.length ?? 0 },
							...userStatuses.map((value) => ({
								value,
								label: userStatusLabel(value),
								count: counts[value] ?? 0,
							})),
						]}
					/>
					<SearchField
						label="Search users"
						placeholder="Search name, email, role, team"
						value={q}
						onChange={(value) => setSearch({ q: value })}
					/>
				</TableToolbar>
				{users.isError ? (
					<ErrorState error={users.error} onRetry={() => void users.refetch()} />
				) : (
					<UsersTable
						users={visible}
						isLoading={users.isPending}
						search={q}
						teamName={teamName}
						highlightedId={highlightedId}
						onOpen={(user) =>
							navigate({ to: "/users/$userId", params: { userId: user.id } })
						}
					/>
				)}
			</Panel>
			<UserFormDialog
				open={inviteOpen}
				onOpenChange={setInviteOpen}
				onSaved={(user) => {
					setHighlightedId(user.id);
					setTimeout(() => setHighlightedId(null), 1600);
				}}
			/>
		</>
	);
}
