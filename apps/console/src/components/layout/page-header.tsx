import type * as React from "react";
import { cn } from "@/shared/utils";

/** The single 17px title on a page, with optional meta, description and actions. */
export function PageHeader({
	title,
	meta,
	description,
	actions,
	className,
}: {
	title: React.ReactNode;
	meta?: React.ReactNode;
	description?: React.ReactNode;
	actions?: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("mb-5 flex items-start justify-between gap-4", className)}>
			<div className="flex min-w-0 flex-col gap-1">
				<div className="flex min-w-0 items-center gap-2.5">
					<h1 className="truncate text-lg font-medium text-ink">{title}</h1>
					{meta}
				</div>
				{description === undefined ? null : (
					<p className="max-w-(--w-prose) text-base text-ink-3">{description}</p>
				)}
			</div>
			{actions === undefined ? null : (
				<div className="flex shrink-0 items-center gap-2">{actions}</div>
			)}
		</div>
	);
}
