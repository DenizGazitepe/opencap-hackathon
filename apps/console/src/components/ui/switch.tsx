import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/shared/utils";

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			className={cn(
				"peer inline-flex h-(--h-switch) w-(--w-switch) shrink-0 items-center rounded-full bg-surface-3 p-0.5 shadow-hairline",
				"transition-[background-color,box-shadow] duration-fast ease-standard outline-none",
				"focus-visible:shadow-focus data-checked:bg-accent",
				"data-disabled:cursor-not-allowed data-disabled:opacity-40",
				className,
			)}
			{...props}
		>
			<SwitchPrimitive.Thumb
				data-slot="switch-thumb"
				className="pointer-events-none block size-3.5 rounded-full bg-on-accent shadow-hairline transition-transform duration-fast ease-standard data-checked:translate-x-3"
			/>
		</SwitchPrimitive.Root>
	);
}

export { Switch };
