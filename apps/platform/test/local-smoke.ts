/* oxlint-disable effect/noGlobals, effect/noAsyncFunction -- Bun smoke check entry point. */
// @effect-diagnostics strictEffectProvide:off -- This script is the standalone smoke check entry point.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import * as BunServices from "@effect/platform-bun/BunServices";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Schema from "effect/Schema";
import * as McpClient from "effect/ai/McpClient";
import * as McpProtocol from "effect/ai/McpProtocol";
import type { CallToolResult } from "effect/ai/McpSchema";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as ChildProcess from "effect/process/ChildProcess";

const desktop = Bun.argv.includes("--stdio");
const r2 = Bun.argv.includes("--r2");
const remoteUrl = Bun.env["MCP_SMOKE_URL"];
const remoteToken = Bun.env["MCP_SMOKE_TOKEN"];
const expectedConcept = Bun.env["MCP_SMOKE_CONCEPT"];
const topic = Bun.env["MCP_SMOKE_TOPIC"];
const markdownFile = Bun.env["MCP_SMOKE_MARKDOWN_FILE"];
const url = remoteUrl ?? `http://127.0.0.1:${Bun.env["LOCAL_MCP_PORT"] ?? "4718"}/mcp`;
assert.ok(
	desktop || !remoteToken || new URL(url).protocol === "https:",
	"MCP_SMOKE_TOKEN requires an HTTPS endpoint.",
);
const recoveryBundle = r2 ? "portfolio/cloud-delivery" : "cloud-delivery";
const pricingBundle = r2 ? "portfolio/commercial" : "commercial";
const clientInfo = {
	name: "opencap-local-smoke",
	version: "0.0.0",
};
const decodeConcepts = Schema.decodeUnknownOption(
	Schema.Struct({
		concepts: Schema.Array(Schema.Struct({ id: Schema.String, markdown: Schema.String })),
	}),
);
const digest = (markdown: string) => Bun.CryptoHasher.hash("sha256", markdown, "hex");
const decodeBundlePicks = Schema.decodeUnknownOption(
	Schema.Struct({
		bundles: Schema.Array(
			Schema.Struct({ id: Schema.String, picked: Schema.Boolean, concepts: Schema.Number }),
		),
	}),
);
const clientLayer = desktop
	? McpClient.layerStdio({
			...clientInfo,
			protocol: McpProtocol.v2025_11_25,
			command: ChildProcess.make(
				process.execPath,
				[fileURLToPath(new URL("../src/local/stdio.ts", import.meta.url))],
				{ forceKillAfter: "5 seconds" },
			),
		}).pipe(Layer.provide(BunServices.layer))
	: McpClient.layerHttp({
			...clientInfo,
			protocol: McpProtocol.v2026_07_28,
			extensions: { skills: true },
			url,
			headers: remoteToken ? { authorization: `Bearer ${remoteToken}` } : undefined,
		}).pipe(Layer.provide(FetchHttpClient.layer));

