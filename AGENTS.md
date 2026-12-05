<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `bunx --no-install --package @tanstack/intent intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `bunx --no-install --package @tanstack/intent intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

# Agent guide

Our solution to the Proposal Intelligence challenge (see `README.md`). A Bun workspace monorepo: TypeScript, Effect 4, and Alchemy 2 on Cloudflare.

## Layout

- `apps/*`: deployable workspaces (Cloudflare Workers, websites).
- `packages/*`: shared library workspaces.
- `alchemy.run.ts`: the single Alchemy stack that deploys every app.
- `vendor/proposal-intelligence/`: upstream challenge repo (git submodule). Read-only; never edit it.
- `.agents/skills/`: agent skills. `.claude` is a symlink to `.agents`, and `CLAUDE.md` imports this file with `@AGENTS.md`.

## Commands

Use Bun for everything: `bun install`, `bun add`, `bunx`. Never use npm, pnpm, yarn or npx.

- `bun check`: format check, lint and type check in parallel. Run it before you finish any change; CI runs the same.
- `bun run fix`: lint fixes, then formatting.
- `bun fmt`: formats (tabs, width 4, sorted `package.json`; see `oxfmt.config.ts`).
- `bun run lint`: oxlint with the Effect rules (`oxlint.config.ts`). In `apps/console` it also runs `@shadcn/lint` (design-system rules), `better-tailwindcss` and the TanStack Query and Router plugins. Fix their errors; treat `shadcn/*` warnings as design-system debt and do not add new ones.
- `bun run typecheck`: `bun check -b` over every referenced workspace.
- `bun run test`: Vitest in every workspace that has a `test` script. CI runs it too.
- Database schema changes: edit `packages/db/src/schema.ts`, then run `bun run generate --name <change>` in `packages/db` and commit the migration (see `packages/db/README.md`).
- `bun run plan` / `deploy` / `destroy` / `dev`: Alchemy. `deploy` and `destroy` change the live Cloudflare account, so run them only when the user asks. `plan` is safe once the state store exists. `dev` runs Workers locally but deploys cloud-only resources, so tell the user what it will create first. On an account without a state store, both deploy it first (see the `alchemy` skill).

Workers target the latest Cloudflare runtime. Keep three things on the same release date: the `@cloudflare/workers-types` catalog version (`5.<date>.x`), the `workerd` override in the root `package.json` (`1.<date>.x`, the local runtime), and each Worker's `compatibility.date`. A Worker's date may not be newer than the local workerd supports.

Inside package.json scripts, call `bun check` and `bun fmt` with `--no-script`, since both run a same-named script when one exists. Scripts that run several scripts use `bun run --parallel` or `bun run --sequential`.

## Skills

- `reference-to-code`: whenever you implement or modify frontend components, styles or animations in `apps/console`.
- `effect-ts`: before writing Effect code.
- `alchemy`: before touching `alchemy.run.ts`, Workers or other Cloudflare resources.
- `new-workspace`: when adding a workspace under `apps/` or `packages/`.

# Learning more about Effect

This repository uses the Effect Typescript library.

`effect` is already a root dependency, pinned in the `package.json` catalog. Ignore the `effect-ts` skill's `pnpm add` step; never add Effect again.

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect apis and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.
