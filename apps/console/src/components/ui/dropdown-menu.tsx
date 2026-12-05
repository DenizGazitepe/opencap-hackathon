import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import type * as React from "react";
import { cn } from "@/shared/utils";

function DropdownMenu(props: MenuPrimitive.Root.Props) {
	return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
	return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props) {
	return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

/** Glass popover, 12px radius (component-specs: Dropdown menu). */
function DropdownMenuContent({
	className,
	align = "start",
	alignOffset = 0,
	side = "bottom",
	sideOffset = 6,
	...props
}: MenuPrimitive.Popup.Props &
	Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
	return (
		<MenuPrimitive.Portal>
			<MenuPrimitive.Positioner
				className="isolate z-50 outline-none"
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
			>
				<MenuPrimitive.Popup
					data-slot="dropdown-menu-content"
					className={cn(
						"glass max-h-(--available-height) min-w-44 overflow-y-auto rounded-md p-1 text-ink outline-none",
						"animate-overlay-in data-closed:animate-overlay-out",
						className,
					)}
					{...props}
				/>
			</MenuPrimitive.Positioner>
		</MenuPrimitive.Portal>
	);
}

const itemClass = [
	"relative flex h-7 cursor-default items-center gap-2 rounded-xs px-2 text-base text-ink-2 outline-none select-none",
	"transition-colors duration-fast data-highlighted:bg-surface-2 data-highlighted:text-ink",
	"data-disabled:pointer-events-none data-disabled:opacity-40",
	"data-[variant=destructive]:text-danger data-[variant=destructive]:data-highlighted:bg-danger-bg",
	"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-sm",
].join(" ");

function DropdownMenuItem({
	className,
	variant = "default",
	...props
}: MenuPrimitive.Item.Props & { variant?: "default" | "destructive" }) {
	return (
		<MenuPrimitive.Item
			data-slot="dropdown-menu-item"
			data-variant={variant}
			className={cn(itemClass, className)}
			{...props}
		/>
	);
}

/** A menu item that navigates; compose a router link with `render={<Link … />}`. */
function DropdownMenuLinkItem({
	className,
	closeOnClick = true,
	...props
}: MenuPrimitive.LinkItem.Props) {
	return (
		<MenuPrimitive.LinkItem
			data-slot="dropdown-menu-item"
			data-variant="default"
			closeOnClick={closeOnClick}
			className={cn(itemClass, className)}
			{...props}
		/>
	);
}

/** Static header text inside the menu, e.g. who is signed in. Not a group label. */
function DropdownMenuLabel({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dropdown-menu-label"
			className={cn("px-2 py-1.5 text-base", className)}
			{...props}
		/>
	);
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
	return (
		<MenuPrimitive.Separator
			data-slot="dropdown-menu-separator"
			className={cn("-mx-1 my-1 h-px bg-rule", className)}
			{...props}
		/>
	);
}

export {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuLinkItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
};
