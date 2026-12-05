import { Auth } from "@opencap/auth";
import { Db } from "@opencap/db";
import { BundleService, type BundleStore } from "@opencap/storage";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Scope from "effect/Scope";
import * as HttpRouter from "effect/http/HttpRouter";
import * as HttpServer from "effect/http/HttpServer";
import { ApiLive } from "./api/ApiLive.ts";
import { McpLive } from "./mcp/McpLive.ts";
import { ViewRoutesLive } from "./view/ViewRoutes.ts";

const CorsLive = HttpRouter.cors({
	allowedOrigins: ["*"],
	allowedMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
	// The console's Effect HTTP client adds the `b3` and `traceparent` trace headers.
	allowedHeaders: ["Authorization", "Content-Type", "b3", "traceparent"],
});

/**
 * Every route of the platform: the admin API under `/api`, MCP at `/mcp` and
 * the inline view's read routes under `/view`. Needs `Db` and `BundleStore`.
 */
export const AppLive = Layer.mergeAll(McpLive, ApiLive, ViewRoutesLive, CorsLive).pipe(
	Layer.provide(BundleService.layer),
	Layer.provide(Auth.layer),
	// HttpApi asks for file and ETag services it uses only for files, which the API never serves.
	Layer.provide(HttpServer.layerServices),
);

/**
 * The platform's `fetch` handler for a Worker, whose D1 and R2 bindings exist
 * only while it handles an event. The first request reads the bindings and
 * builds the router, which every later request reuses.
 *
 * The router is built in the context this runs in, not the first request's,
 * so nothing from that request (its body, its bearer token) stays in the
 * router. The scope it runs in keeps the router alive.
 */
export const makeFetch = Effect.fnUntraced(function* <E1, R1, E2, R2>(
	database: Effect.Effect<D1Database, E1, R1>,
	bundleStore: Effect.Effect<Layer.Layer<BundleStore>, E2, R2>,
) {
	const isolate = yield* Effect.context<Scope.Scope>();
	// oxlint-disable-next-line effect/noPerCallCacheConstruction -- the Worker calls this once, at startup
	const router = yield* Effect.cached(
		Effect.all([database, bundleStore]).pipe(
			Effect.flatMap(([rawDb, storeLayer]) =>
				HttpRouter.toHttpEffect(
					AppLive.pipe(Layer.provide(Layer.merge(Db.layerD1(rawDb), storeLayer))),
				).pipe(Effect.updateContext<never, Scope.Scope>(() => isolate)),
			),
			// Reading the bindings fails only outside an event, and the router
			// fails to build only on a stateful MCP protocol: both are bugs.
			Effect.orDie,
		),
	);
	return { fetch: Effect.flatten(router) };
});
