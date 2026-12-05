import { Avatar as AvatarPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "@/shared/utils";

function Avatar({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Root>) {
	return (
		<AvatarPrimitive.Root
			data-slot="avatar"
			className={cn(
				"relative flex size-6 shrink-0 overflow-hidden rounded-full select-none",
				className,
			)}
			{...props}
		/>
	);
}

function AvatarFallback({
	className,
	...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
	return (
		<AvatarPrimitive.Fallback
			data-slot="avatar-fallback"
			className={cn(
				"flex size-full items-center justify-center rounded-full bg-surface-3 text-2xs font-medium text-ink-2",
				className,
			)}
			{...props}
		/>
	);
}

/** Two-letter initials for a display name. */
function initials(name: string) {
	return name
		.split(/\s+/)
		.filter((part) => part.length > 0)
		.slice(0, 2)
		.map((part) => part.charAt(0).toUpperCase())
		.join("");
}

function UserAvatar({ name, className }: { name: string; className?: string }) {
	return (
		<Avatar className={className}>
			<AvatarFallback>{initials(name)}</AvatarFallback>
		</Avatar>
	);
}

export { Avatar, AvatarFallback, UserAvatar };
