# Architecture

This is the implementation plan for Proposal Intelligence. A sales colleague discovers and selects knowledge bundles, then uses a local OpenCode agent to turn an RfP into a sourced proposal. The platform controls which knowledge the user and agent can retrieve. See the [challenge overview](challenge-overview.md).

## Stack

| Area                   | Choice                                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------------- |
| Application            | TypeScript and Effect for workflows, typed errors, and service dependencies              |
| Repository             | Bun workspaces with a shared lockfile and root scripts                                   |
| Quality                | TypeScript type checking, `fmt` for formatting, Oxlint for linting, and Vitest for tests |
| Infrastructure as code | Effect-based Alchemy defines the Worker, R2 bucket, and binding                          |
| Cloud runtime          | Cloudflare Workers serves the platform API and MCP tools                                 |
| Object storage         | Cloudflare R2 holds registered bundle content and search data                            |

## Runtime and data flow

```mermaid
flowchart LR
    Sales[Sales interface] -->|Discover and select bundles| Worker[Cloudflare Worker]
    Agent[Local OpenCode agent] -->|MCP search, open, follow link| Worker
    Worker -->|Authorize requests| Policy[Shared policy and retrieval logic]
    Policy -->|Read through Worker binding| R2[(Private R2 bucket)]
    Import[Bundle registration command] -->|Publish content and search data| R2
```

1. A maintainer registers an OKF 0.2 bundle from a directory or config. Registration reads Markdown and frontmatter, excludes `index.md` and `log.md` from the concepts, and publishes content and full-text search data to R2. The nine bundled fixtures are the initial corpus.
2. The sales interface shows eligible bundles with their description, owner, size, and freshness. A user selects bundles for their OpenCode session without editing agent config, running a command, or restarting OpenCode.
3. The Worker serves bundle discovery, full-text search, opening a concept by ID, and following relative links. Concepts use a bundle ID and a path without `.md` so citations can point to the source.
4. The OpenCode skill pulls evidence through MCP and uses concept citations to produce the bid presentation, internal bid note, and source map.

### Access control

Keep policy rules in data keyed by identity or role, bundle, and sensitivity. Resolve identity and selection on the server. Agent tools can retrieve content only when the policy permits it and the bundle is in the current selection. Discovery may show eligible-and-unselected bundles so the user can add them.

Apply the same policy to search, direct reads, and link navigation before exposing titles, counts, snippets, links, or content. Search only over concepts eligible for the request so restricted content cannot affect ranking. Keep R2 private and behind the Worker for consumer access. Record per-session allowed and denied concept access with decision reasons, and restrict audit log access to authorized reviewers.

## Proposed workspace layout

| Path                            | Responsibility                                                    |
| ------------------------------- | ----------------------------------------------------------------- |
| `apps/platform/`                | Worker entry point, sales interface, and MCP transport            |
| `packages/knowledge/`           | OKF parsing, search, concept lookup, and access policy evaluation |
| `packages/ingest/`              | Bundle registration and publication                               |
| `alchemy.run.ts`                | Cloudflare stack entry point                                      |
| `vendor/proposal-intelligence/` | Git submodule with read-only challenge materials and seed bundles |

Keep platform entry points thin. Use Effect to supply storage dependencies at the Worker boundary and test dependencies in Vitest. Bun installs dependencies and runs repo scripts. Deployed application code runs in the Cloudflare Workers runtime.

## Proposed root scripts

| Command         | Purpose                              |
| --------------- | ------------------------------------ |
| `bun install`   | Install workspace dependencies       |
| `bun run check` | Type-check the TypeScript workspaces |
| `bun run fmt`   | Apply the repository formatter       |
| `bun run lint`  | Run Oxlint across the workspaces     |
| `bun run test`  | Run Vitest in single-run mode        |

Cover bundle parsing, retrieval, and policy decisions with Vitest. Exercise the Worker with both account personas across search, direct reads, and link navigation. Verify that changing the bundle selection takes effect on the next tool call.

## Deployment

Alchemy owns the Worker and bucket lifecycle and wires the native R2 binding to the Worker. Keep deployment credentials and runtime secrets outside the repository. Validate the first deployment by registering a fixture bundle and reading an allowed concept through MCP. [Alchemy Workers](https://alchemy.run/cloudflare/compute/workers/) · [Alchemy R2](https://alchemy.run/cloudflare/data/r2/)

## Open decisions

- Pick the formatter behind `fmt` and pin compatible tool versions when scaffolding the workspace.
- Choose how users sign in to the sales interface and how OpenCode obtains an agent session without an admin issuing it (an OAuth 2.1 authorization server per the MCP authorization spec). Admin sign-in and bearer-token sessions for MCP are in place; see [`packages/auth`](../packages/auth/README.md).
- Choose how the local OpenCode session receives updated bundle selections.
- Choose the full-text search implementation and how the platform persists session selections and access logs.
