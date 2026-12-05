/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError -- Bun server entry point. */
import * as HttpRouter from "effect/http/HttpRouter";
import * as Effect from "effect/Effect";
import { loadConfiguredConcepts } from "./Evidence.ts";
import { makeLocalKnowledge } from "./Knowledge.ts";
import { makeLocalMcpHttp } from "./McpHttp.ts";

const port = Number(Bun.env["LOCAL_MCP_PORT"] ?? "4718");
if (Bun.env["LOCAL_MCP_R2_BUCKET"] !== undefined) {
	throw new Error("Use the stdio MCP server for private R2 bundles.");
}
if (!Number.isInteger(port) || port < 0 || port > 65535) {
	throw new Error("LOCAL_MCP_PORT must be an integer between 0 and 65535.");
}

const { concepts, source } = await loadConfiguredConcepts(Bun.env);
const knowledge = await Effect.runPromise(makeLocalKnowledge(concepts));
const app = HttpRouter.toWebHandler(makeLocalMcpHttp(knowledge), { disableLogger: true });
const server = Bun.serve({
	hostname: "127.0.0.1",
	port,
	fetch(request, listener) {
		// Browser origins are checked by MCP. Restrict the Host header to the loopback address.
		if (request.headers.get("host") !== listener.url.host) {
			return new Response("Use the loopback address printed at startup.", { status: 403 });
		}
		return app.handler(request);
	},
});

async function stop() {
	await server.stop();
	await app.dispose();
}

process.once("SIGINT", stop);
process.once("SIGTERM", stop);
console.log(`Local MCP endpoint: ${new URL("/mcp", server.url).href}`);
console.log(`Markdown bundles: ${source}`);
