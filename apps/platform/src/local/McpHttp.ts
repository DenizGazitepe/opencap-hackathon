import * as Layer from "effect/Layer";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as McpServer from "effect/ai/McpServer";
import { HelloHandlers, HelloToolkit } from "../mcp/Hello.ts";
import { proposalInstructions, ProposalSkills } from "../mcp/ProposalSkills.ts";
import { SkillReader } from "../mcp/SkillReader.ts";

export const makeLocalMcpHttp = (evidence: Layer.Layer<never, never, McpServer.McpServer>) =>
	McpServer.layerHttpRequestScoped({
		name: "opencap-platform",
		version: "0.0.0",
		instructions: proposalInstructions,
		path: "/mcp",
		protocols: [McpProtocol.v2026_07_28],
		registrations: Layer.mergeAll(
			McpServer.toolkit(HelloToolkit).pipe(Layer.provide(HelloHandlers)),
			ProposalSkills,
			SkillReader,
			evidence,
		),
	});
