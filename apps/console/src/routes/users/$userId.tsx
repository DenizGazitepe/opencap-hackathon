import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
	ActivityIcon,
	BookOpenIcon,
	KeyRoundIcon,
	PencilIcon,
	PlusIcon,
	ShieldIcon,
	Trash2Icon,
	UserIcon,
	UserXIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { KeyValue, KeyValueList, Panel, PanelHeader } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { AccessLogList } from "@/features/access/access-log-list";
import { AccessRuleFormDialog } from "@/features/access/access-rule-form-dialog";
import { AccessRulesList } from "@/features/access/access-rules-list";
import { type AccessRule, allowedLevels, sensitivityLevels } from "@/features/access/model";
import { accessLogQuery, accessRulesQuery, useDeleteAccessRule } from "@/features/access/queries";
import { bundlesQuery } from "@/features/bundles/queries";
import { useTeamName } from "@/features/teams/queries";
import { AgentSessionDialog } from "@/features/users/agent-session-dialog";
import { roleLabel, type User } from "@/features/users/model";
import { useDeleteUser, userQuery, useUpdateUser } from "@/features/users/queries";
import { UserFormDialog } from "@/features/users/user-form-dialog";
import { UserStatusBadge } from "@/features/users/user-status-badge";
import { api, isNotFound } from "@/shared/api";
import { formatDate, formatRelative } from "@/shared/format";

export const Route = createFileRoute("/users/$userId")({
	loader: async ({ context, params }) => {
		try {
			const user = await context.queryClient.ensureQueryData(userQuery(params.userId));
			return { crumb: user.name };
		} catch (error) {
			if (isNotFound(error)) throw notFound();
			throw error;
		}
	},
	pendingComponent: DetailSkeleton,
	component: UserPage,
});

/** Rules whose subject matches this user: everyone, their id, their team or their role. */
const rulesFor = (user: User, rules: ReadonlyArray<AccessRule>) =>
	rules.filter(
		(rule) =>
			rule.subjectKind === "everyone" ||
			(rule.subjectKind === "user" && rule.subjectId === user.id) ||
			(rule.subjectKind === "team" && rule.subjectId === user.teamId) ||
			(rule.subjectKind === "role" && rule.subjectId === user.role),
	);

