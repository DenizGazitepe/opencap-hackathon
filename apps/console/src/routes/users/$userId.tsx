import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpenIcon, PencilIcon, ShieldIcon, UserIcon, UserXIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { KeyValue, KeyValueList, Panel, PanelHeader } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { UserAvatar } from "@/components/ui/avatar";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AccessRulesList } from "@/features/access/access-rules-list";
import { type AccessRule, allowedLevels, sensitivityLevels } from "@/features/access/model";
import { accessRulesQuery } from "@/features/access/queries";
import { bundlesQuery } from "@/features/bundles/queries";
import { useTeamName } from "@/features/teams/queries";
import { roleLabel, type User } from "@/features/users/model";
import { userQuery, useUpdateUser } from "@/features/users/queries";
import { UserFormDialog } from "@/features/users/user-form-dialog";
import { UserStatusBadge } from "@/features/users/user-status-badge";
import { isNotFound } from "@/shared/api";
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
	const { data: user } = useSuspenseQuery(userQuery(userId));
	const rules = useQuery(accessRulesQuery());
	const bundles = useQuery(bundlesQuery());
	const teamName = useTeamName();
	const update = useUpdateUser();
	const [editOpen, setEditOpen] = useState(false);

	const matching = useMemo(() => rulesFor(user, rules.data ?? []), [user, rules.data]);
	const allowed = useMemo(
		() =>
			(bundles.data ?? []).flatMap((bundle) => {
				const levels = allowedLevels(matching, bundle.id);
				return levels.length === 0 ? [] : [{ bundle, levels }];
			}),
		[bundles.data, matching],
	);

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
						<Button
							variant="ghost"
							onClick={toggleSuspended}
							disabled={update.isPending}
						>
							<UserXIcon />
							{user.status === "suspended" ? "Reactivate" : "Suspend"}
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
						<PanelHeader icon={ShieldIcon} title="Matching access rules" />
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
							/>
						)}
					</Panel>
				</div>
			</div>
			<UserFormDialog open={editOpen} onOpenChange={setEditOpen} user={user} />
		</>
	);
}
