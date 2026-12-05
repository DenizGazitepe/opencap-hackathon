---
name: alchemy
description: Use when writing or changing Alchemy v2 infrastructure in this repo, such as alchemy.run.ts, a Cloudflare Worker, a binding (R2, KV, D1, Queues, Durable Objects), or a website, or when running alchemy plan, dev, deploy or destroy.
---

# Alchemy v2 on Cloudflare

Alchemy v2 is Infrastructure-as-Effects: resources and the code that runs on them are one Effect program. It is in beta and changes quickly, so check the installed version instead of relying on memory or on Alchemy v1 (async/await) examples.

## Where to look

1. The docs index: https://alchemy.run/llms.txt (guides), https://alchemy.run/llms-full.txt (API reference). Fetch the page you need.
2. Installed source, which matches our version exactly:
    - `node_modules/alchemy/src`: `Stack`, `Output`, CLI.
    - `node_modules/@alchemy.run/cloudflare/src`: one folder per Cloudflare product (`Workers`, `R2`, `KV`, `D1`, `Queues`, `Website`, ...). `index.ts` lists the exports.
3. Examples: https://github.com/alchemy-run/alchemy/tree/main/examples (`cloudflare-*`, `monorepo-single-stack`).

## How this repo uses it

- One stack, `alchemy.run.ts` at the root, with `providers: Cloudflare.providers()` and `state: Cloudflare.state()`. Do not add a second stack unless the user asks.
- Each app in `apps/` exports its Worker as a class, and the stack `yield*`s it:

```ts
// apps/api/src/Api.ts
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Effect from "effect/Effect";
import * as HttpServerResponse from "effect/http/HttpServerResponse";

export default class Api extends Cloudflare.Worker<Api>()(
	"Api",
	{ main: import.meta.url },
	Effect.gen(function* () {
		return {
			fetch: Effect.succeed(HttpServerResponse.text("ok")),
		};
	}),
) {}
```

```ts
// alchemy.run.ts (program part)
Effect.gen(function* () {
	const api = yield* Api;
	return { apiUrl: api.url.as<string>() };
}),
```

- Pass one app's outputs to another (for example `api.url` into a website's `env`) inside the stack. Alchemy orders the deploys.
- Bind resources in the Worker's init effect, such as `yield* Cloudflare.R2.ReadWriteBucket(Bucket)`, and provide the matching binding layer (`Cloudflare.R2.ReadWriteBucketBinding`). The binding is added at deploy time and returns a typed client at runtime.
- `effect/http` and `effect/http-api` are marked unstable in Effect 4. They are allowed in `tsconfig.base.json` (`allowedUnstableApis`), so do not work around them.
- Adding a new app workspace: follow the `new-workspace` skill.

## Commands and safety

- State store bootstrap: `Cloudflare.state()` keeps state in a Worker named `alchemy-state-store` in the Cloudflare account. If that Worker is missing, every command that loads the stack, `plan` included, deploys it first without asking (outside CI; in CI it fails unless `--yes` is passed). It is created once per account and shared by the team. Before the first `plan` or `dev` on an account, ask the user whether the store exists or may be created.
- `bun run plan`: previews changes without applying them, once the state store exists.
- `bun run dev`: local dev with live reload. It still deploys cloud-only resources, so tell the user what it will create.
- `bun run deploy`, `bun run destroy`: change the live Cloudflare account. Run them only when the user asks.
- Credentials: locally `bunx alchemy profile edit --add Cloudflare` (the user does this; never ask for tokens in chat). In CI, `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
- If a command fails with "Provider 'Cloudflare' is not configured", the stack loaded fine and only credentials are missing.
- Local state lives in `.alchemy/` (gitignored). Never commit it.
