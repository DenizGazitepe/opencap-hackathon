import { useSyncExternalStore } from "react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "opencap:theme";
const lightQuery = () => window.matchMedia("(prefers-color-scheme: light)");
const listeners = new Set<() => void>();

const isPreference = (value: unknown): value is ThemePreference =>
	value === "system" || value === "light" || value === "dark";

function readPreference(): ThemePreference {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return isPreference(stored) ? stored : "system";
	} catch {
		return "system";
	}
}

let preference: ThemePreference = readPreference();

function resolve(value: ThemePreference): ResolvedTheme {
	if (value !== "system") return value;
	return lightQuery().matches ? "light" : "dark";
}

/** Mirrors the inline script in index.html: `data-theme` drives the tokens, `.dark` the Tailwind variant. */
function apply() {
	const theme = resolve(preference);
	document.documentElement.dataset["theme"] = theme;
	document.documentElement.classList.toggle("dark", theme === "dark");
	for (const listener of listeners) listener();
}

export function setThemePreference(next: ThemePreference) {
	preference = next;
	try {
		if (next === "system") localStorage.removeItem(STORAGE_KEY);
		else localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// Storage can be unavailable (private mode); the choice still applies for this visit.
	}
	apply();
}

/** Follows OS theme switches while the preference is "system". */
function onSystemChange() {
	if (preference === "system") apply();
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	const query = lightQuery();
	query.addEventListener("change", onSystemChange);
	return () => {
		listeners.delete(listener);
		query.removeEventListener("change", onSystemChange);
	};
}

/** The saved preference and the theme it resolves to; re-renders on changes and system switches. */
export function useTheme() {
	const current = useSyncExternalStore(subscribe, () => preference);
	const resolved = useSyncExternalStore(subscribe, () => resolve(preference));
	return { preference: current, resolved, setPreference: setThemePreference };
}
