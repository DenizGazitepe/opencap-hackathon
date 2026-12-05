import type * as React from "react";
import { cn } from "@/shared/utils";

/** Shared control styling for inputs, textareas and select triggers (component-specs: Input). */
export const controlClass = [
	"w-full min-w-0 rounded-sm border border-rule-control bg-surface text-base text-ink",
	"transition-[border-color,box-shadow] duration-fast ease-standard outline-none",
	"placeholder:text-ink-3 hover:border-rule-strong",
	"focus-visible:border-accent focus-visible:shadow-focus",
	"disabled:cursor-not-allowed disabled:opacity-40",
	"aria-invalid:border-danger",
].join(" ");

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
	return (
		<input
			type={type}
			data-slot="input"
			className={cn(controlClass, "h-(--h-control) px-2.5", className)}
			{...props}
		/>
	);
}

export { Input };
