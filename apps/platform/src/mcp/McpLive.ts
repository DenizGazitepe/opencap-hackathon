import * as Layer from "effect/Layer";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as McpServer from "effect/ai/McpServer";
import { HelloHandlers, HelloToolkit } from "./Hello.ts";
import { ProposalSkills } from "./ProposalSkills.ts";

/**
 * The MCP endpoint at `/mcp`. Workers give no long-lived process, so each POST
 * runs its own server, which needs the sessionless 2026-07-28 protocol.
 */
export const McpLive = McpServer.layerHttpRequestScoped({
	name: "opencap-platform",
	version: "0.0.0",
	path: "/mcp",
	protocols: [McpProtocol.v2026_07_28],
	registrations: Layer.mergeAll(
		McpServer.toolkit(HelloToolkit).pipe(Layer.provide(HelloHandlers)),
		ProposalSkills,
	),
});
