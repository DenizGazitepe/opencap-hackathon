import { PencilIcon, ShieldIcon, Trash2Icon } from "lucide-react";
import { EmptyState } from "@/components/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/shared/utils";
import { type AccessRule, describeSubject } from "./model";

/** Policy rows as data: effect · subject · bundles · sensitivity, with the reason below. */
export function AccessRulesList({
	rules,
	isLoading,
	teamName,
	emptyHint,
	onEdit,
	onDelete,
	deletingId,
}: {
	rules: ReadonlyArray<AccessRule>;
	isLoading: boolean;
	teamName: (id: string) => string;
	emptyHint: string;
	onEdit?: (rule: AccessRule) => void;
	onDelete?: (rule: AccessRule) => void;
	deletingId?: number | null;
}) {
	if (isLoading) {
		return (
			<div className="flex flex-col gap-3 px-(--pad-x) py-3.5">
				<Skeleton className="h-3 w-2/3" />
				<Skeleton className="h-3 w-1/2" />
			</div>
		);
	}
	if (rules.length === 0) {
		return (
			<EmptyState
				icon={ShieldIcon}
				title="No matching rules"
				hint={emptyHint}
				className="py-8"
			/>
		);
	}
	return (
		<ul>
			{rules.map((rule) => (
				<li
					key={rule.id}
					className="flex flex-col gap-1 border-b border-dashed border-rule px-(--pad-x) py-2.5 last:border-b-0"
				>
					<div className="flex flex-wrap items-center gap-2 text-base">
						<Badge tone={rule.effect === "allow" ? "ok" : "danger"}>
							{rule.effect === "allow" ? "Allow" : "Deny"}
						</Badge>
						<span className="text-ink">
							{describeSubject(rule, { team: teamName })}
						</span>
						<span className="text-ink-4">→</span>
						<span className="text-ink-2">{rule.bundlePattern}</span>
						<span
							className={cn(
								"ml-auto text-2xs",
								rule.sensitivity === "confidential" ? "text-wait" : "text-ink-3",
							)}
						>
							{rule.sensitivity ?? "all levels"}
						</span>
						{onEdit === undefined ? null : (
							<Button
								size="icon-sm"
								variant="ghost"
								aria-label={`Edit rule ${rule.id}`}
								onClick={() => onEdit(rule)}
							>
								<PencilIcon />
							</Button>
						)}
						{onDelete === undefined ? null : (
							<Button
								size="icon-sm"
								variant="ghost"
								aria-label={`Delete rule ${rule.id}`}
								disabled={deletingId === rule.id}
								onClick={() => onDelete(rule)}
							>
								<Trash2Icon />
							</Button>
						)}
					</div>
					<p className="text-callout text-ink-3">{rule.reason}</p>
				</li>
			))}
		</ul>
	);
}
