import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ActivityIcon, PlusIcon, RefreshCwIcon, ShieldIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { FilterTabs, SearchField, TableToolbar } from "@/components/data-table/toolbar";
import { PageHeader } from "@/components/layout/page-header";
import { Panel, PanelHeader } from "@/components/panel";
import { ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { AccessLogList } from "@/features/access/access-log-list";
import { AccessRuleFormDialog } from "@/features/access/access-rule-form-dialog";
import { AccessRulesList } from "@/features/access/access-rules-list";
import type { AccessRule } from "@/features/access/model";
import { accessLogQuery, accessRulesQuery, useDeleteAccessRule } from "@/features/access/queries";
import { useTeamName } from "@/features/teams/queries";
import { usersQuery } from "@/features/users/queries";

export const Route = createFileRoute("/access")({
	staticData: { crumb: "Access policy" },
	loader: ({ context }) => {
		void context.queryClient.prefetchQuery(accessRulesQuery());
		void context.queryClient.prefetchQuery(accessLogQuery());
	},
	component: AccessPage,
});

type DecisionFilter = "all" | "allowed" | "denied";

function AccessPage() {
	const rules = useQuery(accessRulesQuery());
	const log = useQuery(accessLogQuery());
	const users = useQuery(usersQuery());
	const teamName = useTeamName();
	const deleteRule = useDeleteAccessRule();

	const [ruleDialogOpen, setRuleDialogOpen] = useState(false);
	const [editingRule, setEditingRule] = useState<AccessRule | undefined>(undefined);
	const [ruleSearch, setRuleSearch] = useState("");
	const [decisionFilter, setDecisionFilter] = useState<DecisionFilter>("all");
	const [deletingId, setDeletingId] = useState<number | null>(null);

	const openAddRule = () => {
		setEditingRule(undefined);
		setRuleDialogOpen(true);
	};

	const openEditRule = (rule: AccessRule) => {
		setEditingRule(rule);
		setRuleDialogOpen(true);
	};

	const userName = (id: string) => users.data?.find((u) => u.id === id)?.name ?? id;

	const filteredRules = useMemo(() => {
		const q = ruleSearch.trim().toLowerCase();
		const list = rules.data ?? [];
		if (q.length === 0) return list;
		return list.filter(
			(rule) =>
				rule.bundlePattern.toLowerCase().includes(q) ||
				rule.reason.toLowerCase().includes(q) ||
				rule.subjectKind.toLowerCase().includes(q) ||
				(rule.subjectId ?? "").toLowerCase().includes(q),
		);
	}, [rules.data, ruleSearch]);

	const filteredLog = useMemo(() => {
		const entries = log.data ?? [];
		if (decisionFilter === "all") return entries;
		return entries.filter((entry) => entry.decision === decisionFilter);
	}, [log.data, decisionFilter]);

	const handleDelete = (rule: AccessRule) => {
		setDeletingId(rule.id);
		deleteRule.mutate(rule.id, {
			onSuccess: () => toast.success(`Removed rule #${rule.id}`),
			onError: (error) =>
				toast.error("Could not delete rule", { description: error.message }),
			onSettled: () => setDeletingId(null),
		});
	};

	return (
		<>
			<PageHeader
				title="Access policy"
				description="Bundle and sensitivity rules enforced on every agent call, plus the access decision log."
				actions={
					<Button variant="primary" onClick={openAddRule}>
						<PlusIcon />
						Add rule
					</Button>
				}
			/>

			<div className="flex flex-col gap-4">
				<Panel>
					<PanelHeader icon={ShieldIcon} title="Access rules">
						<span className="text-2xs text-ink-3 tabular-nums">
							{filteredRules.length}
						</span>
					</PanelHeader>
					<TableToolbar>
						<SearchField
							label="Search access rules"
							placeholder="Filter by bundle, subject, or reason"
							value={ruleSearch}
							onChange={setRuleSearch}
						/>
					</TableToolbar>
					{rules.isError ? (
						<ErrorState
							title="Could not load access rules"
							error={rules.error}
							onRetry={() => void rules.refetch()}
							className="py-8"
						/>
					) : (
						<AccessRulesList
							rules={filteredRules}
							isLoading={rules.isPending}
							teamName={(id) => teamName(id)}
							emptyHint="No access rules match. Add an allow rule to grant bundle access."
							onEdit={openEditRule}
							onDelete={handleDelete}
							deletingId={deletingId}
						/>
					)}
				</Panel>

				<Panel>
					<PanelHeader
						icon={ActivityIcon}
						title="Access log"
						actions={
							<Button
								size="sm"
								variant="ghost"
								disabled={log.isFetching}
								onClick={() => void log.refetch()}
							>
								<RefreshCwIcon
									className={
										log.isFetching ? "motion-safe:animate-spin" : undefined
									}
								/>
								Refresh
							</Button>
						}
					>
						<span className="text-2xs text-ink-3 tabular-nums">
							{filteredLog.length}
						</span>
					</PanelHeader>
					<TableToolbar>
						<FilterTabs
							label="Filter by decision"
							value={decisionFilter}
							onChange={setDecisionFilter}
							options={[
								{ value: "all", label: "All", count: log.data?.length ?? 0 },
								{
									value: "allowed",
									label: "Allowed",
									count:
										log.data?.filter((e) => e.decision === "allowed").length ??
										0,
								},
								{
									value: "denied",
									label: "Denied",
									count:
										log.data?.filter((e) => e.decision === "denied").length ??
										0,
								},
							]}
						/>
					</TableToolbar>
					{log.isError ? (
						<ErrorState
							title="Could not load access log"
							error={log.error}
							onRetry={() => void log.refetch()}
							className="py-8"
						/>
					) : (
						<AccessLogList
							entries={filteredLog}
							isLoading={log.isPending}
							userName={userName}
							emptyHint="Agent tool calls and bundle requests will appear here."
						/>
					)}
				</Panel>
			</div>

			<AccessRuleFormDialog
				open={ruleDialogOpen}
				onOpenChange={setRuleDialogOpen}
				rule={editingRule}
			/>
		</>
	);
}
