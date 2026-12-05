import { Auth, CurrentSession, type Principal } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { PlatformOrigin } from "../auth/McpAuth.ts";
import { Knowledge } from "../knowledge/Knowledge.ts";
import { chooseKnowledgeView } from "./ChooseKnowledgeView.ts";

/** The MCP Apps view Claude renders inline when `choose_knowledge` runs. */
export const VIEW_URI = "ui://opencap/choose-knowledge.html";
const VIEW_MIME_TYPE = "text/html;profile=mcp-app";

const Access = Schema.String.annotate({
	description: "full, none, or the readable sensitivity levels such as 'public'",
});

const describe = (principal: Principal): string =>
	[principal.name, principal.role, principal.teamId && `Team ${principal.teamId}`]
		.filter(Boolean)
		.join(" · ");

const BundleView = Schema.Struct({
	id: Schema.String,
	name: Schema.String,
	kind: Schema.String,
	concepts: Schema.Finite,
	access: Access,
	picked: Schema.Boolean,
	reason: Schema.optional(Schema.String),
});

const ChooseKnowledge = Tool.make("choose_knowledge", {
	description:
		"Selects the knowledge bundles for a task and shows them to the user inline. Call it once at the " +
		"start of any proposal or RfP task with the bundles that fit (list_bundles shows what exists). " +
		"Your picks become this session's selection at once, limited to bundles the user may read: do " +
		"not wait for the user, continue with the task. If the user changes the selection in the view, " +
		"you get a message; from then on use only the new selection.",
	parameters: Schema.Struct({
		task: Schema.String.annotate({
			description: "The task in a few words, e.g. 'Angebot Ferrostahl SAP-Betrieb'",
		}),
		picks: Schema.Array(
			Schema.Struct({
				bundle: Schema.String.annotate({ description: "Bundle ID, e.g. 'portfolio/sap'" }),
				reason: Schema.String.annotate({
					description: "Why it fits the task, one short phrase",
				}),
			}),
		),
	}),
	success: Schema.Struct({
		task: Schema.String,
		user: Schema.String,
		bundles: Schema.Array(BundleView),
		view: Schema.Struct({
			origin: Schema.String,
			token: Schema.String,
		}).annotate({
			description:
				"Where the inline view reads this session's activity directly, and its read-only token",
		}),
	}),
	dependencies: [CurrentSession, PlatformOrigin],
}).annotate(Tool.Meta, { ui: { resourceUri: VIEW_URI }, "ui/resourceUri": VIEW_URI });

const ConfirmKnowledge = Tool.make("confirm_knowledge", {
	description:
		"Replaces this session's bundle selection. The choose_knowledge view calls it when the user " +
		"changes the selection; call it yourself only when the user asks you to change it.",
	parameters: Schema.Struct({
		bundles: Schema.Array(Schema.String).annotate({
			description: "Bundle IDs the user kept or added",
		}),
	}),
	success: Schema.String,
	dependencies: [CurrentSession],
});

export const ChooseKnowledgeToolkit = Toolkit.make(ChooseKnowledge, ConfirmKnowledge);

export const ChooseKnowledgeHandlers = ChooseKnowledgeToolkit.toLayer(
	Effect.gen(function* () {
		const knowledge = yield* Knowledge;
		const auth = yield* Auth;
		return {
			choose_knowledge: ({ task, picks }) =>
				Effect.gen(function* () {
					const session = yield* CurrentSession;
					// The policy wins over the agent: a bundle the user may not read is never picked.
					const { selected } = yield* knowledge.select(
						session,
						picks.map((pick) => pick.bundle),
					);
					const catalog = yield* knowledge.catalog(session);
					// Hosts that do not relay the view's tool calls leave it this way to read the workspace.
					const token = yield* auth.issueViewToken(session);
					const origin = yield* PlatformOrigin;
					return {
						task,
						user: describe(session.principal),
						bundles: catalog.map((bundle) => {
							const pick = picks.find((p) => p.bundle === bundle.id);
							return {
								id: bundle.id,
								name: bundle.title,
								kind: bundle.group === "account" ? "Kunde" : "Portfolio",
								concepts: bundle.readableConcepts,
								access: bundle.access,
								picked: selected.includes(bundle.id),
								reason: pick?.reason,
							};
						}),
						view: { origin, token: Redacted.value(token) },
					};
				}),
			confirm_knowledge: ({ bundles }) =>
				Effect.gen(function* () {
					const session = yield* CurrentSession;
					const { selected, rejected } = yield* knowledge.select(session, bundles);
					return (
						`Selection saved: ${selected.join(", ") || "none"}.` +
						(rejected.length > 0
							? ` Not available to you or not registered: ${rejected.join(", ")}.`
							: "")
					);
				}),
		};
	}),
);

export const ChooseKnowledgeView = McpServer.resource({
	uri: VIEW_URI,
	name: "Choose knowledge",
	description: "Inline view to review the knowledge bundles the agent picked.",
	mimeType: VIEW_MIME_TYPE,
	// The view may call the platform's origin directly (MCP Apps `ui.csp`).
	// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment -- McpSchema.ReadResourceResult is opaque, and the server accepts its plain shape
	content: Effect.map(PlatformOrigin, (origin) => ({
		contents: [
			{
				uri: VIEW_URI,
				mimeType: VIEW_MIME_TYPE,
				text: chooseKnowledgeView,
				_meta: { ui: { csp: { connectDomains: origin ? [origin] : [] } } },
			},
		],
	})),
});

export const ChooseKnowledgeLive = Layer.mergeAll(
	McpServer.toolkit(ChooseKnowledgeToolkit).pipe(Layer.provide(ChooseKnowledgeHandlers)),
	ChooseKnowledgeView,
).pipe(Layer.provide(Knowledge.layer));
