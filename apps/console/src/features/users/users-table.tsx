import { Link } from "@tanstack/react-router";
import { createColumnHelper, useTable } from "@tanstack/react-table";
import { UsersIcon } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { consoleTableFeatures, type ConsoleTableFeatures } from "@/components/data-table/features";
import { EmptyState } from "@/components/states";
import { UserAvatar } from "@/components/ui/avatar";
import { formatRelative } from "@/shared/format";
import { roleLabel, type User } from "./model";
import { UserStatusBadge } from "./user-status-badge";

/** A user row with the team resolved, so sorting and search use the name. */
type UserRow = User & { teamName: string };

const helper = createColumnHelper<ConsoleTableFeatures, UserRow>();

const emptyRows: Array<UserRow> = [];

export function UsersTable({
	users,
	isLoading,
	search,
	teamName,
	onOpen,
	highlightedId,
	emptyAction,
}: {
	users: ReadonlyArray<User> | undefined;
	isLoading: boolean;
	search: string;
	teamName: (id: string | null) => string;
	onOpen: (user: User) => void;
	highlightedId: string | null;
	emptyAction?: ReactNode;
}) {
	const columns = useMemo(
		() =>
			helper.columns([
				// Name and email in one value, so the global search also matches emails.
				helper.accessor((user) => `${user.name} ${user.email}`, {
					id: "name",
					header: "Name",
					sortFn: "alphanumeric",
					cell: (info) => (
						<div className="flex items-center gap-2.5">
							<UserAvatar name={info.row.original.name} />
							<div className="flex min-w-0 flex-col leading-tight">
								<Link
									to="/users/$userId"
									params={{ userId: info.row.original.id }}
									onClick={(event) => event.stopPropagation()}
									className="truncate rounded-xs text-ink outline-none hover:underline hover:decoration-ink-4 hover:underline-offset-2 focus-visible:shadow-focus"
								>
									{info.row.original.name}
								</Link>
								<span className="truncate text-2xs text-ink-3">
									{info.row.original.email}
								</span>
							</div>
						</div>
					),
				}),
				helper.accessor((user) => roleLabel(user.role), {
					id: "role",
					header: "Role",
					sortFn: "alphanumeric",
					cell: (info) => <span className="text-ink-2">{info.getValue()}</span>,
				}),
				helper.accessor("teamName", {
					header: "Team",
					sortFn: "alphanumeric",
					cell: (info) => (
						<span
							className={
								info.row.original.teamId === null ? "text-ink-3" : "text-ink-2"
							}
						>
							{info.getValue()}
						</span>
					),
				}),
				helper.accessor("status", {
					header: "Status",
					sortFn: "alphanumeric",
					cell: (info) => <UserStatusBadge value={info.getValue()} />,
				}),
				helper.accessor("lastActiveAt", {
					header: "Last active",
					sortFn: "datetime",
					sortUndefined: "last",
					enableGlobalFilter: false,
					cell: (info) => (
						<span className="text-ink-2 tabular-nums">
							{formatRelative(info.getValue())}
						</span>
					),
				}),
			]),
		[],
	);
	const rows = useMemo(
		() => users?.map((user) => ({ ...user, teamName: teamName(user.teamId) })) ?? emptyRows,
		[users, teamName],
	);

	const table = useTable({
		features: consoleTableFeatures,
		columns,
		data: rows,
		getRowId: (user) => user.id,
		state: { globalFilter: search },
		globalFilterFn: "includesString",
		getColumnCanGlobalFilter: (column) => column.id !== "lastActiveAt",
		initialState: { sorting: [{ id: "name", desc: false }] },
	});

	return (
		<DataTable
			table={table}
			label="Users"
			isLoading={isLoading}
			alignRight={["lastActiveAt"]}
			onRowClick={onOpen}
			highlightedRowId={highlightedId}
			empty={
				<EmptyState
					icon={UsersIcon}
					title={search === "" ? "No users yet" : "No users match your filters"}
					hint={
						search === ""
							? "Invite people so they can connect their agent to knowledge bundles."
							: "Try a different name, email, role or team."
					}
					action={emptyAction}
				/>
			}
		/>
	);
}
