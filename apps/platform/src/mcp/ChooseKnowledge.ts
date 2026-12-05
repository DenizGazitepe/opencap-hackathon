import { Auth, type AuthSession, CurrentSession, type Principal } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import * as Schema from "effect/Schema";
import { ReadResourceResult, TextResourceContents } from "effect/ai/McpSchema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { PlatformOrigin } from "../auth/McpAuth.ts";
import { type CatalogEntry, Knowledge } from "../knowledge/Knowledge.ts";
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
		"Apply the bundles you chose for the proposal or RfP and show them in the inline app. " +
		"Use list_bundles to identify relevant bundles the user may read. Your picks take effect immediately. " +
		"Continue with evidence and the draft in the same turn, even if the app is unavailable. " +
		"If the user later changes the selection, use the new scope and discard evidence from removed bundles. " +
		"An empty selection resets the scope to all readable bundles.",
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
		view: Schema.optional(Schema.Struct({ origin: Schema.String, token: Schema.String })),
	}),
	dependencies: [CurrentSession, PlatformOrigin],
})
	.annotate(Tool.Destructive, false)
	.annotate(Tool.OpenWorld, false)
	.annotate(Tool.Meta, {
		ui: { resourceUri: VIEW_URI },
		"ui/resourceUri": VIEW_URI,
		"openai/outputTemplate": VIEW_URI,
		"openai/ui": { preferredModelDisplayMode: "inline" },
	});

const ConfirmKnowledge = Tool.make("confirm_knowledge", {
	description:
		"Replaces this session's bundle selection. The choose_knowledge view calls it when the user " +
		"changes the selection; call it yourself only when the user asks you to change it. " +
		"An empty list resets the scope to all readable bundles.",
	parameters: Schema.Struct({
		bundles: Schema.Array(Schema.String).annotate({
			description: "Bundle IDs the user kept or added",
		}),
	}),
	success: Schema.Struct({
		selected: Schema.Array(Schema.String),
		rejected: Schema.Array(Schema.String),
		effective: Schema.Array(Schema.String),
	}),
	dependencies: [CurrentSession],
})
	.annotate(Tool.Destructive, false)
	.annotate(Tool.OpenWorld, false);

export const ChooseKnowledgeToolkit = Toolkit.make(ChooseKnowledge, ConfirmKnowledge);

type ChooseKnowledgeAccess = {
	readonly catalog: (
		session: AuthSession,
	) => Effect.Effect<
		ReadonlyArray<
			Pick<
				CatalogEntry,
				"id" | "group" | "title" | "access" | "readableConcepts" | "selected"
			>
		>
	>;
	readonly select: typeof Knowledge.Service.select;
};

const effectiveBundles = (
	catalog: ReadonlyArray<Pick<CatalogEntry, "id" | "access" | "selected">>,
) => {
	const scoped = catalog.some((bundle) => bundle.selected);
	return catalog
		.values()
		.filter((bundle) => bundle.access !== "none" && (!scoped || bundle.selected))
		.map((bundle) => bundle.id)
		.toArray();
};

export const makeChooseKnowledgeHandlers = <R, V = never>(
	access: Effect.Effect<ChooseKnowledgeAccess, never, R>,
	viewAccess?: Effect.Effect<
		(
			session: AuthSession,
		) => Effect.Effect<{ origin: string; token: string }, never, PlatformOrigin>,
		never,
		V
	>,
) =>
	ChooseKnowledgeToolkit.toLayer(
		Effect.gen(function* () {
			const knowledge = yield* access;
			const readView = viewAccess ? yield* viewAccess : undefined;
			return {
				choose_knowledge: ({ task, picks }) =>
					Effect.gen(function* () {
						const session = yield* CurrentSession;
						// The policy wins over the agent: a bundle the user may not read is never picked.
						yield* knowledge.select(
							session,
							picks.map((pick) => pick.bundle),
						);
						const catalog = yield* knowledge.catalog(session);
						const effective = effectiveBundles(catalog);
						const view = readView ? yield* readView(session) : undefined;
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
									picked: effective.includes(bundle.id),
									reason: pick?.reason,
								};
							}),
							view,
						};
					}),
				confirm_knowledge: ({ bundles }) =>
					Effect.gen(function* () {
						const session = yield* CurrentSession;
						const result = yield* knowledge.select(session, bundles);
						const catalog = yield* knowledge.catalog(session);
						return { ...result, effective: effectiveBundles(catalog) };
					}),
			};
		}),
	);

export const ChooseKnowledgeHandlers = makeChooseKnowledgeHandlers(
	Knowledge,
	Effect.map(Auth, (auth) =>
		Effect.fnUntraced(function* (session: AuthSession) {
			const token = yield* auth.issueViewToken(session);
			const origin = yield* PlatformOrigin;
			return { origin, token: Redacted.value(token) };
		}),
	),
);

const makeChooseKnowledgeView = <R>(requestOrigin: Effect.Effect<string, never, R>) =>
	McpServer.resource({
		uri: VIEW_URI,
		name: "Choose knowledge",
		description: "Inline view to review the knowledge bundles the agent picked.",
		mimeType: VIEW_MIME_TYPE,
		content: Effect.map(requestOrigin, (origin) =>
			ReadResourceResult.make({
				contents: [
					TextResourceContents.make({
						uri: VIEW_URI,
						mimeType: VIEW_MIME_TYPE,
						text: chooseKnowledgeView,
						_meta: {
							ui: {
								csp: origin
									? { connectDomains: [origin] }
									: { connectDomains: [], resourceDomains: [] },
							},
						},
					}),
				],
			}),
		),
	});

export const ChooseKnowledgeView = makeChooseKnowledgeView(Effect.succeed(""));
const HostedChooseKnowledgeView = makeChooseKnowledgeView(PlatformOrigin);

export const ChooseKnowledgeLive = Layer.mergeAll(
	McpServer.toolkit(ChooseKnowledgeToolkit).pipe(Layer.provide(ChooseKnowledgeHandlers)),
	HostedChooseKnowledgeView,
).pipe(Layer.provide(Layer.merge(Knowledge.layer, Auth.layer)));
