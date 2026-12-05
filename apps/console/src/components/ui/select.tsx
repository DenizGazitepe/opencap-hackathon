import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { controlClass } from "@/components/ui/input";
import { cn } from "@/shared/utils";

/** Pass `items` so `SelectValue` shows the selected item's label instead of its raw value. */
const Select = SelectPrimitive.Root;

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
	return (
		<SelectPrimitive.Value
			data-slot="select-value"
			className={cn("flex-1 truncate text-left", className)}
			{...props}
		/>
	);
}

function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
	return (
		<SelectPrimitive.Trigger
			data-slot="select-trigger"
			className={cn(
				controlClass,
				"flex h-(--h-control) items-center justify-between gap-2 px-2.5 text-left whitespace-nowrap data-placeholder:text-ink-3",
				className,
			)}
			{...props}
		>
			{children}
			<SelectPrimitive.Icon className="flex shrink-0 text-ink-3">
				<ChevronDownIcon className="size-icon-sm" />
			</SelectPrimitive.Icon>
		</SelectPrimitive.Trigger>
	);
}

/** Opens below the trigger, at least as wide as it (not over it, as Base UI does by default). */
function SelectContent({
	className,
	children,
	side = "bottom",
	sideOffset = 4,
	align = "start",
	...props
}: SelectPrimitive.Popup.Props &
	Pick<SelectPrimitive.Positioner.Props, "align" | "side" | "sideOffset">) {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Positioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignItemWithTrigger={false}
				className="isolate z-50"
			>
				<SelectPrimitive.Popup
					data-slot="select-content"
					className={cn(
						"glass relative max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto rounded-md text-ink outline-none",
						"animate-overlay-in data-closed:animate-overlay-out",
						className,
					)}
					{...props}
				>
					<SelectPrimitive.List className="p-1">{children}</SelectPrimitive.List>
				</SelectPrimitive.Popup>
			</SelectPrimitive.Positioner>
		</SelectPrimitive.Portal>
	);
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
	return (
		<SelectPrimitive.Item
			data-slot="select-item"
			className={cn(
				"relative flex h-7 w-full cursor-default items-center gap-2 rounded-xs pr-7 pl-2 text-base text-ink-2 outline-none select-none",
				"transition-colors duration-fast data-highlighted:bg-surface-2 data-highlighted:text-ink data-disabled:pointer-events-none data-disabled:opacity-40",
				className,
			)}
			{...props}
		>
			<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
			<SelectPrimitive.ItemIndicator className="absolute right-2 flex size-3.5 items-center justify-center">
				<CheckIcon className="size-icon-sm text-ink" />
			</SelectPrimitive.ItemIndicator>
		</SelectPrimitive.Item>
	);
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
