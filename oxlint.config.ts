import { recommended as effectTsgo } from "@effect/tsgo/oxlint-presets";
import tanstackQuery from "@tanstack/eslint-plugin-query";
import tanstackRouter from "@tanstack/eslint-plugin-router";
import * as Predicate from "effect/Predicate";
import betterTailwind from "eslint-plugin-better-tailwindcss";
import { defineConfig } from "oxlint";
import { recommended as effectRules } from "oxlint-plugin-effect/presets/recommended";

const mutableRules = Object.fromEntries(
	Object.entries(effectRules).map(([name, setting]) => [
		name,
		Predicate.isString(setting) ? setting : [...setting],
	]),
);

export default defineConfig({
	extends: [effectTsgo],
	plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise"],
	jsPlugins: [
		"oxlint-plugin-effect/plugin",
		// Console UI: shadcn design-system rules, Tailwind class checks, TanStack Query and Router rules.
		"@shadcn/lint",
		"eslint-plugin-better-tailwindcss",
		"@tanstack/eslint-plugin-query",
		"@tanstack/eslint-plugin-router",
	],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "warn",
	},
	options: {
		typeAware: true,
	},
	settings: {
		// Tailwind is installed in the console, so resolve it and the v4 entry point from there.
		"better-tailwindcss": { cwd: "apps/console", entryPoint: "src/styles/globals.css" },
	},
	ignorePatterns: ["vendor/**", "**/.alchemy/**", "**/.wrangler/**", "**/routeTree.gen.ts"],
	rules: {
		...mutableRules,
		"effect/noComments": "off",
		"effect/noNullish": "off",
		"effect/noTernary": "off",
	},
	overrides: [
		{
			// The console is a React app on TanStack Query, not Effect code: the
			// Effect style rules do not apply there. All other categories still do.
			files: ["apps/console/**"],
			rules: {
				...Object.fromEntries(
					Object.keys(effectRules)
						.filter((name) => name.startsWith("effect/"))
						.map((name) => [name, "off"]),
				),
				"import/no-unassigned-import": ["error", { allow: ["**/*.css"] }],
				...tanstackQuery.configs["flat/recommended"][0]?.rules,
				...tanstackRouter.configs["flat/recommended"][0]?.rules,
				...betterTailwind.configs.correctness.rules,
				// Same check as shadcn/no-unknown-classes, which also knows the console's theme.
				"better-tailwindcss/no-unknown-classes": "off",
				// @shadcn/lint reads apps/console/components.json for the UI directory and theme.
				"shadcn/no-raw-colors": "error",
				"shadcn/no-unknown-classes": "error",
				"shadcn/require-static-classes": "error",
				// Warnings until the design system defines its contracts: existing code restyles
				// components, uses arbitrary grid and transition values, and sets CSS variables inline.
				"shadcn/no-restyle": ["warn", { allow: ["layout"] }],
				"shadcn/no-arbitrary-values": "warn",
				"shadcn/no-inline-styles": "warn",
			},
		},
		{
			// Components own their styling; restyle rules apply where they are used.
			files: ["apps/console/src/components/ui/**"],
			rules: { "shadcn/no-restyle": "off" },
		},
	],
});
