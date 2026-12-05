import { Label as LabelPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/shared/utils";

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
	return (
		<LabelPrimitive.Root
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
