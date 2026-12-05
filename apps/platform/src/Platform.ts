import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Effect from "effect/Effect";
import * as HttpRouter from "effect/http/HttpRouter";
import { McpLive } from "./mcp/McpLive.ts";

export default class Platform extends Cloudflare.Worker<Platform>()(
	"Platform",
	{
		main: import.meta.url,
		compatibility: { date: "2026-12-03" },
	},
	Effect.gen(function* () {
		return {
			// Build the router and register the bundled skills once per isolate.
			fetch: yield* HttpRouter.toHttpEffect(McpLive).pipe(Effect.orDie),
		};
	}),
) {}
