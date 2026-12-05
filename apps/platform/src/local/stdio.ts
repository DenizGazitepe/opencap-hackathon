/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- Bun stdio entry point. */
import * as BunRuntime from "@effect/platform-bun/BunRuntime";
import * as BunStdio from "@effect/platform-bun/BunStdio";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as McpProtocol from "effect/ai/McpProtocol";
import * as McpServer from "effect/ai/McpServer";
import { HelloHandlers, HelloToolkit } from "../mcp/Hello.ts";
import { proposalInstructions, ProposalSkills } from "../mcp/ProposalSkills.ts";
import { SkillReader } from "../mcp/SkillReader.ts";
import { loadConfiguredConcepts } from "./Evidence.ts";
import { makeLocalKnowledge } from "./Knowledge.ts";

const { concepts } = await loadConfiguredConcepts(Bun.env);
const knowledge = await Effect.runPromise(makeLocalKnowledge(concepts));
const server = McpServer.layerStdio({
	name: "opencap-local",
	version: "0.0.0",
	instructions: proposalInstructions,
	protocols: [
		McpProtocol.v2026_07_28,
		McpProtocol.v2025_11_25,
		McpProtocol.v2025_06_18,
		McpProtocol.v2025_03_26,
		McpProtocol.v2024_11_05,
	],
	onStdinEnd: "interrupt",
	registrations: Layer.mergeAll(
		McpServer.toolkit(HelloToolkit).pipe(Layer.provide(HelloHandlers)),
		ProposalSkills,
		SkillReader,
		knowledge,
	),
}).pipe(Layer.provide(BunStdio.layer));

BunRuntime.runMain(Layer.launch(server));
