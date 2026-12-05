import type { AuthSession } from "@opencap/auth";
import {
	type AccessAction,
	accessLog,
	accessRules,
	bundles,
	conceptAliases,
	conceptLinks,
	concepts,
	Db,
	type Sensitivity,
	sensitivities,
	sessionBundles,
} from "@opencap/db";
import { parseOkfDocument } from "@opencap/storage";
import { and, asc, desc, eq, exists, inArray, notInArray, sql, type SQL } from "drizzle-orm";
import * as Arr from "effect/Array";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Schema from "effect/Schema";
import { conceptPath, splitConceptId, withholdLinks } from "./Okf.ts";
import { accessLabel, decide, readableLevels, type Rule } from "./Policy.ts";
import { allOf, anyOf, ftsTerms } from "./Search.ts";

/** A bundle the caller may search, with the levels they may read. */
export interface ScopeEntry {
	readonly bundleId: string;
	readonly levels: ReadonlyArray<Sensitivity>;
}

export interface Scope {
	readonly selection: ReadonlyArray<string>;
	readonly effective: ReadonlyArray<ScopeEntry>;
	readonly notes: ReadonlyArray<string>;
}

export interface CatalogEntry {
	readonly id: string;
	readonly group: string;
	readonly title: string;
	readonly description: string;
	readonly ownerTeam: string | null;
	readonly access: string;
	readonly readableConcepts: number;
	readonly selected: boolean;
	readonly updatedAt: string;
}

export interface SearchHit {
	readonly id: string;
	readonly bundle: string;
	readonly title: string;
	readonly type: string | null;
	readonly description: string | null;
	readonly sensitivity: string;
	readonly snippet: string;
}

export interface LinkedConcept {
	readonly id: string;
	readonly title: string;
	readonly type: string | null;
	readonly description: string | null;
	readonly label: string | null;
}

export interface ConceptView {
	readonly id: string;
	readonly bundle: string;
	readonly path: string;
	readonly type: string | null;
	readonly title: string;
	readonly description: string | null;
	readonly sensitivity: string;
	readonly tags: ReadonlyArray<string>;
	readonly frontmatter: Schema.JsonObject;
	readonly body: string;
	readonly links: ReadonlyArray<LinkedConcept>;
	readonly withheldLinks: number;
}

export interface LogView {
	readonly at: string;
	readonly action: string;
	readonly decision: string;
	readonly bundle: string | null;
	readonly concept: string | null;
	readonly query: string | null;
	readonly reason: string;
}

interface LogEntry {
	readonly action: AccessAction;
	readonly bundleId?: string | null;
	readonly conceptId?: string | null;
	readonly query?: string | null;
	readonly allowed: boolean;
	readonly ruleId: number | null;
	readonly reason: string;
}

type ConceptRow = typeof concepts.$inferSelect;

const NOT_AVAILABLE = "Concept not found, or not available to you.";
const FILE_NOT_AVAILABLE = "File not found, or not available to you.";

/**
 * Admin console sessions manage every bundle. Agent sessions follow the policy
 * and their selection even when the user is an admin, as search and open do.
 */
const unrestricted = (session: AuthSession): boolean => session.kind === "admin";

const levelsSql = (levels: ReadonlyArray<Sensitivity>) =>
	sql.join(
		levels.map((level) => sql`${level}`),
		sql`, `,
	);

/** SQL that limits `c` (concepts) to the bundles and levels of `entries`. */
const scopeFilter = (entries: ReadonlyArray<ScopeEntry>): SQL =>
	entries.length === 0
		? sql`0`
		: sql.join(
				entries.map(
					({ bundleId, levels }) =>
						sql`(c.bundle_id = ${bundleId} and c.sensitivity in (${levelsSql(levels)}))`,
				),
				sql` or `,
			);

