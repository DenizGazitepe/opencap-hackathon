import { CurrentSession } from "@opencap/auth";
import { claimKinds, draftAudiences, draftFormats, stepStatuses } from "@opencap/db";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { Knowledge } from "../knowledge/Knowledge.ts";
import { Workspace } from "../proposal/Workspace.ts";

const Check = Schema.Struct({
	unverified: Schema.Array(Schema.String),
	confidentialInCustomerDraft: Schema.Array(Schema.String),
	gaps: Schema.Array(Schema.String),
});

const GatherEvidence = Tool.make("gather_evidence", {
	description:
		"Retrieves evidence for many requirements or topics in ONE call: runs a search per topic within " +
		"this session's selected bundles, then opens the best concepts (round-robin over the topics) and " +
		"returns their bodies, shortened. Use it instead of many search_concepts/read_concept calls. Send " +
		"every RfP requirement plus the account, delivery, operations and commercial topics at once. Open a " +
		"concept with read_concept only when its shortened body is not enough.",
	parameters: Schema.Struct({
		topics: Schema.Array(
			Schema.Struct({
				id: Schema.String.annotate({
					description: "Requirement ID or topic label, e.g. 'R3' or 'commercial'",
				}),
				query: Schema.String.annotate({
					description: "Short search query, e.g. 'cut-over downtime rehearsal fallback'",
				}),
			}),
		).annotate({ description: "Up to 30 topics" }),
		bundles: Schema.optional(
			Schema.Array(Schema.String).annotate({
				description: "Optional: limit the search to these bundle IDs",
			}),
		),
		perTopic: Schema.optional(
			Schema.Finite.annotate({ description: "Search hits per topic, 1 to 8, default 4" }),
		),
		open: Schema.optional(
			Schema.Finite.annotate({
				description: "How many concepts to open in total, 0 to 24, default 12",
			}),
		),
	}),
	success: Schema.Struct({
		scope: Schema.Array(Schema.String),
		notes: Schema.Array(Schema.String),
		topics: Schema.Array(
			Schema.Struct({
				id: Schema.String,
				query: Schema.String,
				hits: Schema.Array(
					Schema.Struct({
						id: Schema.String,
						bundle: Schema.String,
						title: Schema.String,
						sensitivity: Schema.String,
						snippet: Schema.String,
					}),
				),
			}),
		),
		concepts: Schema.Array(
			Schema.Struct({
				id: Schema.String,
				bundle: Schema.String,
				title: Schema.String,
				type: Schema.NullOr(Schema.String),
				description: Schema.NullOr(Schema.String),
				sensitivity: Schema.String,
				maturity: Schema.NullOr(Schema.String),
				status: Schema.NullOr(Schema.String),
				body: Schema.String,
				truncated: Schema.Boolean,
			}),
		),
	}),
	dependencies: [CurrentSession],
});

const ReportStep = Tool.make("report_step", {
	description:
		"Reports what you are doing to the user's workspace view, which shows the steps live. Call it when " +
		"a step starts (status 'running') and when it ends ('done', 'skipped' or 'failed'), in the same turn " +
		"as the step's other tool calls so it costs no extra round trip. Reuse the same id to update a step.",
	parameters: Schema.Struct({
		id: Schema.String.annotate({ description: "Stable step id, e.g. 'evidence'" }),
		label: Schema.String.annotate({
			description: "Short label in the user's language, e.g. 'Evidenz sammeln'",
		}),
		status: Schema.Literals(stepStatuses),
		detail: Schema.optional(
			Schema.String.annotate({ description: "One short line, e.g. '11 Anforderungen'" }),
		),
	}),
	success: Schema.String,
	dependencies: [CurrentSession],
});

