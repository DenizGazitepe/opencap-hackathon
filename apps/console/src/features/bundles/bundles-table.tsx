import { createColumnHelper, useTable } from "@tanstack/react-table";
import { BookOpenIcon } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { consoleTableFeatures, type ConsoleTableFeatures } from "@/components/data-table/features";
import { EmptyState } from "@/components/states";
import { Chip } from "@/components/ui/badge";
import { formatNumber, formatRelative } from "@/shared/format";
import { BundleStatusBadge } from "./bundle-status";
import type { Bundle } from "./model";

/** A bundle row with its owner team resolved, so sorting and search use the name. */
type BundleRow = Bundle & { ownerName: string };

const helper = createColumnHelper<ConsoleTableFeatures, BundleRow>();
const emptyRows: Array<BundleRow> = [];

export function BundlesTable({
	bundles,
	isLoading,
	search,
	teamName,
	onOpen,
	emptyAction,
}: {
	bundles: ReadonlyArray<Bundle> | undefined;
	isLoading: boolean;
	search: string;
	teamName: (id: string | null) => string;
	onOpen: (bundle: Bundle) => void;
	emptyAction?: ReactNode;
}) {
	const columns = useMemo(
		() =>
			helper.columns([
				helper.accessor("title", {
					header: "Bundle",
					sortFn: "alphanumeric",
					cell: (info) => (
						<div className="flex min-w-0 flex-col leading-tight">
							<span className="truncate text-ink">{info.getValue()}</span>
							<span className="truncate text-2xs text-ink-3">
								{info.row.original.id}
							</span>
						</div>
					),
				}),
				helper.accessor("group", {
					header: "Type",
					sortFn: "alphanumeric",
					cell: (info) => (
						<Chip active={info.getValue() === "account"}>
							{info.getValue() === "account" ? "Account" : "Portfolio"}
						</Chip>
					),
				}),
				helper.accessor("ownerName", {
					header: "Owner",
					sortFn: "alphanumeric",
					cell: (info) => <span className="text-ink-2">{info.getValue()}</span>,
				}),
				helper.accessor("conceptCount", {
					header: "Concepts",
					sortFn: "basic",
					enableGlobalFilter: false,
					cell: (info) => (
						<span className="text-ink-2 tabular-nums">
							{formatNumber(info.getValue())}
						</span>
					),
				}),
				helper.accessor("lastSyncedAt", {
					header: "Last sync",
					sortFn: "datetime",
					sortUndefined: "last",
					enableGlobalFilter: false,
					cell: (info) => (
						<span className="text-ink-2 tabular-nums">
							{formatRelative(info.getValue())}
						</span>
					),
				}),
				helper.accessor("status", {
					header: "Status",
					sortFn: "alphanumeric",
					cell: (info) => <BundleStatusBadge value={info.getValue()} />,
				}),
			]),
		[],
	);
	const rows = useMemo(
		() =>
			bundles?.map((bundle) => ({ ...bundle, ownerName: teamName(bundle.ownerTeam) })) ??
			emptyRows,
		[bundles, teamName],
	);

	const table = useTable({
		features: consoleTableFeatures,
		columns,
		data: rows,
		getRowId: (bundle) => bundle.id,
		state: { globalFilter: search },
		globalFilterFn: "includesString",
		getColumnCanGlobalFilter: (column) =>
			["title", "group", "ownerName", "status"].includes(column.id),
		initialState: { sorting: [{ id: "title", desc: false }] },
	});

	return (
		<DataTable
			table={table}
			label="Knowledge bundles"
			isLoading={isLoading}
			alignRight={["conceptCount", "lastSyncedAt"]}
			onRowClick={onOpen}
			empty={
				<EmptyState
					icon={BookOpenIcon}
					title={
						search === "" ? "No bundles registered" : "No bundles match your filters"
					}
					hint={
						search === ""
							? "Register an OKF bundle so agents can search it through MCP."
							: "Try a bundle id, title, owner team or status."
					}
					action={emptyAction}
				/>
			}
		/>
	);
}
