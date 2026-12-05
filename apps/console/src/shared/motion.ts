import type { Transition } from "motion/react";

/**
 * Motion presets mirroring the `--dur-*` / `--ease*` tokens in tokens.css.
 * Values are extracted from the Lio product demos; see
 * .agents/skills/reference-to-code/references/motion-guidelines.md.
 */
export const duration = {
	press: 0.15,
	fast: 0.2,
	base: 0.25,
	ui: 0.3,
	reveal: 0.35,
	row: 0.45,
	slow: 0.6,
} as const;

/** CSS `ease`, the timing function the reference's transitions default to. */
export const ease = [0.25, 0.1, 0.25, 1] as const;

export const transition = {
	fast: { duration: duration.fast, ease },
	base: { duration: duration.base, ease },
	ui: { duration: duration.ui, ease },
	reveal: { duration: duration.reveal, ease },
	row: { duration: duration.row, ease },
} satisfies Record<string, Transition>;

/** Fade with a small rise (panel `.fade`: 4px). */
export const fadeRise = {
	initial: { opacity: 0, y: 4 },
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: 4 },
} as const;

/** Page content on navigation: fast and short (routes ≤ 200ms). */
export const pageEnter = {
	initial: { opacity: 0, y: 4 },
	animate: { opacity: 1, y: 0 },
	transition: transition.fast,
} as const;