const smoke = Effect.gen(function* () {
	const client = yield* McpClient.McpClient;
	const tools = yield* client.listTools();
	const choose = tools.find((tool) => tool.name === "choose_knowledge");
	const confirm = tools.find((tool) => tool.name === "confirm_knowledge");
	assert.ok(choose && confirm, "The local MCP server must expose both bundle chooser tools.");
	const viewUri = "ui://opencap/choose-knowledge.html";
	assert.deepEqual(choose["_meta"]?.["ui"], { resourceUri: viewUri });
	assert.equal(choose["_meta"]?.["openai/outputTemplate"], viewUri);
	assert.deepEqual(choose["_meta"]?.["openai/ui"], { preferredModelDisplayMode: "inline" });
	const view = yield* client.readResource({ uri: viewUri });
	const rendered = view.contents[0];
	assert.equal(rendered?.mimeType, "text/html;profile=mcp-app");
	assert.ok("text" in rendered, "The chooser resource must contain HTML text.");
	assert.deepEqual(rendered["_meta"]?.["ui"], {
		csp: { connectDomains: [], resourceDomains: [] },
	});
	assert.match(rendered.text, /ui\/initialize/);
	assert.doesNotMatch(rendered.text, /startCountdown/);
	console.log("PASS: Discovered and loaded the bundle chooser MCP App resource.");
	if (desktop) {
		const skillTool = tools.find((tool) => tool.name === "read_proposal_skill");
		assert.ok(skillTool);
		for (const name of [
			"draft-rfp-response",
			"recommend-bid-strategy",
			"select-knowledge-bundles",
		]) {
			const result: CallToolResult = yield* client.callTool({
				tool: skillTool,
				arguments: { name },
			});
			const source = new URL(`../skills/${name}/SKILL.md`, import.meta.url);
			const expected = yield* Effect.promise(() => Bun.file(source).text());
			const content = result.content[0];
			assert.equal(content?.type === "text" ? content.text : undefined, expected);
		}
		console.log("PASS: Read all three proposal skills through a desktop-compatible MCP tool.");
	} else {
		const skills = yield* client.listSkills();
		assert.deepEqual(skills.map((skill) => skill.frontmatter.name).toSorted(), [
			"draft-rfp-response",
			"recommend-bid-strategy",
			"select-knowledge-bundles",
		]);

		for (const skill of skills) {
			const result = yield* client.readSkillResource({ skill, uri: skill.uri });
			const source = new URL(`../skills/${skill.frontmatter.name}/SKILL.md`, import.meta.url);
			const expected = yield* Effect.promise(() => Bun.file(source).text());
			const content = result.contents[0];
			assert.equal(content && "text" in content ? content.text : undefined, expected);
		}
		console.log("PASS: Discovered and read all three proposal skills over MCP.");
	}

	const evidenceTool = tools.find((tool) => tool.name === "retrieve_proposal_evidence");
	assert.ok(evidenceTool, "The local MCP server must expose retrieve_proposal_evidence.");
	if (expectedConcept || topic || markdownFile) {
		assert.ok(
			expectedConcept && topic && markdownFile,
			"Set MCP_SMOKE_CONCEPT, MCP_SMOKE_TOPIC and MCP_SMOKE_MARKDOWN_FILE together.",
		);
		const result = yield* client.callTool({
			tool: evidenceTool,
			arguments: { topics: [topic] },
		});
		const decoded = decodeConcepts(result.structuredContent);
		assert.ok(Option.isSome(decoded), "The MCP evidence tool must return concepts.");
		const match = decoded.value.concepts.find((concept) => concept.id === expectedConcept);
		assert.ok(match, `Missing Markdown for ${expectedConcept}.`);
		const expected = yield* Effect.promise(() => Bun.file(markdownFile).text());
		assert.equal(
			digest(match.markdown),
			digest(expected),
			`Markdown differs for ${expectedConcept}.`,
		);
		console.log(`PASS: MCP returned the expected Markdown for ${expectedConcept}.`);
		return;
	}
	const task = "Review recovery and pricing";
	const picks = [
		{ bundle: recoveryBundle, reason: "Backup recovery" },
		{ bundle: pricingBundle, reason: "Migration pricing" },
	];
	const choice = yield* client.callTool({ tool: choose, arguments: { task, picks } });
	const decoded = decodeBundlePicks(choice.structuredContent);
	assert.ok(Option.isSome(decoded), "The chooser must return its initial bundle picks.");
	assert.deepEqual(
		decoded.value.bundles
			.filter((bundle) => bundle.picked)
			.toSorted((a, b) => Order.String(a.id, b.id)),
		[
			{ id: recoveryBundle, picked: true, concepts: 1 },
			{ id: pricingBundle, picked: true, concepts: 1 },
		],
	);
	const source = new URL("../local-data/bundles/cloud-delivery/recovery.md", import.meta.url);
	const expected = yield* Effect.promise(() => Bun.file(source).text());
	const pricingSource = new URL("../local-data/bundles/commercial/pricing.md", import.meta.url);
	const pricing = yield* Effect.promise(() => Bun.file(pricingSource).text());
	const evidence = yield* client.callTool({
		tool: evidenceTool,
		arguments: { topics: ["recovery", "pricing"] },
	});
	assert.deepEqual(evidence.structuredContent, {
		bundleIds: [recoveryBundle, pricingBundle],
		concepts: [
			{ id: `${recoveryBundle}/recovery`, bundleId: recoveryBundle, markdown: expected },
			{ id: `${pricingBundle}/pricing`, bundleId: pricingBundle, markdown: pricing },
		],
		uncoveredTopics: [],
	});
	console.log("PASS: Selected two bundles and retrieved full Markdown with concept IDs.");

	const gap = yield* client.callTool({
		tool: evidenceTool,
		arguments: { topics: ["recovery"], bundleIds: [pricingBundle] },
	});
	assert.deepEqual(gap.structuredContent, {
		bundleIds: [],
		concepts: [],
		uncoveredTopics: ["recovery"],
	});
	console.log("PASS: An explicit bundle limit excludes other bundles and reports the gap.");

	const confirmed = yield* client.callTool({
		tool: confirm,
		arguments: { bundles: [pricingBundle, "unknown-bundle"] },
	});
	assert.equal(confirmed.isError, false);
	assert.deepEqual(confirmed.structuredContent, {
		selected: [pricingBundle],
		rejected: ["unknown-bundle"],
		effective: [pricingBundle],
	});
	const rejected = yield* client.callTool({
		tool: choose,
		arguments: { task, picks: [{ bundle: "unknown-bundle", reason: "Unavailable" }] },
	});
	const retained = Option.getOrThrow(decodeBundlePicks(rejected.structuredContent));
	assert.deepEqual(
		retained.bundles.filter((bundle) => bundle.picked).map((bundle) => bundle.id),
		[pricingBundle],
	);
	const scoped = yield* client.callTool({
		tool: evidenceTool,
		arguments: { topics: ["recovery", "pricing"], bundleIds: [recoveryBundle, pricingBundle] },
	});
	assert.deepEqual(scoped.structuredContent, {
		bundleIds: [pricingBundle],
		concepts: [{ id: `${pricingBundle}/pricing`, bundleId: pricingBundle, markdown: pricing }],
		uncoveredTopics: ["recovery"],
	});
	const cleared = yield* client.callTool({ tool: confirm, arguments: { bundles: [] } });
	assert.deepEqual(cleared.structuredContent, {
		selected: [],
		rejected: [],
		effective: [recoveryBundle, pricingBundle].toSorted(),
	});
	const reset = yield* client.callTool({ tool: choose, arguments: { task, picks: [] } });
	const resetPicks = Option.getOrThrow(decodeBundlePicks(reset.structuredContent));
	assert.deepEqual(
		resetPicks.bundles
			.filter((bundle) => bundle.picked)
			.map((bundle) => bundle.id)
			.toSorted(),
		[recoveryBundle, pricingBundle].toSorted(),
	);
	const restored = yield* client.callTool({
		tool: evidenceTool,
		arguments: { topics: ["recovery", "pricing"] },
	});
	assert.deepEqual(restored.structuredContent, evidence.structuredContent);
	console.log(
		"PASS: Confirmation reports accepted and rejected IDs, and clearing restores all bundles.",
	);
}).pipe(Effect.provide(clientLayer), Effect.timeout("15 seconds"));

await Effect.runPromise(smoke).catch((error: unknown) => {
	console.error(
		desktop
			? "Local MCP desktop transport check failed."
			: `MCP HTTP check failed at ${new URL(url).origin}.`,
	);
	console.error(error);
	process.exitCode = 1;
});
