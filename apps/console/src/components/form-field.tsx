import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Label } from "@/components/ui/label";

/**
 * Label above control, 6px gap, help or error text below (design-guidelines:
 * Forms). The message is linked to the control with `aria-describedby`, so
 * screen readers announce hints and errors when the field is focused.
 */
export function FormField({
	id,
	label,
	hint,
	error,
	children,
}: {
	id: string;
	label: string;
	hint?: string;
	error?: string | null;
	children: ReactElement<{ "aria-describedby"?: string }> | ReactNode;
}) {
	const message = error ?? hint;
	const messageId = `${id}-message`;
	const hasMessage = message !== undefined && message !== null;
	const control =
		hasMessage && isValidElement<{ "aria-describedby"?: string }>(children)
			? cloneElement(children, { "aria-describedby": messageId })
			: children;
	return (
		<div className="flex flex-col gap-1.5">
			<Label htmlFor={id}>{label}</Label>
			{control}
			{hasMessage ? (
				<p
					id={messageId}
					className={error ? "text-2xs text-danger" : "text-2xs text-ink-3"}
				>
					{message}
				</p>
			) : null}
		</div>
	);
}
