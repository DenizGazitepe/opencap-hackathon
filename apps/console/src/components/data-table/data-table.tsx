import type { ReactTable, RowData } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import type * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { cn } from "@/shared/utils";
import type { ConsoleTableFeatures } from "./features";

type DataTableProps<TData extends RowData> = {
	table: ReactTable<ConsoleTableFeatures, TData>;
	label: string;
	isLoading: boolean;
	/** Column ids rendered right-aligned (numbers, dates). */
	alignRight?: ReadonlyArray<string>;
	/** Rendered instead of the body when there are no rows. */
	empty: React.ReactNode;
	onRowClick?: (row: TData) => void;
	/** A row id to highlight briefly, e.g. after it was created or updated. */
	highlightedRowId?: string | null;
	skeletonRows?: number;
};

/**
 * Renders a Table v9 instance with the console's table styling: sortable
 * headers, clickable rows, loading skeleton rows and an empty state.
 */
export function DataTable<TData extends RowData>({
	table,
	label,
	isLoading,
	alignRight = [],
	empty,
	onRowClick,
	highlightedRowId = null,
	skeletonRows = 6,
}: DataTableProps<TData>) {
	const rows = table.getRowModel().rows;
	const leafCount = table.getAllLeafColumns().length;
	const right = (id: string) => alignRight.includes(id);

	return (
		<Table aria-label={label} aria-busy={isLoading}>
			<TableHeader>
				{table.getHeaderGroups().map((group) => (
					<TableRow key={group.id} className="hover:bg-transparent">
						{group.headers.map((header) => {
							const sorted = header.column.getIsSorted();
							const canSort = header.column.getCanSort();
							return (
								<TableHead
									key={header.id}
									className={cn(right(header.column.id) && "text-right")}
									aria-sort={
										sorted === "asc"
											? "ascending"
											: sorted === "desc"
												? "descending"
												: undefined
									}
								>
									{header.isPlaceholder ? null : canSort ? (
										<button
											type="button"
											onClick={header.column.getToggleSortingHandler()}
											className={cn(
												"group/sort -mx-1 inline-flex items-center gap-1 rounded-xs px-1 outline-none hover:text-ink-2 focus-visible:shadow-focus",
												right(header.column.id) && "flex-row-reverse",
												sorted !== false && "text-ink-2",
											)}
										>
											<table.FlexRender header={header} />
											{sorted === "desc" ? (
												<ArrowDownIcon className="size-icon-xs" />
											) : (
												<ArrowUpIcon
													className={cn(
														"size-icon-xs transition-opacity duration-fast",
														sorted === "asc"
															? "opacity-100"
															: "opacity-0 group-hover/sort:opacity-60",
													)}
												/>
											)}
										</button>
									) : (
										<table.FlexRender header={header} />
									)}
								</TableHead>
							);
						})}
					</TableRow>
				))}
			</TableHeader>
			<TableBody>
				{isLoading ? (
					Array.from({ length: skeletonRows }, (_, index) => (
						<TableRow key={index} className="hover:bg-transparent">
							{table.getAllLeafColumns().map((column) => (
								<TableCell key={column.id}>
									<Skeleton
										className={cn(
											"h-3",
											right(column.id) ? "ml-auto w-12" : "w-3/5",
										)}
									/>
								</TableCell>
							))}
						</TableRow>
					))
				) : rows.length === 0 ? (
					<TableRow className="hover:bg-transparent">
						<TableCell colSpan={leafCount} className="h-auto p-0!">
							{empty}
						</TableCell>
					</TableRow>
				) : (
					rows.map((row) => (
						<TableRow
							key={row.id}
							data-state={row.id === highlightedRowId ? "selected" : undefined}
							onClick={
								onRowClick === undefined
									? undefined
									: () => onRowClick(row.original)
							}
							className={cn(onRowClick !== undefined && "cursor-pointer")}
						>
							{row.getAllCells().map((cell) => (
								<TableCell
									key={cell.id}
									className={cn(right(cell.column.id) && "text-right")}
								>
									<table.FlexRender cell={cell} />
								</TableCell>
							))}
						</TableRow>
					))
				)}
			</TableBody>
		</Table>
	);
}
