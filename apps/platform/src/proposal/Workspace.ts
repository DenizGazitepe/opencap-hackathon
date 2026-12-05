import type { AuthSession } from "@opencap/auth";
import {
	accessLog,
	concepts,
	Db,
	type DraftAudience,
	type DraftClaim,
	type DraftFormat,
	sessionBundles,
	sessionDrafts,
	sessionSteps,
	type StepStatus,
} from "@opencap/db";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Predicate from "effect/Predicate";
import type * as Schema from "effect/Schema";
import { Knowledge, type SearchHit } from "../knowledge/Knowledge.ts";
import {
	checkClaims,
	type CitedConcept,
	type Evidence,
	type MappedClaim,
	renderSourceMap,
	type SourceMapCheck,
} from "./SourceMap.ts";

/** The draft the platform writes itself from the claims of the other drafts. */
export const SOURCE_MAP = "source-map";

const BODY_CHARS = 1200;
const LOG_ROWS = 500;

export interface EvidenceTopic {
	readonly id: string;
	readonly query: string;
}

export interface EvidenceConcept {
	readonly id: string;
	readonly bundle: string;
	readonly title: string;
	readonly type: string | null;
	readonly description: string | null;
	readonly sensitivity: string;
	readonly maturity: string | null;
	readonly status: string | null;
	readonly body: string;
	readonly truncated: boolean;
}

export interface EvidenceResult {
	readonly scope: ReadonlyArray<string>;
	readonly notes: ReadonlyArray<string>;
	readonly topics: ReadonlyArray<{
		readonly id: string;
		readonly query: string;
		readonly hits: ReadonlyArray<Omit<SearchHit, "description" | "type">>;
	}>;
	readonly concepts: ReadonlyArray<EvidenceConcept>;
}

export interface StepView {
	readonly id: string;
	readonly label: string;
	readonly status: StepStatus;
	readonly detail: string | null;
	readonly updatedAt: string;
}

export interface DraftSummary {
	readonly name: string;
	readonly title: string;
	readonly format: DraftFormat;
	readonly audience: DraftAudience;
	readonly claims: number;
	readonly size: number;
	readonly updatedAt: string;
}

export interface ActivityView {
	readonly selection: ReadonlyArray<string>;
	readonly steps: ReadonlyArray<StepView>;
	readonly drafts: ReadonlyArray<DraftSummary>;
	readonly searches: ReadonlyArray<{
		readonly query: string;
		readonly hits: number;
		readonly at: string;
	}>;
	readonly opened: ReadonlyArray<{
		readonly id: string;
		readonly bundle: string | null;
		readonly title: string;
		readonly sensitivity: string | null;
		readonly at: string;
	}>;
	readonly totals: {
		readonly searches: number;
		readonly opened: number;
		readonly denied: number;
	};
	readonly check: SourceMapCheck | null;
}

export interface SavedDraft {
	readonly name: string;
	readonly saved: boolean;
	readonly sourceMap: string | null;
	readonly check: SourceMapCheck;
}

const trimBody = (body: string) => {
	const text = body.replace(/\n{3,}/g, "\n\n").trim();
	return text.length <= BODY_CHARS
		? { body: text, truncated: false }
		: { body: `${text.slice(0, BODY_CHARS).trimEnd()} …`, truncated: true };
};

const field = (frontmatter: Schema.JsonObject, key: string): string | null => {
	const value = frontmatter[key];
	return Predicate.isString(value) || Predicate.isNumber(value) ? String(value) : null;
};

/** Distinct searches and opened concepts, and the number of denied requests. */
const totalsOf = (rows: ReadonlyArray<typeof accessLog.$inferSelect>) => ({
	searches: new Set(rows.flatMap((row) => (row.action === "search" ? [row.query] : []))).size,
	opened: new Set(
		rows.flatMap((row) =>
			row.action === "open" && row.decision === "allowed" ? [row.conceptId] : [],
		),
	).size,
	denied: rows.filter((row) => row.decision === "denied").length,
});

/** First hit of every topic, then the second, and so on, without repeats. */
const roundRobin = (lists: ReadonlyArray<ReadonlyArray<string>>, max: number) => {
	const picked: Array<string> = [];
	const longest = Math.max(0, ...lists.map((list) => list.length));
	for (let rank = 0; rank < longest && picked.length < max; rank++) {
		for (const list of lists) {
			const id = list[rank];
			if (id !== undefined && !picked.includes(id)) {
				picked.push(id);
				if (picked.length >= max) {
					break;
				}
			}
		}
	}
	return picked;
};

