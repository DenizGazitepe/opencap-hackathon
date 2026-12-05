import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Order from "effect/Order";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";

const Concept = Schema.Struct({
	id: Schema.String,
	bundleId: Schema.String,
	markdown: Schema.String,
});
export type EvidenceConcept = typeof Concept.Type;

const Evidence = Tool.make("retrieve_proposal_evidence", {
	description:
		"Search configured knowledge bundles by requirement topic, within the current chooser selection. Returns full Markdown, concept IDs for citations, and topics without evidence.",
	parameters: Schema.Struct({
		topics: Schema.Array(Schema.String.check(Schema.isMaxLength(200)))
			.check(Schema.isMinLength(1), Schema.isMaxLength(10))
			.annotate({ description: "Short keyword phrases, one per requirement." }),
		bundleIds: Schema.optionalKey(Schema.Array(Schema.String)).annotate({
			description: "Optional further limit to these bundle IDs.",
		}),
	}),
	success: Schema.Struct({
		bundleIds: Schema.Array(Schema.String),
		concepts: Schema.Array(Concept),
		uncoveredTopics: Schema.Array(Schema.String),
	}),
})
	.annotate(Tool.Readonly, true)
	.annotate(Tool.OpenWorld, false);

const EvidenceToolkit = Toolkit.make(Evidence);

// Match the registered OKF object layout used by the platform storage service.
export function r2ConceptPath(path: string) {
	const [group, name, ...fileParts] = path.split("/");
	const file = fileParts.join("/");
	if (
		(group !== "account" && group !== "portfolio") ||
		!name ||
		!file.endsWith(".md") ||
		file === "log.md" ||
		fileParts.at(-1) === "index.md" ||
		[name, ...fileParts].some((part) => !part || part === "." || part === "..")
	) {
		return undefined;
	}
	return { bundleId: `${group}/${name}`, id: path.slice(0, -3) };
}

function words(text: string) {
	return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function makeEvidence(
	conceptFiles: ReadonlyArray<EvidenceConcept>,
	selection: Ref.Ref<ReadonlySet<string> | undefined>,
) {
	const concepts = conceptFiles.map((concept) => ({
		concept,
		terms: new Set(words(`${concept.id} ${concept.markdown}`)),
	}));

	const handlers = EvidenceToolkit.toLayer({
		retrieve_proposal_evidence: ({ topics, bundleIds }) =>
			Effect.map(Ref.get(selection), (scope) => {
				const allowed = bundleIds === undefined ? undefined : new Set(bundleIds);
				const eligible = concepts.filter(
					({ concept }) =>
						(scope?.has(concept.bundleId) ?? true) &&
						(allowed?.has(concept.bundleId) ?? true),
				);
				const selected = new Map<string, typeof Concept.Type>();
				const uncoveredTopics = [];

				for (const topic of topics) {
					const query = [...new Set(words(topic))];
					const matches = eligible
						.values()
						.map(({ concept, terms }) => ({
							concept,
							score: query.filter((term) => terms.has(term)).length,
						}))
						.filter(({ score }) => score > 0)
						.toArray()
						.toSorted(
							(a, b) => b.score - a.score || Order.String(a.concept.id, b.concept.id),
						)
						.slice(0, 3);

					if (matches.length === 0) uncoveredTopics.push(topic);
					for (const { concept } of matches) selected.set(concept.id, concept);
				}

				const results = [...selected.values()];
				return {
					bundleIds: [...new Set(results.map((concept) => concept.bundleId))],
					concepts: results,
					uncoveredTopics,
				};
			}),
	});

	return McpServer.toolkit(EvidenceToolkit).pipe(Layer.provide(handlers));
}
