import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { SearchIcon, XIcon } from "lucide-react";
import type * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/shared/utils";

/** The toolbar row inside a panel above a table: filters left, search right. */
export function TableToolbar({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"flex flex-wrap items-center gap-2 border-b border-rule px-(--pad-x) py-2.5",
				className,
			)}
		>
			{children}
		</div>
	);
}

export function SearchField({
	value,
	onChange,
	label,
	placeholder,
}: {
	value: string;
	onChange: (value: string) => void;
	label: string;
	placeholder: string;
}) {
	return (
		<div className="relative ml-auto w-full max-w-64">
			<SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-icon-sm -translate-y-1/2 text-ink-3" />
			<Input
				type="search"
				aria-label={label}
				placeholder={placeholder}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				className="pr-7 pl-7 [&::-webkit-search-cancel-button]:hidden"
			/>
			{value === "" ? null : (
				<button
					type="button"
					aria-label="Clear search"
					onClick={() => onChange("")}
					className="absolute top-1/2 right-1.5 grid size-5 -translate-y-1/2 place-items-center rounded-xs text-ink-3 hover:bg-surface-2 hover:text-ink focus-visible:shadow-focus focus-visible:outline-none"
				>
					<XIcon className="size-icon-xs" />
				</button>
			)}
		</div>
	);
}

/**
 * Segmented filter with counts, e.g. All · Active · Invited. A Base UI radio
 * group of native buttons: one Tab stop, arrow keys move and select.
 */
export function FilterTabs<Value extends string>({
	label,
	value,
	options,
	onChange,
}: {
	label: string;
	value: Value;
	options: ReadonlyArray<{ value: Value; label: string; count?: number }>;
	onChange: (value: Value) => void;
}) {
	return (
		<RadioGroup
			aria-label={label}
			value={value}
			onValueChange={(next) => {
				const option = options.find((candidate) => candidate.value === next);
				if (option !== undefined) onChange(option.value);
			}}
			className="flex items-center gap-1"
		>
			{options.map((option) => {
				const checked = option.value === value;
				return (
					<Radio.Root
						key={option.value}
						value={option.value}
						nativeButton
						render={<button type="button" />}
						className={cn(
							"inline-flex h-(--h-control-sm) items-center gap-1.5 rounded-sm px-2.5 text-sm outline-none",
							"transition-colors duration-base ease-standard focus-visible:shadow-focus",
							checked
								? "bg-surface-3 text-ink"
								: "text-ink-3 hover:bg-surface-2 hover:text-ink-2",
						)}
					>
						{option.label}
						{option.count === undefined ? null : (
							<span
								className={cn(
									"tabular-nums",
									checked ? "text-ink-2" : "text-ink-4",
								)}
							>
								{option.count}
							</span>
						)}
					</Radio.Root>
				);
			})}
		</RadioGroup>
	);
}
