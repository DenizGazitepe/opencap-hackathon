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
	ignorePatterns: ["vendor/**", "**/.alchemy/**", "**/.wrangler/**"],
	rules: {
		...mutableRules,
		"effect/noComments": "off",
		"effect/noNullish": "off",
		"effect/noTernary": "off",
	},
});
