import { defineConfig } from "oxfmt";

export default defineConfig({
	useTabs: true,
	tabWidth: 4,
	sortPackageJson: true,
	ignorePatterns: ["vendor/**", "bun.lock", "skills-lock.json", "**/routeTree.gen.ts"],
});