export class Knowledge extends Context.Service<
	Knowledge,
	{
		readonly catalog: (session: AuthSession) => Effect.Effect<ReadonlyArray<CatalogEntry>>;
		readonly select: (
			session: AuthSession,
			bundleIds: ReadonlyArray<string>,
		) => Effect.Effect<{
			readonly selected: ReadonlyArray<string>;
			readonly rejected: ReadonlyArray<string>;
		}>;
		readonly search: (
			session: AuthSession,
			input: {
				readonly query: string;
				readonly bundles?: ReadonlyArray<string> | undefined;
				readonly limit?: number | undefined;
			},
		) => Effect.Effect<{
			readonly scope: ReadonlyArray<string>;
			readonly notes: ReadonlyArray<string>;
			readonly results: ReadonlyArray<SearchHit>;
		}>;
		readonly open: (session: AuthSession, id: string) => Effect.Effect<ConceptView, string>;
		readonly links: (
			session: AuthSession,
			id: string,
			direction: "outgoing" | "incoming",
		) => Effect.Effect<
			{ readonly concept: string; readonly links: ReadonlyArray<LinkedConcept> },
			string
		>;
		readonly sessionLog: (
			session: AuthSession,
			limit: number,
		) => Effect.Effect<ReadonlyArray<LogView>>;
		/**
		 * Checks a raw file read of a bundle in the session's selection (or any
		 * bundle when nothing is selected). A concept file needs its indexed
		 * level to be readable; any other file (`index.md`, `log.md`, files not
		 * indexed yet) needs every level. Succeeds with a function that checks
		 * the level of the bytes actually read, in case the index lags behind
		 * storage, and returns the content with links to unreadable files
		 * withheld.
		 */
		readonly fileRead: (
			session: AuthSession,
			bundleId: string,
			path: string,
		) => Effect.Effect<
			(file: {
				readonly path: string;
				readonly content: string;
			}) => Effect.Effect<string, string>,
			string
		>;
		/** The `paths` of a bundle that `fileRead` would allow. */
		readonly fileFilter: (
			session: AuthSession,
			bundleId: string,
			paths: ReadonlyArray<string>,
		) => Effect.Effect<ReadonlyArray<string>, string>;
		/**
		 * Writes and deletes: admin console sessions, or the team that owns a bundle
		 * in the session's selection. Any session but an admin console session writes content only
		 * as `confidential`, so no rewrite, copy or delete-and-recreate can
		 * move content to a level another team may read.
		 */
		readonly fileWrite: (
			session: AuthSession,
			bundleId: string,
			write?: { readonly path: string; readonly content: string },
		) => Effect.Effect<void, string>;
	}
