import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@/shared/utils";

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
	return (
		<TabsPrimitive.Root
			data-slot="tabs"
			className={cn("flex flex-col", className)}
			{...props}
		/>
	);
}

/** Underline tabs sitting on a panel header rule. */
function TabsList({ className, ...props }: TabsPrimitive.List.Props) {
	return (
		<TabsPrimitive.List
			data-slot="tabs-list"
			className={cn("flex items-center gap-4 border-b border-rule", className)}
			{...props}
		/>
	);
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
	return (
		<TabsPrimitive.Tab
			data-slot="tabs-trigger"
			className={cn(
				"relative -mb-px inline-flex h-(--h-row) items-center gap-1.5 rounded-t-xs border-b border-transparent text-base text-ink-3 outline-none focus-visible:shadow-focus",
				"transition-colors duration-base ease-standard hover:text-ink-2",
				"focus-visible:text-ink data-active:border-ink data-active:text-ink",
				className,
			)}
			{...props}
		/>
	);
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
	return (
		<TabsPrimitive.Panel
			data-slot="tabs-content"
			className={cn("outline-none", className)}
			{...props}
		/>
	);
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
