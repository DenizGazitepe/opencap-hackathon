import { CircleAlertIcon } from "lucide-react";
import type * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/shared/utils";

/** Empty state inside a panel body: icon, title, hint, optional action. No illustration. */
export function EmptyState({
	icon: Icon,
	title,
	hint,
	action,
	className,
}: {
	icon: React.ComponentType<{ className?: string }>;
	title: string;
	hint?: string;
	action?: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("flex flex-col items-center gap-1.5 px-6 py-12 text-center", className)}>
			<Icon className="size-[15px] text-ink-3" />
			<p className="mt-1 text-base font-medium text-ink">{title}</p>
			{hint === undefined ? null : <p className="max-w-80 text-callout text-ink-3">{hint}</p>}
			{action === undefined ? null : <div className="mt-2.5">{action}</div>}
		</div>
	);
}

export function ErrorState({
	title = "Could not load data",
	error,
	onRetry,
	className,
}: {
	title?: string;
	error: unknown;
	onRetry?: () => void;
	className?: string;
}) {
	return (
		<div
			role="alert"
			className={cn("flex flex-col items-center gap-1.5 px-6 py-12 text-center", className)}
		>
			<CircleAlertIcon className="size-[15px] text-danger" />
			<p className="mt-1 text-base font-medium text-danger">{title}</p>
			<p className="max-w-80 text-callout text-ink-3">
				{error instanceof Error ? error.message : "Unknown error"}
			</p>
			{onRetry === undefined ? null : (
				<Button size="sm" className="mt-2.5" onClick={onRetry}>
					Try again
				</Button>
			)}
		</div>
	);
}
