import type { CSSProperties } from "react";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: Array<ClassValue>) {
	return twMerge(clsx(inputs));
}

/** Inline CSS custom properties (`--name`) as a typed `style` object, without casting. */
export function cssVars(vars: Record<`--${string}`, string>): CSSProperties {
	return Object.assign({}, vars);
}
