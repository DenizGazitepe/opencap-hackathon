import type * as React from "react";
import { cn } from "@/shared/utils";

/** A native `<label>` (Base UI has no label primitive; `htmlFor` links it to the control). */
function Label({ className, ...props }: React.ComponentProps<"label">) {
	return (
		<label
			data-slot="label"
			className={cn(
				"flex items-center gap-2 text-xs font-medium text-ink-2 select-none peer-disabled:opacity-40",
				className,
			)}
			{...props}
		/>
	);
}

export { Label };
