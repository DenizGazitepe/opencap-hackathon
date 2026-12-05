import { XIcon } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import type * as React from "react";
import { useReturnFocus } from "@/shared/use-return-focus";
import { cn } from "@/shared/utils";

function Sheet(props: React.ComponentProps<typeof SheetPrimitive.Root>) {
	return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
	return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
	return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

/**
 * A detail panel sliding 10px in from the edge (motion-guidelines), with the
 * Lio glass panel surface. Radius only on the inner edge.
 */
function SheetContent({
	className,
	children,
	side = "right",
	onOpenAutoFocus,
	onCloseAutoFocus,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & { side?: "left" | "right" }) {
	const returnFocus = useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus });
	return (
		<SheetPrimitive.Portal>
			<SheetPrimitive.Overlay
				data-slot="sheet-overlay"
				className="fixed inset-0 z-50 bg-scrim animate-scrim-in data-[state=closed]:animate-scrim-out"
			/>
			<SheetPrimitive.Content
				data-slot="sheet-content"
				className={cn(
					"glass fixed inset-y-2 z-50 flex w-[calc(100%-1rem)] flex-col outline-none sm:w-(--w-sheet)",
					"animate-sheet-in data-[state=closed]:animate-sheet-out",
					side === "right" ? "right-2 rounded-lg" : "left-2 rounded-lg",
					className,
				)}
				{...props}
				{...returnFocus}
			>
				{children}
				<SheetPrimitive.Close className="absolute top-2.5 right-2.5 grid size-(--h-control-sm) place-items-center rounded-xs text-ink-3 transition-colors duration-fast hover:bg-surface-2 hover:text-ink focus-visible:shadow-focus focus-visible:outline-none">
					<XIcon className="size-icon-sm" />
					<span className="sr-only">Close</span>
				</SheetPrimitive.Close>
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	);
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-header"
			className={cn(
				"flex flex-col gap-1 border-b border-rule px-(--pad-x) pt-3 pb-2.75",
				className,
			)}
			{...props}
		/>
	);
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-body"
			className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", className)}
			{...props}
		/>
	);
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-footer"
			className={cn(
				"mt-auto flex items-center justify-end gap-2 border-t border-rule px-(--pad-x) py-2.5",
				className,
			)}
			{...props}
		/>
	);
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
	return (
		<SheetPrimitive.Title
			data-slot="sheet-title"
			className={cn("pr-8 text-md font-medium text-ink", className)}
			{...props}
		/>
	);
}

function SheetDescription({
	className,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
	return (
		<SheetPrimitive.Description
			data-slot="sheet-description"
			className={cn("text-xs text-ink-3", className)}
			{...props}
		/>
	);
}

export {
	Sheet,
	SheetBody,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
};
