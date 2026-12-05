import type * as React from "react";
import { Label } from "@/components/ui/label";

/** Label above control, 6px gap, help or error text below (design-guidelines: Forms). */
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
	children: React.ReactNode;
}) {
	const message = error ?? hint;
	return (
		<div className="flex flex-col gap-1.5">
			<Label htmlFor={id}>{label}</Label>
			{children}
			{message === undefined || message === null ? null : (
				<p
					id={`${id}-message`}
					className={error ? "text-2xs text-danger" : "text-2xs text-ink-3"}
				>
					{message}
				</p>
			)}
		</div>
	);
}
