import type * as React from "react";
import { controlClass } from "@/components/ui/input";
import { cn } from "@/shared/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(controlClass, "field-sizing-content min-h-16 px-2.5 py-1.5", className)}
			{...props}
		/>
	);
}

export { Textarea };
