import type * as React from "react";
import { cn } from "@/shared/utils";

/** Opacity pulse at the Lio `pul` timing (700ms ease-in-out alternate), no shimmer. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="skeleton"
			aria-hidden
			className={cn("rounded-xs bg-surface motion-safe:animate-pulse-soft", className)}
			{...props}
		/>
	);
}

export { Skeleton };