>()("@opencap/platform/knowledge/Knowledge") {
	static readonly layer = Layer.effect(
		Knowledge,
		Effect.gen(function* () {
			const db = yield* Db;

			const loadRules = db
				.select()
				.from(accessRules)
				.orderBy(asc(accessRules.id))
				.pipe(Effect.orDie);

			const writeLog = (session: AuthSession, entries: ReadonlyArray<LogEntry>) =>
				Effect.forEach(
					Arr.chunksOf(entries, 10),
					(chunk) =>
						db
							.insert(accessLog)
							.values(
								chunk.map((entry) => ({
									sessionId: session.sessionId,
									userId: session.principal.userId,
									action: entry.action,
									bundleId: entry.bundleId ?? null,
									conceptId: entry.conceptId ?? null,
									query: entry.query ?? null,
									decision: entry.allowed
										? ("allowed" as const)
										: ("denied" as const),
									ruleId: entry.ruleId,
									reason: entry.reason,
								})),
							)
							.pipe(Effect.orDie),
					{ discard: true },
				);

			/**
			 * The bundles a request may use: the session's selection (or every
			 * readable bundle when nothing is selected), narrowed to `requested`,
			 * and only at the levels the policy allows.
			 */
			const resolveScope = Effect.fnUntraced(function* (
				session: AuthSession,
				rules: ReadonlyArray<Rule>,
				requested: ReadonlyArray<string> | undefined,
			) {
				const registered = yield* db
					.select({ id: bundles.id })
					.from(bundles)
					.orderBy(asc(bundles.id))
					.pipe(Effect.orDie);
				const selection = (yield* db
					.select({ bundleId: sessionBundles.bundleId })
					.from(sessionBundles)
					.where(eq(sessionBundles.sessionId, session.sessionId))
					.pipe(Effect.orDie)).map((row) => row.bundleId);
				const readable = new Map<string, ReadonlyArray<Sensitivity>>();
				for (const { id } of registered) {
					const levels = readableLevels(rules, session.principal, id);
					if (levels.length > 0) {
						readable.set(id, levels);
					}
				}
				const base = selection.length > 0 ? selection : [...readable.keys()];
				const notes: Array<string> = [];
				let ids = base;
				if (requested !== undefined && requested.length > 0) {
					ids = requested.filter((bundleId) => base.includes(bundleId));
					for (const missing of requested.filter(
						(bundleId) => !base.includes(bundleId),
					)) {
						notes.push(
							readable.has(missing)
								? `${missing} is not in this session's selection; call choose_knowledge to add it.`
								: `${missing} is not available to you.`,
						);
					}
				}
				const effective = ids.flatMap((bundleId) => {
					const levels = readable.get(bundleId);
					return levels === undefined ? [] : [{ bundleId, levels }];
				});
				return { selection, effective, notes } satisfies Scope;
			});

			const catalog = Effect.fn("Knowledge.catalog")(function* (session: AuthSession) {
				const rules = yield* loadRules;
				const rows = yield* db
					.select()
					.from(bundles)
					.orderBy(asc(bundles.id))
					.pipe(Effect.orDie);
				const counts = yield* db
					.all<{ bundleId: string; sensitivity: Sensitivity; n: number }>(
						sql`select bundle_id as bundleId, sensitivity, count(*) as n from concepts group by bundle_id, sensitivity`,
					)
					.pipe(Effect.orDie);
				const selection = new Set(
					(yield* db
						.select({ bundleId: sessionBundles.bundleId })
						.from(sessionBundles)
						.where(eq(sessionBundles.sessionId, session.sessionId))
						.pipe(Effect.orDie)).map((row) => row.bundleId),
				);
				return rows.map((row): CatalogEntry => {
					const levels = readableLevels(rules, session.principal, row.id);
					return {
						id: row.id,
						group: row.group,
						title: row.title,
						description: row.description,
						ownerTeam: row.ownerTeam,
						access: accessLabel(levels),
						readableConcepts: counts
							.filter(
								(count) =>
									count.bundleId === row.id && levels.includes(count.sensitivity),
							)
							.reduce((sum, count) => sum + count.n, 0),
						selected: selection.has(row.id),
						updatedAt: (row.sourceUpdatedAt ?? row.updatedAt).toISOString(),
					};
				});
			});

			const select = Effect.fn("Knowledge.select")(function* (
				session: AuthSession,
				bundleIds: ReadonlyArray<string>,
			) {
				const rules = yield* loadRules;
				const registered = new Set(
					(yield* db.select({ id: bundles.id }).from(bundles).pipe(Effect.orDie)).map(
						(row) => row.id,
					),
				);
				const unique = [...new Set(bundleIds)];
				const selected = unique.filter(
					(id) =>
						registered.has(id) &&
						readableLevels(rules, session.principal, id).length > 0,
				);
				const rejected = unique.filter((id) => !selected.includes(id));
				// Only an explicit empty list clears the selection. A request whose
				// bundles were all rejected keeps the current one, since clearing it
				// would open every readable bundle.
				if (selected.length === 0 && unique.length > 0) {
					return { selected, rejected };
				}
				// Add the new bundles before removing the old ones, so a concurrent
				// request never sees an empty selection (which means every bundle).
				// The delete runs only while a bundle of this selection is still
				// there, so two overlapping replacements leave one of them in place
				// instead of each deleting the other's rows.
				if (selected.length > 0) {
					yield* db
						.insert(sessionBundles)
						.values(
							selected.map((bundleId) => ({
								sessionId: session.sessionId,
								bundleId,
							})),
						)
						.onConflictDoNothing()
						.pipe(Effect.orDie);
				}
				yield* db
					.delete(sessionBundles)
					.where(
						selected.length > 0
							? and(
									eq(sessionBundles.sessionId, session.sessionId),
									notInArray(sessionBundles.bundleId, selected),
									exists(
										db
											.select({ bundleId: sessionBundles.bundleId })
											.from(sessionBundles)
											.where(
												and(
													eq(sessionBundles.sessionId, session.sessionId),
													inArray(sessionBundles.bundleId, selected),
												),
											),
									),
								)
							: eq(sessionBundles.sessionId, session.sessionId),
					)
					.pipe(Effect.orDie);
				return { selected, rejected };
			});

			const search = Effect.fn("Knowledge.search")(function* (
				session: AuthSession,
				input: {
					readonly query: string;
					readonly bundles?: ReadonlyArray<string> | undefined;
					readonly limit?: number | undefined;
				},
			) {
				const rules = yield* loadRules;
				const scope = yield* resolveScope(session, rules, input.bundles);
				const scopeIds = scope.effective.map((entry) => entry.bundleId);
				const terms = ftsTerms(input.query);
				const limit = Math.min(Math.max(Math.trunc(input.limit ?? 10), 1), 30);
				if (terms.length === 0 || scope.effective.length === 0) {
					return {
						scope: scopeIds,
						notes: [
							...scope.notes,
							...(terms.length === 0 ? ["The query has no searchable words."] : []),
						],
						results: [],
					};
				}
				const filter = scopeFilter(scope.effective);
				const run = (match: string, size: number) =>
					db
						.all<
							Omit<SearchHit, "sensitivity"> & {
								readonly sensitivity: Sensitivity;
								readonly score: number;
							}
						>(
							sql`select c.id as id, c.bundle_id as bundle, c.title as title, c.type as type,
								c.description as description, c.sensitivity as sensitivity,
								snippet(concepts_fts, 4, '«', '»', ' … ', 24) as snippet,
								bm25(concepts_fts, 0.0, 10.0, 4.0, 3.0, 1.0) as score
							from concepts_fts join concepts c on c.id = concepts_fts.concept_id
							where concepts_fts match ${match} and (${filter})
							order by score limit ${size}`,
						)
						.pipe(Effect.orDie);
				const strict = yield* run(allOf(terms), limit);
				const results =
					strict.length >= limit || terms.length === 1
						? strict
						: [
								...strict,
								...(yield* run(anyOf(terms), limit * 2)).filter(
									(hit) => !strict.some((s) => s.id === hit.id),
								),
							].slice(0, limit);
				yield* writeLog(
					session,
					results.map((hit) => {
						const decision = decide(
							rules,
							session.principal,
							hit.bundle,
							hit.sensitivity,
						);
						return {
							action: "search",
							bundleId: hit.bundle,
							conceptId: hit.id,
							query: input.query,
							allowed: true,
							ruleId: decision.ruleId,
							reason: decision.reason,
						};
					}),
				);
				return {
					scope: scopeIds,
					notes: scope.notes,
					results: results.map(({ score: _score, ...hit }) => hit),
				};
			});

			/** Finds a concept by id or alias, then checks policy and selection. */
			const gate = Effect.fnUntraced(function* (
				session: AuthSession,
				id: string,
				action: AccessAction,
			) {
				const rules = yield* loadRules;
				const parts = splitConceptId(id);
				if (parts === undefined) {
					return yield* Effect.fail(NOT_AVAILABLE);
				}
				const conceptId = `${parts.bundleId}/${parts.path}`;
				let row: ConceptRow | undefined = yield* db.query.concepts
					.findFirst({ where: { id: conceptId } })
					.pipe(Effect.orDie);
				if (row === undefined) {
					const alias = yield* db
						.select({ conceptId: conceptAliases.conceptId })
						.from(conceptAliases)
						.where(
							and(
								eq(conceptAliases.bundleId, parts.bundleId),
								eq(conceptAliases.alias, parts.path),
							),
						)
						.pipe(Effect.orDie);
					if (alias[0] !== undefined) {
						row = yield* db.query.concepts
							.findFirst({ where: { id: alias[0].conceptId } })
							.pipe(Effect.orDie);
					}
				}
				if (row === undefined) {
					yield* writeLog(session, [
						{
							action,
							bundleId: parts.bundleId,
							conceptId,
							allowed: false,
							ruleId: null,
							reason: "No such concept.",
						},
					]);
					return yield* Effect.fail(NOT_AVAILABLE);
				}
				const decision = decide(rules, session.principal, row.bundleId, row.sensitivity);
				if (!decision.allowed) {
					yield* writeLog(session, [
						{
							action,
							bundleId: row.bundleId,
							conceptId: row.id,
							allowed: false,
							ruleId: decision.ruleId,
							reason: decision.reason,
						},
					]);
					return yield* Effect.fail(NOT_AVAILABLE);
				}
				const scope = yield* resolveScope(session, rules, undefined);
				if (!scope.effective.some((entry) => entry.bundleId === row.bundleId)) {
					yield* writeLog(session, [
						{
							action,
							bundleId: row.bundleId,
							conceptId: row.id,
							allowed: false,
							ruleId: null,
							reason: "Bundle not in the session's selection.",
						},
					]);
					return yield* Effect.fail(
						`${row.bundleId} is not in this session's selection; call choose_knowledge to add it.`,
					);
				}
				yield* writeLog(session, [
					{
						action,
						bundleId: row.bundleId,
						conceptId: row.id,
						allowed: true,
						ruleId: decision.ruleId,
						reason: decision.reason,
					},
				]);
				return { row, rules, scope };
			});

			const linked = Effect.fnUntraced(function* (
				session: AuthSession,
				rules: ReadonlyArray<Rule>,
				row: ConceptRow,
				direction: "outgoing" | "incoming",
			) {
				const pairs =
					direction === "outgoing"
						? yield* db
								.select({
									label: conceptLinks.label,
									toPath: conceptLinks.toPath,
									other: concepts,
								})
								.from(conceptLinks)
								.innerJoin(concepts, eq(concepts.id, conceptLinks.toConceptId))
								.where(eq(conceptLinks.fromConceptId, row.id))
								.pipe(Effect.orDie)
						: yield* db
								.select({
									label: conceptLinks.label,
									toPath: conceptLinks.toPath,
									other: concepts,
								})
								.from(conceptLinks)
								.innerJoin(concepts, eq(concepts.id, conceptLinks.fromConceptId))
								.where(eq(conceptLinks.toConceptId, row.id))
								.pipe(Effect.orDie);
				const visible = pairs.filter(
					(pair) =>
						decide(
							rules,
							session.principal,
							pair.other.bundleId,
							pair.other.sensitivity,
						).allowed,
				);
				return {
					visible: visible.map((pair): LinkedConcept => ({
						id: pair.other.id,
						title: pair.other.title,
						type: pair.other.type,
						description: pair.other.description,
						label: pair.label,
					})),
					withheldPaths: new Set(
						pairs
							.filter((pair) => !visible.includes(pair))
							// Stored paths may keep `.md`; resolved link targets never do.
							.map((pair) => conceptPath(pair.other.path)),
					),
				};
			});

			const open = Effect.fn("Knowledge.open")(function* (session: AuthSession, id: string) {
				const { row, rules } = yield* gate(session, id, "open");
				const { visible, withheldPaths } = yield* linked(session, rules, row, "outgoing");
				return {
					id: row.id,
					bundle: row.bundleId,
					path: row.path,
					type: row.type,
					title: row.title,
					description: row.description,
					sensitivity: row.sensitivity,
					tags: row.tags,
					frontmatter: row.frontmatter,
					body: withholdLinks(row.path, row.body, (toPath) => !withheldPaths.has(toPath)),
					links: visible,
					withheldLinks: withheldPaths.size,
				} satisfies ConceptView;
			});

			const links = Effect.fn("Knowledge.links")(function* (
				session: AuthSession,
				id: string,
				direction: "outgoing" | "incoming",
			) {
				const { row, rules } = yield* gate(session, id, "follow_link");
				const { visible } = yield* linked(session, rules, row, direction);
				return { concept: row.id, links: visible };
			});

			const sessionLog = Effect.fn("Knowledge.sessionLog")(function* (
				session: AuthSession,
				limit: number,
			) {
				const rows = yield* db
					.select()
					.from(accessLog)
					.where(eq(accessLog.sessionId, session.sessionId))
					.orderBy(desc(accessLog.id))
					.limit(Math.min(Math.max(Math.trunc(limit), 1), 500))
					.pipe(Effect.orDie);
				// Denied entries keep their bundle but neither the concept id nor the
				// deciding rule: both would tell the caller that a guessed path exists
				// and how sensitive it is. Admins see the full entry in the admin API.
				return rows.map((row): LogView => ({
					at: row.createdAt.toISOString(),
					action: row.action,
					decision: row.decision,
					bundle: row.bundleId,
					concept: row.decision === "allowed" ? row.conceptId : null,
					query: row.query,
					reason: row.decision === "allowed" ? row.reason : "Not available to you.",
				}));
			});

			/** Whether a bundle is in the session's selection; an empty selection allows all. */
			const inSelection = Effect.fnUntraced(function* (
				session: AuthSession,
				bundleId: string,
			) {
				const selection = yield* db
					.select({ bundleId: sessionBundles.bundleId })
					.from(sessionBundles)
					.where(eq(sessionBundles.sessionId, session.sessionId))
					.pipe(Effect.orDie);
				return selection.length === 0 || selection.some((row) => row.bundleId === bundleId);
			});

			/**
			 * Readable levels of a bundle (none when the session has not selected
			 * it) and the level of each of its concepts.
			 */
			const fileScope = Effect.fnUntraced(function* (session: AuthSession, bundleId: string) {
				const rules = yield* loadRules;
				const selected = unrestricted(session) || (yield* inSelection(session, bundleId));
				const levels: ReadonlyArray<Sensitivity> = unrestricted(session)
					? sensitivities
					: selected
						? readableLevels(rules, session.principal, bundleId)
						: [];
				const rows = yield* db
					.select({ path: concepts.path, sensitivity: concepts.sensitivity })
					.from(concepts)
					.where(eq(concepts.bundleId, bundleId))
					.pipe(Effect.orDie);
				// Files are matched by their exact path, so `Profile.MD` or `profile`
				// never borrow the level of the indexed `profile.md`; links use the
				// concept path that `withholdLinks` hands over.
				const levelOfFile = new Map(rows.map((row) => [row.path, row.sensitivity]));
				const levelOf = new Map(
					rows.map((row) => [conceptPath(row.path), row.sensitivity]),
				);
				const readable = (path: string) => {
					const level = levelOfFile.get(path);
					return level === undefined
						? levels.length === sensitivities.length
						: levels.includes(level);
				};
				return { rules, selected, levels, levelOf, levelOfFile, readable };
			});

			const fileRead = Effect.fn("Knowledge.fileRead")(function* (
				session: AuthSession,
				bundleId: string,
				path: string,
			) {
				const { rules, selected, levels, levelOf, levelOfFile, readable } =
					yield* fileScope(session, bundleId);
				const level = levelOfFile.get(path);
				const conceptId = level === undefined ? null : `${bundleId}/${conceptPath(path)}`;
				const allowed = levels.length > 0 && readable(path);
				const decision = unrestricted(session)
					? { ruleId: null, reason: "Admin console session." }
					: !selected
						? {
								ruleId: null,
								reason: "The bundle is not in this session's selection.",
							}
						: level === undefined
							? {
									ruleId: null,
									reason: allowed
										? "Full access to the bundle."
										: "Files outside the concept index need full access to the bundle.",
								}
							: decide(rules, session.principal, bundleId, level);
				const log = (allowedNow: boolean, reason: string) =>
					writeLog(session, [
						{
							action: "open",
							bundleId,
							conceptId,
							allowed: allowedNow,
							ruleId: decision.ruleId,
							reason,
						},
					]);
				if (!allowed) {
					yield* log(false, decision.reason);
					return yield* Effect.fail(FILE_NOT_AVAILABLE);
				}
				const keep = (toPath: string) => {
					const target = levelOf.get(toPath);
					return target === undefined || levels.includes(target);
				};
				return Effect.fnUntraced(function* (file: {
					readonly path: string;
					readonly content: string;
				}) {
					const served = parseOkfDocument(file.path, file.content).sensitivity;
					// The read is logged only once the stored level is known, so a
					// stale index never leaves an "allowed" entry for a refused file.
					if (!levels.includes(served)) {
						yield* log(
							false,
							`The stored file is ${served}, above what this session may read.`,
						);
						return yield* Effect.fail(FILE_NOT_AVAILABLE);
					}
					yield* log(true, decision.reason);
					return withholdLinks(conceptPath(file.path), file.content, keep);
				});
			});

			const fileFilter = Effect.fn("Knowledge.fileFilter")(function* (
				session: AuthSession,
				bundleId: string,
				paths: ReadonlyArray<string>,
			) {
				const { levels, readable } = yield* fileScope(session, bundleId);
				if (levels.length === 0) {
					return yield* Effect.fail(FILE_NOT_AVAILABLE);
				}
				return paths.filter(readable);
			});

			const fileWrite = Effect.fn("Knowledge.fileWrite")(function* (
				session: AuthSession,
				bundleId: string,
				write?: { readonly path: string; readonly content: string },
			) {
				if (unrestricted(session)) {
					return undefined;
				}
				if (!(yield* inSelection(session, bundleId))) {
					return yield* Effect.fail(FILE_NOT_AVAILABLE);
				}
				const bundle = yield* db.query.bundles
					.findFirst({ where: { id: bundleId }, columns: { ownerTeam: true } })
					.pipe(Effect.orDie);
				const owner = bundle?.ownerTeam ?? null;
				if (owner === null || owner !== session.principal.teamId) {
					return yield* Effect.fail(
						"Only the team that owns this bundle can change its files.",
					);
				}
				// Writers must read every level, so a deny rule on the bundle also
				// stops its owner team from changing files it may not see.
				const rules = yield* loadRules;
				if (
					readableLevels(rules, session.principal, bundleId).length !==
					sensitivities.length
				) {
					return yield* Effect.fail(
						"Changing files needs read access to every level of this bundle.",
					);
				}
				if (
					write !== undefined &&
					parseOkfDocument(write.path, write.content).sensitivity !== "confidential"
				) {
					return yield* Effect.fail(
						"Write content as 'sensitivity: confidential' (or leave it out). Only an admin, in the console, can publish content at a lower level.",
					);
				}
				return undefined;
			});

			return Knowledge.of({
				catalog,
				select,
				search,
				open,
				links,
				sessionLog,
				fileRead,
				fileFilter,
				fileWrite,
			});
		}),
	);
}
