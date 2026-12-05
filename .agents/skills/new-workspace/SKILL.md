---
name: new-workspace
description: Use when adding a new workspace (an app under apps/ or a library under packages/) to this Bun monorepo, so it is installed, type-checked, linted and, for apps, deployed by the Alchemy stack.
---

# Adding a workspace

Workspaces live in `apps/<name>` (deployable) or `packages/<name>` (shared library). Name them `@opencap/<name>`.

## 1. package.json

```json
{
	"name": "@opencap/<name>",
	"private": true,
	"type": "module",
	"exports": { ".": "./src/index.ts" },
	"dependencies": {
		"effect": "catalog:"
	}
}
```

- Take versions from the catalog in the root `package.json` (`"catalog:"`). If a dependency is not in the catalog yet and more than one workspace will use it, add it there first.
- Depend on sibling workspaces with `"workspace:*"`.
- An app that defines a Cloudflare Worker also needs `"alchemy": "catalog:"` and `"@alchemy.run/cloudflare": "catalog:"` in `dependencies`, plus `"@cloudflare/workers-types": "catalog:"` in `devDependencies`. Without `alchemy` as its own dependency, type checking fails with TS2883 ("cannot be named without a reference to ... alchemy"), because Bun installs packages in isolation.
- Export TypeScript source directly. There is no build step.

## 2. tsconfig.json

```json
{
	"extends": "../../tsconfig.base.json",
	"include": ["src"],
	"compilerOptions": {
		"composite": true,
		"emitDeclarationOnly": true,
		"outDir": "lib"
	}
}
```

For a Worker app, add `"types": ["bun", "@cloudflare/workers-types"]`.

## 3. Register it

- Add `{ "path": "./apps/<name>" }` (or `./packages/<name>`) to `references` in the root `tsconfig.json`. Without it, `bun run typecheck` skips the workspace.
- For an app: add `"@opencap/<name>": "workspace:*"` to the root `package.json` `dependencies`, import its Worker in `alchemy.run.ts` and `yield*` it there (see the `alchemy` skill).
- Delete `apps/.gitkeep` or `packages/.gitkeep` once the folder has a real workspace.

## 4. Verify

```sh
bun install
bun check
bun run plan   # apps only
```

Without Cloudflare credentials, `plan` stops at "Provider 'Cloudflare' is not configured", which still proves the stack loads. With credentials, it deploys the `alchemy-state-store` Worker first if the account has none, so only run it there if the store exists or the user agreed (see the `alchemy` skill).
