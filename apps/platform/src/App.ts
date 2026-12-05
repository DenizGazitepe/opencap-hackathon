import { Auth } from "@opencap/auth";
import { Db } from "@opencap/db";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Scope from "effect/Scope";
import * as HttpRouter from "effect/http/HttpRouter";
import * as HttpServer from "effect/http/HttpServer";
import { ApiLive } from "./api/ApiLive.ts";
import { McpLive } from "./mcp/McpLive.ts";

/** Every route of the platform: the admin API under `/api` and MCP at `/mcp`. Needs `Db`. */
export const AppLive = Layer.mergeAll(McpLive, ApiLive).pipe(
	Layer.provide(Auth.layer),
	// HttpApi asks for file and ETag services it uses only for files, which the API never serves.
	Layer.provide(HttpServer.layerServices),
);

/**
 * The platform's `fetch` handler for a Worker, whose D1 binding exists only
 * while it handles an event. The first request reads the binding with
 * `database` and builds the router, which every later request reuses.
 *
 * The router is built in the context this runs in, not the first request's,
 * so nothing from that request (its body, its bearer token) stays in the
 * router. The scope it runs in keeps the router alive.
 */
export const makeFetch = Effect.fnUntraced(function* <E, R>(
	database: Effect.Effect<D1Database, E, R>,
) {
	const isolate = yield* Effect.context<Scope.Scope>();
	// oxlint-disable-next-line effect/noPerCallCacheConstruction -- the Worker calls this once, at startup
	const router = yield* Effect.cached(
		Effect.flatMap(database, (raw) =>
			HttpRouter.toHttpEffect(AppLive.pipe(Layer.provide(Db.layerD1(raw)))).pipe(
				Effect.updateContext<never, Scope.Scope>(() => isolate),
			),
		).pipe(
			// Reading the binding fails only outside an event, and the router
			// fails to build only on a stateful MCP protocol: both are bugs.
			Effect.orDie,
		),
	);
	return { fetch: Effect.flatten(router) };
});
