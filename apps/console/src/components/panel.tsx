import type * as React from "react";
import { cn } from "@/shared/utils";

/** The Lio `.panel` on the app canvas: 18px radius, hairline border, quiet surface. */
export function Panel({ className, ...props }: React.ComponentProps<"section">) {
	return (
		<section
			data-slot="panel"
			className={cn(
				"overflow-hidden rounded-lg border border-rule bg-surface shadow-hairline",
				className,
			)}
			{...props}
		/>
	);
}

/** The Lio `.ph`: 15px icon, 12.5px/500 title, actions on the right, rule below. */
export function PanelHeader({
	icon: Icon,
	title,
	actions,
	className,
	children,
}: {
	icon?: React.ComponentType<{ className?: string }>;
	title: React.ReactNode;
	actions?: React.ReactNode;
	className?: string;
	children?: React.ReactNode;
}) {
	return (
		<header
			className={cn(
				"flex min-h-11 items-center gap-2 border-b border-rule px-(--pad-x) pt-2.5 pb-[9px]",
				className,
			)}
		>
			{Icon === undefined ? null : <Icon className="size-[15px] shrink-0 text-ink-2" />}
			<h2 className="text-base font-medium whitespace-nowrap text-ink">{title}</h2>
			{children}
			{actions === undefined ? null : (
				<div className="ml-auto flex items-center gap-1.5">{actions}</div>
			)}
		</header>
	);
}

/** Key-value rows with dashed dividers (Lio `.kv`). */
export function KeyValueList({ className, ...props }: React.ComponentProps<"dl">) {
	return <dl className={cn("flex flex-col", className)} {...props} />;
}

export function KeyValue({
	label,
	children,
	className,
}: {
	label: React.ReactNode;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"flex min-h-9 items-center gap-3 border-b border-dashed border-rule px-(--pad-x) py-2 last:border-b-0",
				className,
			)}
		>
			<dt className="w-32 shrink-0 text-callout text-ink-3">{label}</dt>
			<dd className="min-w-0 flex-1 text-base text-ink">{children}</dd>
		</div>
	);
}