/**
 * The proposal workspace of an agent session: evidence gathering in one call,
 * the steps the agent reports, the drafts it saves, the platform-built source
 * map, and the activity feed the inline view polls.
 */
export class Workspace extends Context.Service<
	Workspace,
	{
		readonly gatherEvidence: (
			session: AuthSession,
			input: {
				readonly topics: ReadonlyArray<EvidenceTopic>;
				readonly bundles?: ReadonlyArray<string> | undefined;
				readonly perTopic?: number | undefined;
				readonly open?: number | undefined;
			},
		) => Effect.Effect<EvidenceResult>;
		readonly reportStep: (
			session: AuthSession,
			step: {
				readonly id: string;
				readonly label: string;
				readonly status: StepStatus;
				readonly detail?: string | undefined;
			},
		) => Effect.Effect<void>;
		readonly saveDraft: (
			session: AuthSession,
			draft: {
				readonly name: string;
				readonly title: string;
				readonly format: DraftFormat;
				readonly audience: DraftAudience;
				readonly content: string;
				readonly claims: ReadonlyArray<DraftClaim>;
			},
		) => Effect.Effect<SavedDraft, string>;
		readonly readDraft: (
			session: AuthSession,
			name: string,
		) => Effect.Effect<
			{
				readonly name: string;
				readonly title: string;
				readonly format: DraftFormat;
				readonly audience: DraftAudience;
				readonly content: string;
			},
			string
		>;
		readonly activity: (session: AuthSession) => Effect.Effect<ActivityView>;
	}
