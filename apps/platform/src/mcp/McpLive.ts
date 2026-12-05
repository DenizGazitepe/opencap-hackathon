import * as Layer from "effect/Layer";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as McpServer from "effect/ai/McpServer";
import { McpAuth } from "../auth/McpAuth.ts";
import { BundlesHandlers, BundlesToolkit } from "./Bundles.ts";
import { ChooseKnowledgeLive } from "./ChooseKnowledge.ts";
import { HelloHandlers, HelloToolkit } from "./Hello.ts";
import { Knowledge } from "../knowledge/Knowledge.ts";
import { KnowledgeToolsLive } from "./KnowledgeTools.ts";
import { proposalInstructions, ProposalSkills } from "./ProposalSkills.ts";
import { SkillReader } from "./SkillReader.ts";
import { ProposalToolsLive } from "./ProposalTools.ts";
import { WhoAmIHandlers, WhoAmIToolkit } from "./WhoAmI.ts";

/**
 * The MCP endpoint at `/mcp`. Workers give no long-lived process, so each POST
 * runs its own server, which needs the sessionless 2026-07-28 protocol.
 * `McpAuth` admits only requests with a live agent session token and gives
 * the tools that session as `CurrentSession`.
 */
export const McpLive = McpServer.layerHttpRequestScoped({
	name: "opencap-platform",
	version: "0.0.0",
	instructions: proposalInstructions,
	path: "/mcp",
	protocols: [McpProtocol.v2026_07_28],
	registrations: Layer.mergeAll(
		McpServer.toolkit(BundlesToolkit).pipe(
			Layer.provide(BundlesHandlers),
			Layer.provide(Knowledge.layer),
		),
		McpServer.toolkit(HelloToolkit).pipe(Layer.provide(HelloHandlers)),
		McpServer.toolkit(WhoAmIToolkit).pipe(Layer.provide(WhoAmIHandlers)),
		ProposalSkills,
		SkillReader,
		ChooseKnowledgeLive,
		KnowledgeToolsLive,
		ProposalToolsLive,
	),
}).pipe(Layer.provide(McpAuth.layer));
