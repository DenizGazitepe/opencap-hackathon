import { AuthSession, CurrentSession, Principal } from "@opencap/auth";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Order from "effect/Order";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { PlatformOrigin } from "../auth/McpAuth.ts";
import {
	ChooseKnowledgeToolkit,
	ChooseKnowledgeView,
	makeChooseKnowledgeHandlers,
} from "../mcp/ChooseKnowledge.ts";
import { type EvidenceConcept, makeEvidence } from "../mcp/Evidence.ts";

const ListBundlesToolkit = Toolkit.make(
	Tool.make("list_bundles", {
		description: "Lists the bundles available in the local test corpus.",
		parameters: Tool.EmptyParams,
		success: Schema.Struct({
			bundles: Schema.Array(
				Schema.Struct({
					id: Schema.String,
					title: Schema.String,
					readableConcepts: Schema.Number,
				}),
			),
		}),
	}).annotate(Tool.Readonly, true),
);

export const makeLocalKnowledge = Effect.fnUntraced(function* (
	concepts: ReadonlyArray<EvidenceConcept>,
) {
	// This local fixture has one selection per server process, including across HTTP requests.
	const selection = yield* Ref.make<ReadonlySet<string> | undefined>(undefined);
	const counts = new Map<string, number>();
	for (const { bundleId } of concepts) {
		counts.set(bundleId, (counts.get(bundleId) ?? 0) + 1);
	}
	const catalog = [...counts.keys()].toSorted(Order.String).map((id) => ({
		id,
		group: id.startsWith("account/") ? "account" : "portfolio",
		title: (id.split("/").at(-1) ?? id).replaceAll("-", " "),
		access: "full",
		readableConcepts: counts.get(id) ?? 0,
	}));
	const localSession = new AuthSession({
		sessionId: "local-mcp",
		kind: "agent",
		expiresAt: DateTime.addDuration(yield* DateTime.now, "24 hours"),
		principal: new Principal({
			userId: "local",
			name: "Local tester",
			role: null,
			teamId: null,
			isAdmin: false,
		}),
	});
	const localIdentity = McpServer.middleware<{ provides: CurrentSession | PlatformOrigin }>()(
		(effect) =>
			effect.pipe(
				Effect.provideService(CurrentSession, localSession),
				Effect.provideService(PlatformOrigin, ""),
			),
	);
	const chooser = makeChooseKnowledgeHandlers(
		Effect.succeed({
			catalog: () =>
				Ref.get(selection).pipe(
					Effect.map((current) =>
						catalog.map((bundle) => ({
							...bundle,
							selected: current?.has(bundle.id) ?? false,
						})),
					),
				),
			select: (_session: AuthSession, bundleIds) => {
				const unique = [...new Set(bundleIds)];
				const selected = unique.filter((id) => counts.has(id));
				const rejected = unique.filter((id) => !counts.has(id));
				if (selected.length === 0 && rejected.length > 0) {
					return Effect.succeed({ selected, rejected });
				}
				return Ref.set(selection, selected.length > 0 ? new Set(selected) : undefined).pipe(
					Effect.as({ selected, rejected }),
				);
			},
		}),
	);
	return Layer.mergeAll(
		makeEvidence(concepts, selection),
		ChooseKnowledgeView,
		McpServer.toolkit(ChooseKnowledgeToolkit).pipe(
			Layer.provide(chooser),
			Layer.provide(localIdentity.layer),
		),
		McpServer.toolkit(ListBundlesToolkit).pipe(
			Layer.provide(
				ListBundlesToolkit.toLayer({
					list_bundles: () => Effect.succeed({ bundles: catalog }),
				}),
			),
		),
	);
});
