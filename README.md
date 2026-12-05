# opencap-hackathon

Our solution to the **Proposal Intelligence** challenge of the AI Hackathon by START Stuttgart at Capgemini (5 December 2026).

[![Install OpenCap in Claude Code](https://img.shields.io/badge/Claude%20Code-Install%20OpenCap-D97757)](https://opencaphackathon-console-live-deniz-gk2glnnf6iz64tlo.dg102-88f.workers.dev/login)

The problem statement, knowledge bundles and example RfP live in the upstream repository, vendored here as a git submodule:

```
vendor/proposal-intelligence   →   git@github.com:cgkblan/proposal-intelligence.git
```

> All data in the upstream repository is artificial. The companies, people, systems, prices, references and contracts are invented.

## Install OpenCap in Claude Code

Select **Install in Claude Code** on the console sign-in screen, then **Open in Claude Code**. Review the prefilled prompt and press Enter.

You can also run this in your terminal with Claude Code 2.1.337 or newer:

```sh
claude plugin install opencap --marketplace https://github.com/DenizGazitepe/opencap-hackathon.git
```

Ask the pitch team for your OpenCap agent session token. If you administer the demo, open **Users** in the [management console](https://opencaphackathon-console-live-deniz-gk2glnnf6iz64tlo.dg102-88f.workers.dev), select the user, and click **Issue agent token**.

Start `claude`, run `/plugin configure opencap@opencap-hackathon`, and paste the token into the masked field. Run `/reload-plugins` and check `/mcp` for the OpenCap connection. Try `/opencap:recommend-bid-strategy` with your RfP question.

Claude Code downloads the plugin and its three proposal skills from this repository. The plugin connects to the live OpenCap MCP server, where your agent session determines which knowledge bundles you can access.

## Production deployment

Live demo stack (`live_deniz` stage on Cloudflare Workers):

- **Management Console:** https://opencaphackathon-console-live-deniz-gk2glnnf6iz64tlo.dg102-88f.workers.dev
- **Platform API & MCP Server:** https://opencaphackathon-platform-live-deniz-tfs6rghfofagwfwx.dg102-88f.workers.dev (MCP endpoint at `/mcp`, admin API under `/api`)
- **Demo Admin Email:** `admin@opencap.local`
- **Demo Admin Password:** `VbBAfUt9A11FORIrLfv1QpoocM-6w_MN`

## The problem in short

We work for the fictional IT supplier **Cumulus Cloud Consulting (3C)**. 3C's teams keep their knowledge in **knowledge bundles** (Google OKF 0.2: folders of Markdown concepts with frontmatter and relative links). The goal is a platform that lets an **OpenCode** agent use these bundles so a non-technical sales colleague can get from a customer's RfP to a credible, bold draft response, without leaking sensitive customer information to the wrong people.

The five tasks (full details in [`vendor/proposal-intelligence/challenge/README.md`](vendor/proposal-intelligence/challenge/README.md)):

| #   | Build                                                                                                                                    | Demo                                                                               |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| T1  | A platform to register knowledge bundles (full-text search, link navigation, open by concept ID)                                         | Architecture, principles, adding a bundle; all nine bundles registered             |
| T2  | A UI / agent-facing interface to pick bundles and connect them to a local OpenCode agent, with no CLI, config or restart                 | Search an RfP topic, find the bundle, connect the agent, ask a question            |
| T3  | A skill that combines knowledge across bundles into a sourced recommendation                                                             | "What are our USPs for the Ferrostahl RfP, and what should be our strategy?"       |
| T4  | Access management enforced at the data/tool layer, policy as data, per-session access log                                                | Shown implicitly in T5 (Ferrostahl vs. AluTech personas, probes, prompt injection) |
| T5  | A complete proposal for the Ferrostahl RfP: bid presentation (HTML), internal bid note, source map, plus an AluTech negative-control run | Results and reasoning steps                                                        |

**Hard rules:** never leak confidential Ferrostahl content to an AluTech persona (or vice versa), and no hard-coded answers, personas or test strings in prompts, skills or code.

## Repository layout

| Path                            | Contents                                                                                                                                                                                                                                                  |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vendor/proposal-intelligence/` | Upstream challenge repo (submodule): `challenge/`, `bundles/`, `solution/`. Read-only for us.                                                                                                                                                             |
| `evidence/`                     | _(to come)_ One subfolder per task, T1–T5                                                                                                                                                                                                                 |
| `apps/`                         | Deployable workspaces (Cloudflare Workers, websites). `apps/platform`: the platform Worker, serving the MCP endpoint at `/mcp` and the admin API under `/api`. `apps/console`: the management console Worker (Vite SPA). `apps/pitch`: Slidev pitch deck. |
| `packages/`                     | Shared library workspaces. `packages/db`: D1 schema, migrations and the `Db` Effect service. `packages/auth`: sessions and sign-in.                                                                                                                       |
| `alchemy.run.ts`                | The single Alchemy stack that deploys every app to Cloudflare                                                                                                                                                                                             |

## Getting started

Clone with the submodule:

```sh
git clone --recurse-submodules https://github.com/DenizGazitepe/opencap-hackathon.git
# or, in an existing clone:
git submodule update --init
```

Pull upstream bundle/challenge updates (facilitators may change the data during the event):

```sh
git submodule update --remote vendor/proposal-intelligence
```

Install dependencies ([Bun](https://bun.com) 1.4.5, pinned in `package.json`):

```sh
bun install
```

To try the proposal skills, bundle chooser MCP App, and Markdown evidence locally, follow the [local MCP test guide](docs/local-mcp.md).

The database is Cloudflare D1 with Drizzle; `bun run dev` creates a local copy and applies the migrations. See [`packages/db`](packages/db/README.md) for the tables and how to change the schema.

### Auth

Copy `.env.example` to `.env` and set `OPENCAP_ADMIN_PASSWORD` before `bun run dev`, `plan` or `deploy`: Alchemy binds it to the Worker as a secret, and planning fails without it. While the database has no admin, signing in as `admin@opencap.local` (or `OPENCAP_ADMIN_EMAIL`) with that password creates the first one.

- **Admins** sign in with `POST /api/auth/login` and send the returned token as `Authorization: Bearer <token>` to the admin API under `/api/admin`: teams, users and team membership, bundle ownership and removal, and agent sessions.
- **MCP clients** send the bearer token of an agent session to `/mcp`. Requests without a live agent session get a 401, and the tools receive the session they act for (try the `whoami` tool).
- **Example sessions:** `PLATFORM_URL=<platform url> bun run seed:examples` in `apps/platform` signs in with the admin from the root `.env` and creates the test personas of the challenge from [`example-personas.json`](apps/platform/scripts/example-personas.json) through the admin API and prints one agent session token per persona.

See [`packages/auth`](packages/auth/README.md) for how sessions and tokens work.

## Monorepo and tooling

A Bun workspace with TypeScript, [Effect](https://effect.website) 4 and [Alchemy](https://alchemy.run) 2 on Cloudflare.

- **Workspaces:** `apps/*` and `packages/*`. Shared dependency versions live in the root `package.json` catalog; reference them from a workspace with `"effect": "catalog:"`, and depend on sibling workspaces with `"workspace:*"`.
- **TypeScript:** every workspace `tsconfig.json` extends `tsconfig.base.json` (strict, `module: Preserve`, `.ts` import extensions, Effect language service plugin) and sets `"composite": true`, `"emitDeclarationOnly": true` and `"outDir": "lib"`. Add each new workspace to `references` in the root `tsconfig.json` so `bun run typecheck` (`bun check -b`) includes it.
- **Infrastructure:** one stack in `alchemy.run.ts` with the Cloudflare providers and the Cloudflare state store. Each app exports its Worker (`Cloudflare.Worker<Self>()(...)`) and lists `alchemy`, `@alchemy.run/cloudflare` and `effect` as its own dependencies. The root depends on the app with `"workspace:*"` and `yield*`s the Worker in the stack, so apps can pass each other's outputs (URLs, bindings) without deploy ordering.

| Command             | What it does                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `bun check`         | Runs format check, lint and type check in parallel (the same as CI)                                  |
| `bun run fix`       | Applies lint fixes, then formats                                                                     |
| `bun fmt`           | Formats with Bun's formatter, configured in `oxfmt.config.ts` (tabs, width 4, sorted `package.json`) |
| `bun run lint`      | oxlint with the Effect rules from `@effect/tsgo` (type-aware) and `oxlint-plugin-effect`             |
| `bun run typecheck` | Type checks every workspace with `bun check -b`                                                      |
| `bun run test`      | Runs every workspace's tests (Vitest with `@effect/vitest`)                                          |
| `bun run plan`      | Previews the Alchemy deployment                                                                      |
| `bun run deploy`    | Deploys the stack to Cloudflare (`bun run destroy` tears it down)                                    |
| `bun run dev`       | Runs the stack locally with live reload                                                              |

Cloudflare credentials: run `bunx alchemy profile edit --add Cloudflare` once locally. To deploy from CI, Alchemy reads `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` from the environment (the CI workflow here only runs `bun check`). The first Alchemy command (even `plan`) on an account without a state store deploys the shared `alchemy-state-store` Worker there.

For Effect diagnostics in the editor, use `@effect/tsgo` as the TypeScript language server (`bunx effect-tsgo setup`).
