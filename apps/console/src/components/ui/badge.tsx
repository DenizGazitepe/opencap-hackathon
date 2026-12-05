import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "@/shared/utils";

/** The Lio `.tag`: 20px high, 6px radius, 11px/500, tone carries state. */
const badgeVariants = cva(
	[
		"inline-flex h-(--h-tag) w-fit shrink-0 items-center gap-[5px] rounded-xs px-[7px] text-xs font-medium whitespace-nowrap",
		"transition-[background-color,color] duration-base ease-standard",
		"[&>svg]:pointer-events-none [&>svg]:size-[11px]",
	],
	{
		variants: {
			tone: {
				neutral: "bg-surface-2 text-ink-2",
				info: "bg-blue-bg text-blue",
				ok: "bg-ok-bg text-ok",
				wait: "bg-wait-bg text-wait",
				danger: "bg-danger-bg text-danger",
			},
		},
		defaultVariants: { tone: "neutral" },
	},
);

type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

function Badge({
	className,
	tone,
	asChild = false,
	...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
	const Comp = asChild ? Slot.Root : "span";
	return <Comp data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />;
}

/** The Lio `.chip`: 22px, hairline, a 6px square dot that turns blue when `active`. */
function Chip({
	className,
	active = false,
	children,
	...props
}: React.ComponentProps<"span"> & { active?: boolean }) {
	return (
		<span
			data-slot="chip"
			className={cn(
				"inline-flex h-(--h-chip) items-center gap-1.5 rounded-sm bg-surface px-2 text-xs whitespace-nowrap text-ink shadow-hairline",
				className,
			)}
			{...props}
		>
			<i
				aria-hidden
				className={cn("size-1.5 flex-none rounded-[2px]", active ? "bg-blue" : "bg-ink-4")}
			/>
			{children}
		</span>
	);
}

export { Badge, badgeVariants, Chip, type BadgeTone };
