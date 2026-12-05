import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type * as React from "react";
import { useReturnFocus } from "@/shared/use-return-focus";
import { cn } from "@/shared/utils";

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
	return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
	return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
	return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
	return (
		<DialogPrimitive.Overlay
			data-slot="dialog-overlay"
			className={cn(
				"fixed inset-0 z-50 bg-scrim animate-scrim-in data-[state=closed]:animate-scrim-out",
				className,
			)}
			{...props}
		/>
	);
}

/** A glass panel (Lio `.panel`): 18px radius, strong hairline, panel shadow. */
function DialogContent({
	className,
	children,
	onOpenAutoFocus,
	onCloseAutoFocus,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
	const returnFocus = useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus });
	return (
		<DialogPrimitive.Portal>
			<DialogOverlay />
			<DialogPrimitive.Content
				data-slot="dialog-content"
				className={cn(
					"glass fixed top-(--dialog-top) left-1/2 z-50 flex max-h-(--h-dialog-max) w-full max-w-[calc(100%-2rem)] -translate-x-1/2 flex-col rounded-lg outline-none sm:max-w-(--w-dialog)",
					"animate-overlay-in data-[state=closed]:animate-overlay-out",
					className,
				)}
				{...props}
				{...returnFocus}
			>
				{children}
				<DialogPrimitive.Close className="absolute top-2.5 right-2.5 grid size-(--h-control-sm) place-items-center rounded-xs text-ink-3 transition-colors duration-fast hover:bg-surface-2 hover:text-ink focus-visible:shadow-focus focus-visible:outline-none">
					<XIcon className="size-icon-sm" />
					<span className="sr-only">Close</span>
				</DialogPrimitive.Close>
			</DialogPrimitive.Content>
		</DialogPrimitive.Portal>
	);
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-header"
			className={cn(
				"flex flex-col gap-1 border-b border-rule px-(--pad-x) pt-3 pb-2.75",
				className,
			)}
			{...props}
		/>
	);
}

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-body"
			className={cn(
				"flex min-h-0 flex-col gap-3.5 overflow-y-auto px-(--pad-x) py-3.5",
				className,
			)}
			{...props}
		/>
	);
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn(
				"flex items-center justify-end gap-2 border-t border-rule px-(--pad-x) py-2.5",
				className,
			)}
			{...props}
		/>
	);
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn("pr-8 text-md font-medium text-ink", className)}
			{...props}
		/>
	);
}

function DialogDescription({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn("text-xs text-ink-3", className)}
			{...props}
		/>
	);
}

export {
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogTitle,
	DialogTrigger,
};
