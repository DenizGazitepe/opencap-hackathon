import type * as React from "react";
import { cn } from "@/shared/utils";

/** Opacity pulse at the Lio `pul` timing (700ms ease-in-out alternate), no shimmer. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="skeleton"
			aria-hidden
			className={cn(
				"rounded-xs bg-surface motion-safe:animate-[pulse-soft_700ms_ease-in-out_infinite_alternate]",
				className,
			)}
			{...props}
		/>
	);
}

export { Skeleton };
