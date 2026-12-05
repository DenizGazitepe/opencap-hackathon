import { Auth } from "@opencap/auth";
import * as Layer from "effect/Layer";
import * as HttpServer from "effect/http/HttpServer";
import { ApiLive } from "./api/ApiLive.ts";
import { McpLive } from "./mcp/McpLive.ts";

/** Every route of the platform: the admin API under `/api` and MCP at `/mcp`. Needs `Db`. */
export const AppLive = Layer.mergeAll(McpLive, ApiLive).pipe(
	Layer.provide(Auth.layer),
	// HttpApi asks for file and ETag services it uses only for files, which the API never serves.
	Layer.provide(HttpServer.layerServices),
);
