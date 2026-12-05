import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import {
	BookOpenIcon,
	CircleAlertIcon,
	GitBranchIcon,
	PencilIcon,
	PlugIcon,
	PlusIcon,
	RefreshCwIcon,
	ShieldIcon,
	Trash2Icon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { KeyValue, KeyValueList, Panel, PanelHeader } from "@/components/panel";
import { ErrorState } from "@/components/states";
import { Badge, Chip } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { AccessRuleFormDialog } from "@/features/access/access-rule-form-dialog";
import { AccessRulesList } from "@/features/access/access-rules-list";
import { type AccessRule, patternCovers } from "@/features/access/model";
import { accessRulesQuery, useDeleteAccessRule } from "@/features/access/queries";
import { BundleFilesPanel } from "@/features/bundles/bundle-files-panel";
import { BundleFormSheet } from "@/features/bundles/bundle-form-sheet";
import { BundleStatusBadge } from "@/features/bundles/bundle-status";
import {
	bundleQuery,
	useDeleteBundle,
	useSetBundleEnabled,
	useSyncBundle,
} from "@/features/bundles/queries";
import { useTeamName } from "@/features/teams/queries";
import { api, isNotFound } from "@/shared/api";
import {
	formatBytes,
	formatDate,
	formatDateTime,
	formatNumber,
	formatRelative,
} from "@/shared/format";
import { fadeRise, transition } from "@/shared/motion";

export const Route = createFileRoute("/bundles/$bundleId")({
	loader: async ({ context, params }) => {
		try {
			const bundle = await context.queryClient.ensureQueryData(bundleQuery(params.bundleId));
			return { crumb: bundle.title };
		} catch (error) {
			if (isNotFound(error)) throw notFound();
			throw error;
		}
	},
	pendingComponent: DetailSkeleton,
	component: BundlePage,
});

function BundlePage() {
	const { bundleId } = Route.useParams();
	const navigate = useNavigate();
	const { data: bundle } = useSuspenseQuery(bundleQuery(bundleId));
	const rules = useQuery(accessRulesQuery());
	const teamName = useTeamName();
	const sync = useSyncBundle();
	const setEnabled = useSetBundleEnabled();
	const deleteBundle = useDeleteBundle();
	const deleteRule = useDeleteAccessRule();
	const [editOpen, setEditOpen] = useState(false);
	const [deleteOpen, setDeleteOpen] = useState(false);
	const [ruleDialogOpen, setRuleDialogOpen] = useState(false);
	const [editingRule, setEditingRule] = useState<AccessRule | undefined>(undefined);
	const [deletingRuleId, setDeletingRuleId] = useState<number | null>(null);

	const bundleRules = useMemo(
		() => (rules.data ?? []).filter((rule) => patternCovers(rule.bundlePattern, bundle.id)),
		[rules.data, bundle.id],
	);
	const syncing = bundle.status === "syncing" || sync.isPending;

	const handleDeleteBundle = () => {
		deleteBundle.mutate(bundle.id, {
			onSuccess: () => {
				toast.success(`Deleted ${bundle.title}`);
				setDeleteOpen(false);
				void navigate({ to: "/bundles", replace: true });
			},
			onError: (error) =>
				toast.error("Could not delete bundle", { description: error.message }),
		});
	};

	const handleDeleteRule = (rule: AccessRule) => {
		setDeletingRuleId(rule.id);
		deleteRule.mutate(rule.id, {
			onSuccess: () => toast.success(`Removed rule #${rule.id}`),
			onError: (error) =>
				toast.error("Could not delete rule", { description: error.message }),
			onSettled: () => setDeletingRuleId(null),
		});
	};

	const startSync = () =>
		sync.mutate(bundle.id, {
			onSuccess: () =>
				toast.info(`Syncing ${bundle.title}`, {
					description: "Re-reading the source and rebuilding the index.",
				}),
			onError: (error) =>
				toast.error("Could not start the sync", { description: error.message }),
		});

	const toggleExposure = (enabled: boolean) =>
		setEnabled.mutate(
			{ id: bundle.id, enabled },
			{
				onSuccess: () =>
					toast.success(
						enabled
							? `${bundle.title} is available to agents`
							: `${bundle.title} is hidden from agents`,
					),
				onError: (error) =>
					toast.error("Could not change MCP exposure", { description: error.message }),
			},
		);

	return (
		<>
			<PageHeader
				title={bundle.title}
				meta={<BundleStatusBadge value={bundle.status} />}
				description={bundle.description}
				actions={
					<>
						{api.mode === "mock" ? (
							<Button
								onClick={startSync}
								disabled={syncing || bundle.status === "disabled"}
							>
								<RefreshCwIcon
									className={syncing ? "motion-safe:animate-spin" : undefined}
								/>
								{syncing ? "Syncing" : "Sync now"}
							</Button>
						) : null}
						<Button
							variant="ghost"
							onClick={() => setDeleteOpen(true)}
							disabled={deleteBundle.isPending}
						>
							<Trash2Icon />
							Delete bundle
						</Button>
						<Button variant="primary" onClick={() => setEditOpen(true)}>
							<PencilIcon />
							Edit
						</Button>
					</>
				}
			/>

			<AnimatePresence initial={false}>
				{bundle.lastError === null ? null : (
					<motion.div {...fadeRise} transition={transition.reveal} className="mb-4">
						<div
							role="alert"
							className="flex items-start gap-2 rounded-callout bg-danger-bg px-2.5 py-2 text-callout text-ink-2"
						>
							<CircleAlertIcon className="mt-px size-icon-sm shrink-0 text-danger" />
							<span>
								<b className="mr-1 font-medium text-ink">Last sync failed.</b>
								{bundle.lastError}
							</span>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			<div className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
				<div className="flex flex-col gap-4">
					<Panel>
						<PanelHeader icon={BookOpenIcon} title="Overview" />
						<KeyValueList>
							<KeyValue label="Bundle id">{bundle.id}</KeyValue>
							<KeyValue label="Type">
								<Chip active={bundle.group === "account"}>
									{bundle.group === "account" ? "Account" : "Portfolio"}
								</Chip>
							</KeyValue>
							<KeyValue label="Owner team">{teamName(bundle.ownerTeam)}</KeyValue>
							<KeyValue label="Knowledge domains">
								{bundle.domains.length === 0 ? (
									<span className="text-ink-3">None</span>
								) : (
									<span className="flex flex-wrap gap-1.5">
										{bundle.domains.map((domain) => (
											<Badge key={domain}>{domain}</Badge>
										))}
									</span>
								)}
							</KeyValue>
							<KeyValue label="Tags">
								{bundle.tags.length === 0 ? (
									<span className="text-ink-3">None</span>
								) : (
									<span className="text-ink-2">
										{bundle.tags.map((tag) => `#${tag}`).join("  ")}
									</span>
								)}
							</KeyValue>
							<KeyValue label="Concepts">
								<span className="tabular-nums">
									{formatNumber(bundle.conceptCount)}
								</span>
								<span className="ml-2 text-ink-3 tabular-nums">
									{formatBytes(bundle.sizeBytes)}
								</span>
							</KeyValue>
							<KeyValue label="OKF version">{bundle.okfVersion ?? "—"}</KeyValue>
							<KeyValue label="Registered">
								{formatDate(bundle.registeredAt)}
							</KeyValue>
						</KeyValueList>
					</Panel>
					<Panel>
						<PanelHeader
							icon={ShieldIcon}
							title="Access rules"
							actions={
								<Button
									size="sm"
									variant="ghost"
									onClick={() => {
										setEditingRule(undefined);
										setRuleDialogOpen(true);
									}}
								>
									<PlusIcon />
									Add rule
								</Button>
							}
						>
							<span className="text-2xs text-ink-3 tabular-nums">
								{bundleRules.length}
							</span>
						</PanelHeader>
						{rules.isError ? (
							<ErrorState
								title="Could not load access rules"
								error={rules.error}
								onRetry={() => void rules.refetch()}
								className="py-8"
							/>
						) : (
							<AccessRulesList
								rules={bundleRules}
								isLoading={rules.isPending}
								teamName={(id) => teamName(id)}
								emptyHint="Nobody can read this bundle until a rule allows it."
								onEdit={(rule) => {
									setEditingRule(rule);
									setRuleDialogOpen(true);
								}}
								onDelete={handleDeleteRule}
								deletingId={deletingRuleId}
							/>
						)}
					</Panel>
				</div>

				<div className="flex flex-col gap-4">
					<Panel>
						<PanelHeader icon={PlugIcon} title="MCP" />
						{api.mode === "mock" ? (
							<label
								htmlFor="mcp-exposure"
								className="flex items-center justify-between gap-3 border-b border-rule px-(--pad-x) py-2.5"
							>
								<span className="flex flex-col">
									<span className="text-base text-ink">Expose to agents</span>
									<span className="text-2xs text-ink-3">
										Selectable in agent sessions
									</span>
								</span>
								<Switch
									id="mcp-exposure"
									checked={bundle.mcp.enabled}
									disabled={setEnabled.isPending}
									onCheckedChange={toggleExposure}
								/>
							</label>
						) : null}
						<KeyValueList>
							<KeyValue label="Endpoint">
								<span className="text-ink-2">/mcp</span>
								<span className="ml-2 text-2xs text-ink-3">Platform Worker</span>
							</KeyValue>
							<KeyValue label="Tools">
								<span className="flex flex-wrap gap-1.5">
									{bundle.mcp.tools.map((tool) => (
										<Chip key={tool} active={bundle.mcp.enabled}>
											{tool}
										</Chip>
									))}
								</span>
							</KeyValue>
							<KeyValue label="Citation prefix">
								<span className="text-ink-2">{bundle.id}/…</span>
							</KeyValue>
						</KeyValueList>
					</Panel>
					<Panel>
						<PanelHeader icon={GitBranchIcon} title="Source" />
						<KeyValueList>
							<KeyValue label="Repository">
								<span className="break-all text-ink-2">
									{bundle.source.repository}
								</span>
							</KeyValue>
							<KeyValue label="Folder">{bundle.source.path}</KeyValue>
							<KeyValue label="Ref">{bundle.source.ref}</KeyValue>
							<KeyValue label="Source updated">
								{formatDateTime(bundle.sourceUpdatedAt)}
							</KeyValue>
							<KeyValue label="Last sync">
								<span title={formatDateTime(bundle.lastSyncedAt)}>
									{formatRelative(bundle.lastSyncedAt)}
								</span>
							</KeyValue>
						</KeyValueList>
					</Panel>
				</div>
			</div>
			<BundleFilesPanel bundleId={bundle.id} />
			<BundleFormSheet open={editOpen} onOpenChange={setEditOpen} bundle={bundle} />
			<AccessRuleFormDialog
				open={ruleDialogOpen}
				onOpenChange={setRuleDialogOpen}
				rule={editingRule}
				defaults={{ bundlePattern: bundle.id }}
			/>
			<Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Delete {bundle.title}?</DialogTitle>
						<DialogDescription>
							This removes {bundle.id} and its indexed concepts from the platform.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button type="button" variant="ghost" onClick={() => setDeleteOpen(false)}>
							Cancel
						</Button>
						<Button
							type="button"
							variant="primary"
							disabled={deleteBundle.isPending}
							onClick={handleDeleteBundle}
						>
							{deleteBundle.isPending ? "Deleting…" : "Delete bundle"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