>()("@opencap/platform/proposal/Workspace") {
	static readonly layer = Layer.effect(
		Workspace,
		Effect.gen(function* () {
			const db = yield* Db;
			const knowledge = yield* Knowledge;

			const now = Effect.map(DateTime.now, DateTime.toDateUtc);

			const gatherEvidence = Effect.fn("Workspace.gatherEvidence")(function* (
				session: AuthSession,
				input: {
					readonly topics: ReadonlyArray<EvidenceTopic>;
					readonly bundles?: ReadonlyArray<string> | undefined;
					readonly perTopic?: number | undefined;
					readonly open?: number | undefined;
				},
			) {
				const perTopic = Math.min(Math.max(Math.trunc(input.perTopic ?? 4), 1), 8);
				const maxOpen = Math.min(Math.max(Math.trunc(input.open ?? 12), 0), 24);
				const searched = yield* Effect.forEach(
					input.topics.slice(0, 30),
					(topic) =>
						Effect.map(
							knowledge.search(session, {
								query: topic.query,
								bundles: input.bundles,
								limit: perTopic,
							}),
							(result) => ({ topic, result }),
						),
					{ concurrency: 6 },
				);
				const toOpen = roundRobin(
					searched.map(({ result }) => result.results.map((hit) => hit.id)),
					maxOpen,
				);
				const opened = yield* Effect.forEach(
					toOpen,
					(id) =>
						knowledge.open(session, id).pipe(
							Effect.map((concept): EvidenceConcept => {
								const { frontmatter } = concept;
								return {
									id: concept.id,
									bundle: concept.bundle,
									title: concept.title,
									type: concept.type,
									description: concept.description,
									sensitivity: concept.sensitivity,
									maturity: field(frontmatter, "maturity"),
									status: field(frontmatter, "status"),
									...trimBody(concept.body),
								};
							}),
							Effect.option,
						),
					{ concurrency: 6 },
				);
				return {
					scope: searched[0]?.result.scope ?? [],
					notes: [...new Set(searched.flatMap(({ result }) => result.notes))],
					topics: searched.map(({ topic, result }) => ({
						id: topic.id,
						query: topic.query,
						hits: result.results.map(({ description: _d, type: _t, ...hit }) => hit),
					})),
					concepts: opened.filter(Option.isSome).map((option) => option.value),
				} satisfies EvidenceResult;
			});

			const reportStep = Effect.fn("Workspace.reportStep")(function* (
				session: AuthSession,
				step: {
					readonly id: string;
					readonly label: string;
					readonly status: StepStatus;
					readonly detail?: string | undefined;
				},
			) {
				const at = yield* now;
				yield* db
					.insert(sessionSteps)
					.values({
						sessionId: session.sessionId,
						stepId: step.id,
						label: step.label,
						status: step.status,
						detail: step.detail ?? null,
						updatedAt: at,
					})
					.onConflictDoUpdate({
						target: [sessionSteps.sessionId, sessionSteps.stepId],
						set: {
							label: step.label,
							status: step.status,
							detail: step.detail ?? null,
							updatedAt: at,
						},
					})
					.pipe(Effect.orDie);
			});

			/** Totals and per-concept evidence from this session's access log. */
			const logSummary = Effect.fnUntraced(function* (session: AuthSession) {
				const rows = yield* db
					.select()
					.from(accessLog)
					.where(eq(accessLog.sessionId, session.sessionId))
					.orderBy(desc(accessLog.id))
					.limit(LOG_ROWS)
					.pipe(Effect.orDie);
				const evidence = new Map<string, Evidence>();
				for (const row of rows) {
					if (row.decision !== "allowed" || row.conceptId === null) {
						continue;
					}
					if (row.action === "open" || row.action === "follow_link") {
						evidence.set(row.conceptId, "opened");
					} else if (!evidence.has(row.conceptId)) {
						evidence.set(row.conceptId, "searched");
					}
				}
				return { rows, evidence };
			});

			const conceptInfo = Effect.fnUntraced(function* (ids: ReadonlyArray<string>) {
				if (ids.length === 0) {
					return new Map<string, { title: string; sensitivity: string }>();
				}
				const rows = yield* db
					.select({
						id: concepts.id,
						title: concepts.title,
						sensitivity: concepts.sensitivity,
					})
					.from(concepts)
					.where(inArray(concepts.id, [...new Set(ids)]))
					.pipe(Effect.orDie);
				return new Map(rows.map((row) => [row.id, row]));
			});

			/** Maps the claims of every draft but the source map, with their evidence. */
			const mapClaims = Effect.fnUntraced(function* (session: AuthSession) {
				const drafts = yield* db
					.select()
					.from(sessionDrafts)
					.where(eq(sessionDrafts.sessionId, session.sessionId))
					.orderBy(asc(sessionDrafts.createdAt))
					.pipe(Effect.orDie);
				const { rows, evidence } = yield* logSummary(session);
				const withClaims = drafts.filter((draft) => draft.name !== SOURCE_MAP);
				// Titles and levels only of concepts this session was allowed to see.
				const info = yield* conceptInfo(
					withClaims
						.flatMap((draft) => draft.claims.flatMap((claim) => claim.concepts))
						.filter((id) => evidence.has(id)),
				);
				const claims = withClaims.flatMap((draft) =>
					draft.claims.map((claim): MappedClaim => ({
						...claim,
						draft: draft.name,
						audience: draft.audience,
						cited: claim.concepts.map((id): CitedConcept => {
							const known = info.get(id);
							return {
								id,
								title: known?.title ?? null,
								sensitivity: known?.sensitivity ?? null,
								evidence: evidence.get(id) ?? "unseen",
							};
						}),
					})),
				);
				return { claims, rows };
			});

			const saveDraft = Effect.fn("Workspace.saveDraft")(function* (
				session: AuthSession,
				draft: {
					readonly name: string;
					readonly title: string;
					readonly format: DraftFormat;
					readonly audience: DraftAudience;
					readonly content: string;
					readonly claims: ReadonlyArray<DraftClaim>;
				},
			) {
				const name = draft.name.trim().toLowerCase();
				if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(name)) {
					return yield* Effect.fail(
						"Draft names use lowercase letters, digits and hyphens, e.g. 'bid-presentation'.",
					);
				}
				if (name === SOURCE_MAP) {
					return yield* Effect.fail(
						"The platform writes the source map itself from the claims of your drafts.",
					);
				}
				const at = yield* now;
				const row = {
					title: draft.title,
					format: draft.format,
					audience: draft.audience,
					content: draft.content,
					claims: draft.claims,
					updatedAt: at,
				};
				yield* db
					.insert(sessionDrafts)
					.values({ sessionId: session.sessionId, name, ...row })
					.onConflictDoUpdate({
						target: [sessionDrafts.sessionId, sessionDrafts.name],
						set: row,
					})
					.pipe(Effect.orDie);
				const { claims, rows } = yield* mapClaims(session);
				const check = checkClaims(claims);
				if (claims.length === 0) {
					return { name, saved: true, sourceMap: null, check } satisfies SavedDraft;
				}
				const content = renderSourceMap({
					user: [session.principal.name, session.principal.role]
						.filter(Boolean)
						.join(", "),
					sessionId: session.sessionId,
					claims,
					totals: totalsOf(rows),
					generatedAt: DateTime.formatIso(DateTime.fromDateUnsafe(at)),
				});
				const sourceMap = {
					title: "Source Map",
					format: "markdown" as const,
					audience: "internal" as const,
					content,
					claims: [],
					updatedAt: at,
				};
				yield* db
					.insert(sessionDrafts)
					.values({ sessionId: session.sessionId, name: SOURCE_MAP, ...sourceMap })
					.onConflictDoUpdate({
						target: [sessionDrafts.sessionId, sessionDrafts.name],
						set: sourceMap,
					})
					.pipe(Effect.orDie);
				return { name, saved: true, sourceMap: SOURCE_MAP, check } satisfies SavedDraft;
			});

			const readDraft = Effect.fn("Workspace.readDraft")(function* (
				session: AuthSession,
				name: string,
			) {
				const rows = yield* db
					.select()
					.from(sessionDrafts)
					.where(
						and(
							eq(sessionDrafts.sessionId, session.sessionId),
							eq(sessionDrafts.name, name),
						),
					)
					.pipe(Effect.orDie);
				const row = rows[0];
				if (row === undefined) {
					return yield* Effect.fail(`No draft named '${name}' in this session.`);
				}
				return {
					name: row.name,
					title: row.title,
					format: row.format,
					audience: row.audience,
					content: row.content,
				};
			});

			const activity = Effect.fn("Workspace.activity")(function* (session: AuthSession) {
				const selection = (yield* db
					.select({ bundleId: sessionBundles.bundleId })
					.from(sessionBundles)
					.where(eq(sessionBundles.sessionId, session.sessionId))
					.pipe(Effect.orDie)).map((row) => row.bundleId);
				const steps = yield* db
					.select()
					.from(sessionSteps)
					.where(eq(sessionSteps.sessionId, session.sessionId))
					.orderBy(asc(sessionSteps.createdAt))
					.pipe(Effect.orDie);
				const drafts = yield* db
					.select()
					.from(sessionDrafts)
					.where(eq(sessionDrafts.sessionId, session.sessionId))
					.orderBy(asc(sessionDrafts.createdAt))
					.pipe(Effect.orDie);
				const { claims, rows } = yield* mapClaims(session);
				const chronological = rows.toReversed();
				const searches = new Map<string, { query: string; hits: number; at: string }>();
				for (const row of chronological) {
					if (row.action === "search" && row.query !== null) {
						const seen = searches.get(row.query);
						searches.set(row.query, {
							query: row.query,
							hits: (seen?.hits ?? 0) + (row.conceptId === null ? 0 : 1),
							at: seen?.at ?? row.createdAt.toISOString(),
						});
					}
				}
				const openedRows = chronological.filter(
					(row) =>
						row.action === "open" &&
						row.decision === "allowed" &&
						row.conceptId !== null,
				);
				const openedIds = [...new Set(openedRows.map((row) => row.conceptId!))];
				const info = yield* conceptInfo(openedIds);
				return {
					selection,
					steps: steps.map((step) => ({
						id: step.stepId,
						label: step.label,
						status: step.status,
						detail: step.detail,
						updatedAt: step.updatedAt.toISOString(),
					})),
					drafts: drafts.map((draft) => ({
						name: draft.name,
						title: draft.title,
						format: draft.format,
						audience: draft.audience,
						claims: draft.claims.length,
						size: draft.content.length,
						updatedAt: draft.updatedAt.toISOString(),
					})),
					searches: [...searches.values()],
					opened: openedIds.map((id) => {
						const row = openedRows.find((r) => r.conceptId === id)!;
						return {
							id,
							bundle: row.bundleId,
							title: info.get(id)?.title ?? id,
							sensitivity: info.get(id)?.sensitivity ?? null,
							at: row.createdAt.toISOString(),
						};
					}),
					totals: totalsOf(rows),
					check: claims.length === 0 ? null : checkClaims(claims),
				} satisfies ActivityView;
			});

			return Workspace.of({ gatherEvidence, reportStep, saveDraft, readDraft, activity });
		}),
	);
}
