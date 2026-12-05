import { ActivityIcon } from "lucide-react";
import { EmptyState } from "@/components/states";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime, formatRelative } from "@/shared/format";
import type { AccessLogEntry } from "./model";

/** Audit trail of agent access decisions recorded by the platform. */
export function AccessLogList({
	entries,
	isLoading,
	userName,
	emptyHint,
}: {
	entries: ReadonlyArray<AccessLogEntry>;
	isLoading: boolean;
	userName?: (id: string) => string;
	emptyHint: string;
}) {
	if (isLoading) {
		return (
			<div className="flex flex-col gap-3 px-(--pad-x) py-3.5">
				<Skeleton className="h-3 w-3/4" />
				<Skeleton className="h-3 w-2/3" />
				<Skeleton className="h-3 w-1/2" />
			</div>
		);
	}
	if (entries.length === 0) {
		return (
			<EmptyState
				icon={ActivityIcon}
				title="No access decisions logged"
				hint={emptyHint}
				className="py-8"
			/>
		);
	}
	return (
		<ul>
			{entries.map((entry) => {
				const target = entry.conceptId ?? entry.bundleId;
				return (
					<li
						key={entry.id}
						className="flex flex-col gap-1 border-b border-dashed border-rule px-(--pad-x) py-2.5 last:border-b-0"
					>
						<div className="flex flex-wrap items-center gap-2 text-base">
							<Badge tone={entry.decision === "allowed" ? "ok" : "danger"}>
								{entry.decision === "allowed" ? "Allowed" : "Denied"}
							</Badge>
							<Badge tone="neutral">{entry.action}</Badge>
							{userName === undefined ? null : (
								<span className="text-ink">{userName(entry.userId)}</span>
							)}
							{target === null ? null : (
								<span className="truncate text-ink-2">{target}</span>
							)}
							<span
								title={formatDateTime(entry.createdAt)}
								className="ml-auto text-2xs text-ink-3 tabular-nums"
							>
								{formatRelative(entry.createdAt)}
							</span>
						</div>
						<p className="text-callout text-ink-3">
							{entry.reason}
							{entry.ruleId === null ? null : ` · rule #${entry.ruleId}`}
						</p>
					</li>
				);
			})}
		</ul>
	);
}