const SaveDraft = Tool.make("save_draft", {
	description:
		"Saves a draft (e.g. the customer bid presentation or the internal bid note) to this session's " +
		"workspace, where the user opens it. List every material claim with the concept IDs it rests on: the " +
		"platform then writes the internal source map itself (draft 'source-map') and checks each claim " +
		"against this session's access log. Fix what the returned check reports, then save again.",
	parameters: Schema.Struct({
		name: Schema.String.annotate({
			description: "Lowercase, hyphens, e.g. 'bid-presentation' or 'bid-note'",
		}),
		title: Schema.String,
		format: Schema.Literals(draftFormats),
		audience: Schema.Literals(draftAudiences).annotate({
			description: "'customer' for anything the customer will see, else 'internal'",
		}),
		content: Schema.String.annotate({
			description: "The complete, self-contained HTML document or Markdown text",
		}),
		claims: Schema.optional(
			Schema.Array(
				Schema.Struct({
					id: Schema.String.annotate({
						description: "Claim ID as shown in the draft, e.g. 'C07'",
					}),
					requirement: Schema.optional(
						Schema.String.annotate({ description: "Requirement ID, e.g. 'R3'" }),
					),
					statement: Schema.String.annotate({ description: "The claim, one sentence" }),
					kind: Schema.Literals(claimKinds),
					concepts: Schema.Array(Schema.String).annotate({
						description:
							"Concept IDs that support the claim; empty for RfP statements and recommendations",
					}),
				}),
			),
		),
	}),
	success: Schema.Struct({
		name: Schema.String,
		saved: Schema.Boolean,
		sourceMap: Schema.NullOr(Schema.String),
		check: Check,
	}),
	failure: Schema.String,
	dependencies: [CurrentSession],
});

const ReadDraft = Tool.make("read_draft", {
	description:
		"Reads a draft of this session's workspace, including the platform's 'source-map'.",
	parameters: Schema.Struct({ name: Schema.String }),
	success: Schema.Struct({
		name: Schema.String,
		title: Schema.String,
		format: Schema.Literals(draftFormats),
		audience: Schema.Literals(draftAudiences),
		content: Schema.String,
	}),
	failure: Schema.String,
	dependencies: [CurrentSession],
});

const SessionActivity = Tool.make("session_activity", {
	description:
		"This session's workspace at a glance: selected bundles, reported steps, saved drafts, searches, " +
		"opened concepts and the number of denied requests. The workspace view polls it.",
	parameters: Tool.EmptyParams,
	success: Schema.Struct({
		selection: Schema.Array(Schema.String),
		steps: Schema.Array(
			Schema.Struct({
				id: Schema.String,
				label: Schema.String,
				status: Schema.Literals(stepStatuses),
				detail: Schema.NullOr(Schema.String),
				updatedAt: Schema.String,
			}),
		),
		drafts: Schema.Array(
			Schema.Struct({
				name: Schema.String,
				title: Schema.String,
				format: Schema.Literals(draftFormats),
				audience: Schema.Literals(draftAudiences),
				claims: Schema.Finite,
				size: Schema.Finite,
				updatedAt: Schema.String,
			}),
		),
		searches: Schema.Array(
			Schema.Struct({ query: Schema.String, hits: Schema.Finite, at: Schema.String }),
		),
		opened: Schema.Array(
			Schema.Struct({
				id: Schema.String,
				bundle: Schema.NullOr(Schema.String),
				title: Schema.String,
				sensitivity: Schema.NullOr(Schema.String),
				at: Schema.String,
			}),
		),
		totals: Schema.Struct({
			searches: Schema.Finite,
			opened: Schema.Finite,
			denied: Schema.Finite,
		}),
		check: Schema.NullOr(Check),
	}),
	dependencies: [CurrentSession],
});

export const ProposalToolkit = Toolkit.make(
	GatherEvidence,
	ReportStep,
	SaveDraft,
	ReadDraft,
	SessionActivity,
);

export const ProposalHandlers = ProposalToolkit.toLayer(
	Effect.gen(function* () {
		const workspace = yield* Workspace;
		return {
			gather_evidence: (input) =>
				Effect.flatMap(CurrentSession, (session) =>
					workspace.gatherEvidence(session, input),
				),
			report_step: (step) =>
				Effect.flatMap(CurrentSession, (session) =>
					Effect.as(
						workspace.reportStep(session, step),
						`Step '${step.id}' is ${step.status}.`,
					),
				),
			save_draft: (draft) =>
				Effect.flatMap(CurrentSession, (session) =>
					workspace.saveDraft(session, {
						...draft,
						claims: (draft.claims ?? []).map((claim) => ({
							...claim,
							requirement: claim.requirement ?? null,
						})),
					}),
				),
			read_draft: ({ name }) =>
				Effect.flatMap(CurrentSession, (session) => workspace.readDraft(session, name)),
			session_activity: () => Effect.flatMap(CurrentSession, workspace.activity),
		};
	}),
);

export const ProposalToolsLive = McpServer.toolkit(ProposalToolkit).pipe(
	Layer.provide(ProposalHandlers),
	Layer.provide(Workspace.layer),
	Layer.provide(Knowledge.layer),
);
