import { recommended as effectTsgo } from "@effect/tsgo/oxlint-presets";
import * as Predicate from "effect/Predicate";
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
	jsPlugins: ["oxlint-plugin-effect/plugin"],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "warn",
	},
	options: {
		typeAware: true,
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
			},
		},
	],
});
