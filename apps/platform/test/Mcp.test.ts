import { assert, layer } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as McpClient from "effect/ai/McpClient";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as HttpRouter from "effect/http/HttpRouter";
import { McpLive } from "../src/mcp/McpLive.ts";

/** An MCP client that talks to `/mcp` over HTTP, served in memory by the platform router. */
const ClientLive = Layer.unwrap(
	Effect.gen(function* () {
		const app = yield* Effect.acquireRelease(
			Effect.sync(() => HttpRouter.toWebHandler(McpLive)),
			(handler) => Effect.promise(() => handler.dispose()),
		);
		const http = HttpClient.make((request, _url, signal) =>
			HttpClientRequest.toWeb(request, { signal }).pipe(
				Effect.flatMap((web) => Effect.promise(() => app.handler(web))),
				Effect.map((response) => HttpClientResponse.fromWeb(request, response)),
				Effect.orDie,
			),
		);
		return McpClient.layerHttp({
			name: "platform-test",
			version: "0.0.0",
			protocol: McpProtocol.v2026_07_28,
			url: "http://platform.test/mcp",
		}).pipe(Layer.provide(Layer.succeed(HttpClient.HttpClient, http)));
	}),
);

layer(ClientLive)("MCP endpoint", (it) => {
	it.effect("serves the hello tool over the sessionless MCP protocol", () =>
		Effect.gen(function* () {
			const client = yield* McpClient.McpClient;
			assert.strictEqual(client.protocolVersion, "2026-07-28");

			const tools = yield* client.listTools();
			assert.deepStrictEqual(
				tools.map((tool) => tool.name),
				["hello"],
			);

			const result = yield* client.callTool({ tool: tools[0]!, arguments: { name: "Ada" } });
			assert.deepStrictEqual(
				result.content.map((block) => (block.type === "text" ? block.text : block.type)),
				["Hello, Ada! The OpenCap platform is listening."],
			);
		}),
	);
});