function UserPage() {
	const { userId } = Route.useParams();
	const navigate = useNavigate();
	const { data: user } = useSuspenseQuery(userQuery(userId));
	const rules = useQuery(accessRulesQuery());
	const log = useQuery(accessLogQuery({ userId }));
	const bundles = useQuery(bundlesQuery());
	const teamName = useTeamName();
	const update = useUpdateUser();
	const deleteUser = useDeleteUser();
	const deleteRule = useDeleteAccessRule();
	const [editOpen, setEditOpen] = useState(false);
	const [tokenOpen, setTokenOpen] = useState(false);
	const [deleteOpen, setDeleteOpen] = useState(false);
	const [ruleDialogOpen, setRuleDialogOpen] = useState(false);
	const [editingRule, setEditingRule] = useState<AccessRule | undefined>(undefined);
	const [deletingRuleId, setDeletingRuleId] = useState<number | null>(null);

	const matching = useMemo(() => rulesFor(user, rules.data ?? []), [user, rules.data]);
	const allowed = useMemo(
		() =>
			(bundles.data ?? []).flatMap((bundle) => {
				const levels = allowedLevels(matching, bundle.id);
				return levels.length === 0 ? [] : [{ bundle, levels }];
			}),
		[bundles.data, matching],
	);

	const handleDeleteUser = () => {
		deleteUser.mutate(user.id, {
			onSuccess: () => {
				toast.success(`Deleted ${user.name}`);
				setDeleteOpen(false);
				void navigate({ to: "/users", replace: true });
			},
			onError: (error) =>
				toast.error("Could not delete user", { description: error.message }),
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

	const toggleSuspended = () => {
		const status = user.status === "suspended" ? "active" : "suspended";
		update.mutate(
			{
				id: user.id,
				input: {
					name: user.name,
					email: user.email,
					role: user.role,
					teamId: user.teamId,
					status,
				},
			},
			{
				onSuccess: (saved) =>
					toast.success(
						status === "suspended"
							? `Suspended ${saved.name}`
							: `Reactivated ${saved.name}`,
					),
				onError: (error) =>
					toast.error("Could not update the user", { description: error.message }),
			},
		);
	};

	return (
		<>
			<PageHeader
				title={
					<span className="flex items-center gap-2.5">
						<UserAvatar name={user.name} className="size-7" />
						{user.name}
					</span>
				}
				meta={<UserStatusBadge value={user.status} />}
				description={user.email}
				actions={
					<>
						<Button variant="ghost" onClick={() => setTokenOpen(true)}>
							<KeyRoundIcon />
							Issue agent token
						</Button>
						{api.mode === "mock" ? (
							<Button
								variant="ghost"
								onClick={toggleSuspended}
								disabled={update.isPending}
							>
								<UserXIcon />
								{user.status === "suspended" ? "Reactivate" : "Suspend"}
							</Button>
						) : null}
						<Button
							variant="ghost"
							onClick={() => setDeleteOpen(true)}
							disabled={deleteUser.isPending}
						>
							<Trash2Icon />
							Delete
						</Button>
						<Button
							variant="primary"
							onClick={() => setEditOpen(true)}
							disabled={update.isPending}
						>
							<PencilIcon />
							Edit
						</Button>
					</>
				}
			/>
			<div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<Panel className="self-start">
					<PanelHeader icon={UserIcon} title="Profile" />
					<KeyValueList>
						<KeyValue label="Role">{roleLabel(user.role)}</KeyValue>
						<KeyValue label="Team">
							<span className={user.teamId === null ? "text-ink-3" : undefined}>
								{teamName(user.teamId)}
							</span>
						</KeyValue>
						<KeyValue label="Status">
							<UserStatusBadge value={user.status} />
						</KeyValue>
						<KeyValue label="Last active">{formatRelative(user.lastActiveAt)}</KeyValue>
						<KeyValue label="Member since">{formatDate(user.createdAt)}</KeyValue>
						{user.hasPassword === undefined ? null : (
							<KeyValue label="Password">
								<Badge tone={user.hasPassword ? "ok" : "neutral"}>
									{user.hasPassword ? "Set" : "Not set"}
								</Badge>
							</KeyValue>
						)}
						<KeyValue label="User id">
							<span className="text-ink-2">{user.id}</span>
						</KeyValue>
					</KeyValueList>
				</Panel>
				<div className="flex flex-col gap-4">
					<Panel>
						<PanelHeader icon={BookOpenIcon} title="Bundle access">
							<span className="text-2xs text-ink-3 tabular-nums">
								{allowed.length}
							</span>
						</PanelHeader>
						{bundles.isError || rules.isError ? (
							<ErrorState
								title="Could not load bundle access"
								error={bundles.error ?? rules.error}
								onRetry={() => {
									void bundles.refetch();
									void rules.refetch();
								}}
								className="py-8"
							/>
						) : bundles.isPending || rules.isPending ? (
							<div className="flex flex-col gap-3 px-(--pad-x) py-3.5">
								<Skeleton className="h-3 w-2/3" />
								<Skeleton className="h-3 w-1/2" />
							</div>
						) : allowed.length === 0 ? (
							<EmptyState
								icon={BookOpenIcon}
								title="No bundles available"
								hint="No allow rule matches this user's team, role or id."
								className="py-8"
							/>
						) : (
							<ul>
								{allowed.map(({ bundle, levels }) => (
									<li
										key={bundle.id}
										className="border-b border-rule last:border-b-0"
									>
										<Link
											to="/bundles/$bundleId"
											params={{ bundleId: bundle.id }}
											className="flex h-(--h-row) items-center gap-3 px-(--pad-x) text-sm outline-none transition-colors duration-ui hover:bg-surface focus-visible:bg-surface"
										>
											<span className="text-ink">{bundle.title}</span>
											<span className="text-2xs text-ink-3">{bundle.id}</span>
											<span className="ml-auto flex items-center gap-1.5">
												{sensitivityLevels.map((level) => (
													<Badge
														key={level}
														tone={
															!levels.includes(level)
																? "neutral"
																: level === "confidential"
																	? "wait"
																	: "ok"
														}
														className={
															levels.includes(level)
																? undefined
																: "line-through opacity-50"
														}
														aria-label={`${level}: ${levels.includes(level) ? "allowed" : "not allowed"}`}
													>
														{level}
													</Badge>
												))}
											</span>
										</Link>
									</li>
								))}
							</ul>
						)}
						<p className="border-t border-rule px-(--pad-x) py-2 text-2xs text-ink-3">
							Preview from the access rules: a level needs an allow rule and no deny
							rule. The platform enforces the binding decision on every tool call.
						</p>
					</Panel>
					<Panel>
						<PanelHeader
							icon={ShieldIcon}
							title="Matching access rules"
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
						/>
						{rules.isError ? (
							<ErrorState
								title="Could not load access rules"
								error={rules.error}
								onRetry={() => void rules.refetch()}
								className="py-8"
							/>
						) : (
							<AccessRulesList
								rules={matching}
								isLoading={rules.isPending}
								teamName={(id) => teamName(id)}
								emptyHint="No rule mentions this user, their team or their role."
								onEdit={(rule) => {
									setEditingRule(rule);
									setRuleDialogOpen(true);
								}}
								onDelete={handleDeleteRule}
								deletingId={deletingRuleId}
							/>
						)}
					</Panel>
					<Panel>
						<PanelHeader icon={ActivityIcon} title="Recent access log">
							<span className="text-2xs text-ink-3 tabular-nums">
								{log.data?.length ?? 0}
							</span>
						</PanelHeader>
						{log.isError ? (
							<ErrorState
								title="Could not load access log"
								error={log.error}
								onRetry={() => void log.refetch()}
								className="py-8"
							/>
						) : (
							<AccessLogList
								entries={log.data ?? []}
								isLoading={log.isPending}
								emptyHint="No agent access decisions for this user in the recent platform log window."
							/>
						)}
					</Panel>
				</div>
			</div>
			<UserFormDialog open={editOpen} onOpenChange={setEditOpen} user={user} />
			<AgentSessionDialog open={tokenOpen} onOpenChange={setTokenOpen} user={user} />
			<AccessRuleFormDialog
				open={ruleDialogOpen}
				onOpenChange={setRuleDialogOpen}
				rule={editingRule}
				defaults={{ subjectKind: "user", subjectId: user.id }}
			/>
			<Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Delete {user.name}?</DialogTitle>
						<DialogDescription>
							This removes the user and invalidates their sessions. Access rules
							referencing this user id remain until removed.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button type="button" variant="ghost" onClick={() => setDeleteOpen(false)}>
							Cancel
						</Button>
						<Button
							type="button"
							variant="primary"
							disabled={deleteUser.isPending}
							onClick={handleDeleteUser}
						>
							{deleteUser.isPending ? "Deleting…" : "Delete user"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
