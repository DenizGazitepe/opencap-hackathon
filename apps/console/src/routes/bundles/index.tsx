import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { FilterTabs, SearchField, TableToolbar } from "@/components/data-table/toolbar";
import { PageHeader } from "@/components/layout/page-header";
import { Panel } from "@/components/panel";
import { ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { BundleFormSheet } from "@/features/bundles/bundle-form-sheet";
import { BundlesTable } from "@/features/bundles/bundles-table";
import type { BundleGroup } from "@/features/bundles/model";
import { bundlesQuery } from "@/features/bundles/queries";
import { useTeamName } from "@/features/teams/queries";

type GroupFilter = BundleGroup | "all";
type BundlesSearch = { q?: string; group?: GroupFilter };

const isGroupFilter = (value: unknown): value is GroupFilter =>
	value === "all" || value === "account" || value === "portfolio";

/** Drops defaults so the URL only carries active filters. */
const cleanSearch = (search: Record<string, unknown>): BundlesSearch => ({
	...(typeof search["q"] === "string" && search["q"] !== "" ? { q: search["q"] } : {}),
	...(isGroupFilter(search["group"]) && search["group"] !== "all"
		? { group: search["group"] }
		: {}),
});

export const Route = createFileRoute("/bundles/")({
	validateSearch: cleanSearch,
	loader: ({ context }) => {
		void context.queryClient.prefetchQuery(bundlesQuery());
	},
	component: BundlesPage,
});

function BundlesPage() {
	const { q = "", group = "all" } = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });
	const bundles = useQuery(bundlesQuery());
	const teamName = useTeamName();
	const [registerOpen, setRegisterOpen] = useState(false);

	const setSearch = (next: BundlesSearch) =>
		navigate({ search: (previous) => cleanSearch({ ...previous, ...next }), replace: true });

	const count = (value: BundleGroup) =>
		bundles.data?.filter((bundle) => bundle.group === value).length ?? 0;
	const visible = useMemo(
		() =>
			group === "all"
				? bundles.data
				: bundles.data?.filter((bundle) => bundle.group === group),
		[bundles.data, group],
	);

	return (
		<>
			<PageHeader
				title="Knowledge bundles"
				description="Second brains registered on the platform. Agents discover and read them through the MCP server, within each user's access rules."
				actions={
					<Button variant="primary" onClick={() => setRegisterOpen(true)}>
						<PlusIcon />
						Register bundle
					</Button>
				}
			/>
			<Panel>
				<TableToolbar>
					<FilterTabs
						label="Filter by type"
						value={group}
						onChange={(value) => setSearch({ group: value })}
						options={[
							{ value: "all", label: "All", count: bundles.data?.length ?? 0 },
							{ value: "account", label: "Accounts", count: count("account") },
							{ value: "portfolio", label: "Portfolios", count: count("portfolio") },
						]}
					/>
					<SearchField
						label="Search bundles"
						placeholder="Search id, title, owner, status"
						value={q}
						onChange={(value) => setSearch({ q: value })}
					/>
				</TableToolbar>
				{bundles.isError ? (
					<ErrorState error={bundles.error} onRetry={() => void bundles.refetch()} />
				) : (
					<BundlesTable
						bundles={visible}
						isLoading={bundles.isPending}
						search={q}
						teamName={teamName}
						onOpen={(bundle) =>
							navigate({ to: "/bundles/$bundleId", params: { bundleId: bundle.id } })
						}
					/>
				)}
			</Panel>
			<BundleFormSheet
				open={registerOpen}
				onOpenChange={setRegisterOpen}
				onSaved={(bundle) =>
					navigate({ to: "/bundles/$bundleId", params: { bundleId: bundle.id } })
				}
			/>
		</>
	);
}
