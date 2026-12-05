import { CurrentSession } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { Knowledge } from "../knowledge/Knowledge.ts";

const ConceptId = Schema.String.annotate({
	description:
		"Concept ID: bundle ID plus path without .md, e.g. 'portfolio/sap/items/rise-path'",
});

const LinkedConcept = Schema.Struct({
	id: Schema.String,
	title: Schema.String,
	type: Schema.NullOr(Schema.String),
	description: Schema.NullOr(Schema.String),
	label: Schema.NullOr(Schema.String),
});

const ListBundles = Tool.make("list_bundles", {
	description:
		"Lists the registered knowledge bundles with description, owner, freshness, your access level " +
		"(full, or only some sensitivity levels, or none), how many concepts you may read, and whether " +
		"the bundle is in this session's selection.",
	parameters: Tool.EmptyParams,
	success: Schema.Array(
		Schema.Struct({
			id: Schema.String,
			group: Schema.String,
			title: Schema.String,
			description: Schema.String,
			ownerTeam: Schema.NullOr(Schema.String),
			access: Schema.String,
			readableConcepts: Schema.Finite,
			selected: Schema.Boolean,
			updatedAt: Schema.String,
		}),
	),
	dependencies: [CurrentSession],
});

const SearchConcepts = Tool.make("search_concepts", {
	description:
		"Full-text search over the bodies, titles, descriptions and tags of the concepts you may read, " +
		"within this session's selected bundles (all readable bundles when nothing is selected). " +
		"Use short topic queries, one per requirement; put exact phrases in double quotes. " +
		"Returns concept IDs with a snippet; open a concept with read_concept before relying on it.",
	parameters: Schema.Struct({
		query: Schema.String.annotate({
			description: "Words or \"exact phrases\", e.g. 'HANA migration fixed price'",
		}),
		bundles: Schema.optional(
			Schema.Array(Schema.String).annotate({
				description: "Optional: limit the search to these bundle IDs",
			}),
		),
		limit: Schema.optional(
			Schema.Finite.annotate({ description: "Maximum results, 1 to 30, default 10" }),
		),
	}),
	success: Schema.Struct({
		scope: Schema.Array(Schema.String),
		notes: Schema.Array(Schema.String),
		results: Schema.Array(
			Schema.Struct({
				id: Schema.String,
				bundle: Schema.String,
				title: Schema.String,
				type: Schema.NullOr(Schema.String),
				description: Schema.NullOr(Schema.String),
				sensitivity: Schema.String,
				snippet: Schema.String,
			}),
		),
	}),
	dependencies: [CurrentSession],
});

const ReadConcept = Tool.make("read_concept", {
	description:
		"Opens one concept by its ID (or an old path from its aliases): full frontmatter (type, sensitivity, " +
		"maturity, status, owner, sources, ...), the Markdown body, and the concepts it links to that you may " +
		"read. Links to concepts you may not read are replaced by '[link withheld]'.",
	parameters: Schema.Struct({ id: ConceptId }),
	success: Schema.Struct({
		id: Schema.String,
		bundle: Schema.String,
		path: Schema.String,
		type: Schema.NullOr(Schema.String),
		title: Schema.String,
		description: Schema.NullOr(Schema.String),
		sensitivity: Schema.String,
		tags: Schema.Array(Schema.String),
		frontmatter: Schema.JsonObject,
		body: Schema.String,
		links: Schema.Array(LinkedConcept),
		withheldLinks: Schema.Finite,
	}),
	failure: Schema.String,
	dependencies: [CurrentSession],
});

const FollowLinks = Tool.make("follow_links", {
	description:
		"Lists the concepts a concept links to (outgoing) or that link to it (incoming), limited to concepts " +
		"you may read.",
	parameters: Schema.Struct({
		id: ConceptId,
		direction: Schema.optional(Schema.Literals(["outgoing", "incoming"])),
	}),
	success: Schema.Struct({ concept: Schema.String, links: Schema.Array(LinkedConcept) }),
	failure: Schema.String,
	dependencies: [CurrentSession],
});

const AccessLog = Tool.make("access_log", {
	description:
		"Shows this session's access log: which concepts were used, which requests were denied and why. " +
		"Denied entries never show the concept.",
	parameters: Schema.Struct({
		limit: Schema.optional(Schema.Finite.annotate({ description: "Entries, default 100" })),
	}),
	success: Schema.Array(
		Schema.Struct({
			at: Schema.String,
			action: Schema.String,
			decision: Schema.String,
			bundle: Schema.NullOr(Schema.String),
			concept: Schema.NullOr(Schema.String),
			query: Schema.NullOr(Schema.String),
			reason: Schema.String,
		}),
	),
	dependencies: [CurrentSession],
});

export const KnowledgeToolkit = Toolkit.make(
	ListBundles,
	SearchConcepts,
	ReadConcept,
	FollowLinks,
	AccessLog,
);

export const KnowledgeHandlers = KnowledgeToolkit.toLayer(
	Effect.gen(function* () {
		const knowledge = yield* Knowledge;
		return {
			list_bundles: () => Effect.flatMap(CurrentSession, knowledge.catalog),
			search_concepts: (input) =>
				Effect.flatMap(CurrentSession, (session) => knowledge.search(session, input)),
			read_concept: ({ id }) =>
				Effect.flatMap(CurrentSession, (session) => knowledge.open(session, id)),
			follow_links: ({ id, direction }) =>
				Effect.flatMap(CurrentSession, (session) =>
					knowledge.links(session, id, direction ?? "outgoing"),
				),
			access_log: ({ limit }) =>
				Effect.flatMap(CurrentSession, (session) =>
					knowledge.sessionLog(session, limit ?? 100),
				),
		};
	}),
);

export const KnowledgeToolsLive = McpServer.toolkit(KnowledgeToolkit).pipe(
	Layer.provide(KnowledgeHandlers),
	Layer.provide(Knowledge.layer),
);
