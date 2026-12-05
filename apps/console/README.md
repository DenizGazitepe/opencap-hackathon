# @opencap/console

The management frontend of the platform: register and inspect knowledge bundles (second brains), manage the users whose agents read them through MCP, and see which access rules apply.

React 19 · TypeScript (strict) · Vite · TanStack Router (file-based, type-safe) · TanStack Query · TanStack Table v9 · Tailwind CSS v4 · shadcn/ui (customized) · Lucide · Motion · Playwright.

## Run

```sh
bun install            # at the repository root
cd apps/console
bun run dev            # http://localhost:5173
bun run build          # type-safe route tree + production build in dist/
bun run test:e2e       # Playwright (starts the dev server); screenshots land in test-results/
```

Root `bun check` covers formatting, lint and type checking of this workspace. Playwright needs a browser once: `bunx playwright install chromium`.

## Structure

| Path                     | Responsibility                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/routes/`            | File-based routes only: `/`, `/users`, `/users/$userId`, `/bundles`, `/bundles/$bundleId`, `/settings`. Loaders prefetch with TanStack Query; search params are validated. |
| `src/features/<domain>/` | Domain code per feature (`users`, `bundles`, `teams`, `access`): model types, query options and mutations, feature components (tables, forms, badges).                     |
| `src/components/ui/`     | shadcn/ui primitives, restyled to the design tokens.                                                                                                                       |
| `src/components/layout/` | App shell: collapsible sidebar, top bar with breadcrumbs, page header, user menu.                                                                                          |
| `src/components/`        | Shared composites: data table, panel, key-value list, empty/error states, form field.                                                                                      |
| `src/shared/`            | Typed API client (`api/`), formatting, motion presets, `cn`.                                                                                                               |
| `src/mocks/`             | In-memory mock adapter and fixtures, used when `VITE_PLATFORM_URL` is unset (offline UI development and Playwright tests).                                                 |
| `src/styles/tokens.css`  | All design tokens. `globals.css` maps them to Tailwind and resets Tailwind's default palette, type scale, radii and shadows.                                               |

## Backend integration

- **Row types come from the database schema**: `User`, `Team`, `Bundle` and `AccessRule` are built on `typeof <table>.$inferSelect` from `@opencap/db` (type-only imports, nothing from the DB client is bundled).
- **HTTP and mock adapters**: The console talks to `ConsoleApi` (`src/shared/api/console-api.ts`). `src/shared/api/index.ts` selects the HTTP adapter (`src/shared/api/http-api.ts`, powered by `@opencap/api`) whenever `VITE_PLATFORM_URL` is set, and falls back to the in-memory mock (`src/mocks/`) when it is unset.
- **Deployment**: `deploy/Console.ts` exports a `Cloudflare.Website.Vite` Worker with SPA fallback (`notFoundHandling: "single-page-application"`), wired into the root Alchemy stack (`alchemy.run.ts`) with `VITE_PLATFORM_URL` injected from the Platform Worker output.
- **Provisional fields** are marked `PROVISIONAL` in the model files: user `email`, `status`, `lastActiveAt`; bundle `status`, `lastSyncedAt`, `lastError`, `domains`, `tags`, `source`, `mcp`.

### Mock knobs

`sessionStorage["opencap:mock"] = '{"latencyMs": 1500, "fail": ["listBundles"]}'` adds latency or makes methods fail with a 503, to see loading and error states (the Playwright tests use it).

## Design

The look follows the Lio product-interface demos, captured in the `reference-to-code` skill (`.agents/skills/reference-to-code/`). Read it before changing any component, token or animation; walk its quality checklist before finishing. Recapture the reference with `bun run capture:reference`.

## Agent skills

TanStack Router and Table ship versioned skills through TanStack Intent. The allowlist lives in the root `package.json` (`intent.skills`, `intent.exclude`); list and load them from the repository root:

```sh
bunx --no-install --package @tanstack/intent intent list
bunx --no-install --package @tanstack/intent intent load @tanstack/react-table#getting-started
```
