import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowRightIcon,
	BookOpenIcon,
	CircleCheckIcon,
	MailIcon,
	TriangleAlertIcon,
} from "lucide-react";
import type * as React from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Panel, PanelHeader } from "@/components/panel";
import { EmptyState, ErrorState } from "@/components/states";
import { UserAvatar } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { BundleStatusBadge } from "@/features/bundles/bundle-status";
import { bundlesQuery } from "@/features/bundles/queries";
import { useTeamName } from "@/features/teams/queries";
import { roleLabel } from "@/features/users/model";
import { usersQuery } from "@/features/users/queries";
import { formatRelative } from "@/shared/format";

export const Route = createFileRoute("/")({
	staticData: { crumb: "Overview" },
	loader: ({ context }) => {
		void context.queryClient.prefetchQuery(bundlesQuery());
		void context.queryClient.prefetchQuery(usersQuery());
	},
	component: OverviewPage,
});

/**
 * Not a metrics dashboard: two work queues an admin acts on (bundles that
 * agents cannot use right now, people who have not joined yet) and the
 * recently changed bundles.
 */
function OverviewPage() {
	const bundles = useQuery(bundlesQuery());
	const users = useQuery(usersQuery());
	const teamName = useTeamName();

	const attention = (bundles.data ?? []).filter((bundle) =>
		["error", "stale", "syncing"].includes(bundle.status),
	);
	const invited = (users.data ?? []).filter((user) => user.status === "invited");
	const recent = (bundles.data ?? [])
		.toSorted((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
		.slice(0, 5);

	return (
		<>
			<PageHeader
				title="Overview"
				description="What needs attention before agents can rely on the knowledge platform."
			/>
			<div className="grid gap-4 lg:grid-cols-2">
				<Panel>
					<PanelHeader
						icon={TriangleAlertIcon}
						title="Bundles needing attention"
						actions={<ViewAll to="/bundles" />}
					>
						<Count value={attention.length} pending={bundles.isPending} />
					</PanelHeader>
					<QueueBody
						pending={bundles.isPending}
						error={bundles.error}
						onRetry={() => void bundles.refetch()}
						empty={
							<EmptyState
								icon={CircleCheckIcon}
								title="All bundles are connected"
								className="py-8"
							/>
						}
					>
						{attention.length === 0
							? null
							: attention.map((bundle) => (
									<QueueRow
										key={bundle.id}
										to="/bundles/$bundleId"
										params={{ bundleId: bundle.id }}
										primary={bundle.title}
										secondary={
											bundle.lastError ??
											`Last sync ${formatRelative(bundle.lastSyncedAt)}`
										}
										trailing={<BundleStatusBadge value={bundle.status} />}
									/>
								))}
					</QueueBody>
				</Panel>

				<Panel>
					<PanelHeader
						icon={MailIcon}
						title="Pending invitations"
						actions={<ViewAll to="/users" />}
					>
						<Count value={invited.length} pending={users.isPending} />
					</PanelHeader>
					<QueueBody
						pending={users.isPending}
						error={users.error}
						onRetry={() => void users.refetch()}
						empty={
							<EmptyState
								icon={CircleCheckIcon}
								title="Everyone has joined"
								className="py-8"
							/>
						}
					>
						{invited.length === 0
							? null
							: invited.map((user) => (
									<QueueRow
										key={user.id}
										to="/users/$userId"
										params={{ userId: user.id }}
										leading={<UserAvatar name={user.name} />}
										primary={user.name}
										secondary={`${roleLabel(user.role)} · ${teamName(user.teamId)}`}
									/>
								))}
					</QueueBody>
				</Panel>

				<Panel className="lg:col-span-2">
					<PanelHeader
						icon={BookOpenIcon}
						title="Recently updated bundles"
						actions={<ViewAll to="/bundles" />}
					/>
					<QueueBody
						pending={bundles.isPending}
						error={bundles.error}
						onRetry={() => void bundles.refetch()}
						empty={
							<EmptyState
								icon={BookOpenIcon}
								title="No bundles registered"
								className="py-8"
							/>
						}
					>
						{recent.length === 0
							? null
							: recent.map((bundle) => (
									<QueueRow
										key={bundle.id}
										to="/bundles/$bundleId"
										params={{ bundleId: bundle.id }}
										primary={bundle.title}
										secondary={`${bundle.id} · ${teamName(bundle.ownerTeam)}`}
										trailing={
											<span className="flex items-center gap-3">
												<span className="text-2xs text-ink-3 tabular-nums">
													{formatRelative(bundle.updatedAt)}
												</span>
												<BundleStatusBadge value={bundle.status} />
											</span>
										}
									/>
								))}
					</QueueBody>
				</Panel>
			</div>
		</>
	);
}

function Count({ value, pending }: { value: number; pending: boolean }) {
	return pending ? null : <span className="text-2xs text-ink-3 tabular-nums">{value}</span>;
}

function ViewAll({ to }: { to: "/bundles" | "/users" }) {
	return (
		<Link
			to={to}
			className="inline-flex items-center gap-1 rounded-xs text-xs text-ink-3 outline-none transition-colors duration-fast hover:text-ink focus-visible:shadow-focus"
		>
			View all
			<ArrowRightIcon className="size-icon-xs" />
		</Link>
	);
}

function QueueBody({
	pending,
	error,
	onRetry,
	empty,
	children,
}: {
	pending: boolean;
	error: Error | null;
	onRetry: () => void;
	empty: React.ReactNode;
	children: React.ReactNode;
}) {
	if (pending) {
		return (
			<div className="flex flex-col">
				{[0, 1, 2].map((index) => (
					<div
						key={index}
						className="flex h-12 items-center gap-3 border-b border-rule px-(--pad-x) last:border-b-0"
					>
						<Skeleton className="h-3 w-1/3" />
						<Skeleton className="ml-auto h-3 w-16" />
					</div>
				))}
			</div>
		);
	}
	if (error !== null) return <ErrorState error={error} onRetry={onRetry} className="py-8" />;
	return children === null ? empty : <ul>{children}</ul>;
}

function QueueRow({
	to,
	params,
	leading,
	primary,
	secondary,
	trailing,
}: {
	to: "/bundles/$bundleId" | "/users/$userId";
	params: { bundleId: string } | { userId: string };
	leading?: React.ReactNode;
	primary: string;
	secondary: string;
	trailing?: React.ReactNode;
}) {
	return (
		<li className="border-b border-rule last:border-b-0">
			<Link
				to={to}
				params={params}
				className="flex min-h-12 items-center gap-3 px-(--pad-x) py-2 outline-none transition-colors duration-ui hover:bg-surface focus-visible:bg-surface"
			>
				{leading}
				<span className="flex min-w-0 flex-col leading-tight">
					<span className="truncate text-sm text-ink">{primary}</span>
					<span className="truncate text-2xs text-ink-3">{secondary}</span>
				</span>
				{trailing === undefined ? null : (
					<span className="ml-auto shrink-0">{trailing}</span>
				)}
			</Link>
		</li>
	);
}
