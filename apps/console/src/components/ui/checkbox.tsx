import { CheckIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/shared/utils";

/** Scaled from the Lio match-box (`.ln i`): hairline square, accent fill when checked. */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				"peer grid size-4 shrink-0 place-items-center rounded-[5px] shadow-[inset_0_0_0_1px_var(--rule-control)]",
				"transition-[background-color,box-shadow] duration-fast ease-standard outline-none",
				"hover:shadow-[inset_0_0_0_1px_var(--rule-strong)] focus-visible:shadow-focus",
				"data-[state=checked]:bg-accent data-[state=checked]:text-white data-[state=checked]:shadow-none",
				"disabled:cursor-not-allowed disabled:opacity-40",
				className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator data-slot="checkbox-indicator">
				<CheckIcon className="size-[11px]" strokeWidth={2.6} />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}

export { Checkbox };
