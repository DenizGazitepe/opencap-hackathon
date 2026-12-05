import { type AuthSession, CurrentSession } from "@opencap/auth";
import {
	type AccessAction,
	accessLog,
	accessRules,
	concepts,
	Db,
	sensitivities,
	type Sensitivity,
	sessionBundles,
} from "@opencap/db";
import {
	type BundleFileAlreadyExists,
	type BundleFileContent,
	type BundleFileEntry,
	BundleFileNotFound,
	BundleNotFound,
	type BundleRow,
	BundleService,
	conceptIdFor,
	type InvalidBundlePath,
	isConceptFile,
	normalizeBundleFilePath,
	parseOkfDocument,
	type StorageError,
	type WriteFileOptions,
} from "@opencap/storage";
import { asc, eq } from "drizzle-orm";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import {
	type AccessRule,
	type Decision,
	decide,
	decideAllLevels,
	readableLevels,
	rulesFor,
} from "./Policy.ts";

/**
 * The session may see the bundle but not change it, or it tried to write a
 * concept below `confidential`. Only raised for bundles the session can
 * already see, so it reveals nothing about hidden content.
 */
export class WriteDenied extends Schema.TaggedError<
	WriteDenied,
	{ readonly brand: unique symbol }
>()("WriteDenied", {
	bundleId: Schema.String,
	reason: Schema.String,
}) {}

/** A bundle as one session sees it. */
export interface VisibleBundle {
	readonly row: BundleRow;
	/** The sensitivity levels the session's user may read, lowest first. */
	readonly readable: ReadonlyArray<Sensitivity>;
	/** Whether the user may write and delete files in it. */
	readonly writable: boolean;
	/** Whether the session has selected it; only selected bundles serve content. */
	readonly selected: boolean;
}

/**
 * What the current session may do. Admin sessions (the console) are
 * `unrestricted` and manage every bundle; every other session is bound by
 * the rules that match its user and by its own bundle selection.
 */
interface Access {
	readonly session: AuthSession;
	readonly unrestricted: boolean;
	readonly rules: ReadonlyArray<AccessRule>;
	readonly selected: ReadonlySet<string>;
}

const allowedBy = (reason: string): Decision => ({ allowed: true, ruleId: null, reason });
const deniedBy = (reason: string): Decision => ({ allowed: false, ruleId: null, reason });

/**
 * Whether the rules let this file be read. A concept needs its own level; a
 * concept the index has no level for counts as confidential. Any other file,
 * such as `index.md` (which lists every concept's title), needs every level.
 */
const readDecision = (
	rules: ReadonlyArray<AccessRule>,
	bundleId: string,
	path: string,
	level: Sensitivity | undefined,
): Decision =>
	isConceptFile(path)
		? decide(rules, bundleId, level ?? "confidential", "read")
		: decideAllLevels(rules, bundleId, "read");

/**
 * The only way the platform's agent-facing surfaces (MCP tools and the
 * `/api/bundles` routes) reach bundle content. It wraps `BundleService` and
 * checks the current session against the access policy (`access_rules`) and
 * the session's bundle selection (`session_bundles`) on every call, then
 * records the decision in `access_log`.
 *
 * Bundles a session may not see, and files it may not read, fail exactly as
 * if they did not exist, so their ids, paths and titles never leak.
 *
 * Every method needs the request's `CurrentSession`, on purpose: the policy
 * is evaluated for whoever is calling, on each call.
 *
 * @effect-expect-leaking CurrentSession
 */
export class BundleAccess extends Context.Service<
	BundleAccess,
	{
		/** Every bundle the session's user may read at some level, selected or not. */
		readonly listBundles: Effect.Effect<ReadonlyArray<VisibleBundle>, never, CurrentSession>;
		/** One visible bundle's metadata. */
		readonly getBundle: (
			bundleId: string,
		) => Effect.Effect<BundleRow, BundleNotFound, CurrentSession>;
		/** Replaces the session's selection; fails on a bundle it may not see. */
		readonly selectBundles: (
			bundleIds: ReadonlyArray<string>,
		) => Effect.Effect<ReadonlyArray<string>, BundleNotFound, CurrentSession>;
		/** The files of a selected bundle that the session may read. */
		readonly listFiles: (
			bundleId: string,
		) => Effect.Effect<
			ReadonlyArray<BundleFileEntry>,
			BundleNotFound | StorageError,
			CurrentSession
		>;
		readonly readFile: (
			bundleId: string,
			path: string,
		) => Effect.Effect<
			BundleFileContent,
			BundleNotFound | BundleFileNotFound | InvalidBundlePath | StorageError,
			CurrentSession
		>;
		readonly writeFile: (
			bundleId: string,
			path: string,
			content: string,
			options?: WriteFileOptions,
		) => Effect.Effect<
			BundleFileContent,
			| BundleNotFound
			| BundleFileAlreadyExists
			| InvalidBundlePath
			| StorageError
			| WriteDenied,
			CurrentSession
		>;
		readonly deleteFile: (
			bundleId: string,
			path: string,
		) => Effect.Effect<
			void,
			BundleNotFound | BundleFileNotFound | InvalidBundlePath | StorageError | WriteDenied,
			CurrentSession
		>;
	}
>()("@opencap/platform/access/BundleAccess") {
	static readonly layer = Layer.effect(
		BundleAccess,
		Effect.gen(function* () {
			const db = yield* Db;
			const service = yield* BundleService;

			const currentAccess = Effect.gen(function* () {
				const session = yield* CurrentSession;
				if (session.kind === "admin") {
					return {
						session,
						unrestricted: true,
						rules: [],
						selected: new Set(),
					} satisfies Access;
				}
				const [allRules, selection] = yield* Effect.all([
					db.select().from(accessRules).orderBy(asc(accessRules.id)),
					db
						.select({ bundleId: sessionBundles.bundleId })
						.from(sessionBundles)
						.where(eq(sessionBundles.sessionId, session.sessionId)),
				]).pipe(Effect.orDie);
				return {
					session,
					unrestricted: false,
					rules: rulesFor(allRules, session.principal),
					selected: new Set(selection.map((row) => row.bundleId)),
				} satisfies Access;
			});

			/** Writes one decision to the access log. Admin sessions are not logged. */
			const record = (
				access: Access,
				entry: {
					readonly action: AccessAction;
					readonly bundleId: string | null;
					readonly conceptId?: string | null | undefined;
					readonly decision: Decision;
				},
			) =>
				access.unrestricted
					? Effect.void
					: db
							.insert(accessLog)
							.values({
								sessionId: access.session.sessionId,
								userId: access.session.principal.userId,
								action: entry.action,
								bundleId: entry.bundleId,
								conceptId: entry.conceptId ?? null,
								decision: entry.decision.allowed ? "allowed" : "denied",
								ruleId: entry.decision.ruleId,
								reason: entry.decision.reason,
							})
							.pipe(Effect.orDie, Effect.asVoid);

			/**
			 * The bundle, when the session may see it and, for content, has
			 * selected it. Otherwise logs why and fails as if it did not exist.
			 */
			const requireBundle = Effect.fnUntraced(function* (
				access: Access,
				bundleId: string,
				action: AccessAction,
				needsSelection: boolean,
			): Effect.fn.Return<BundleRow, BundleNotFound> {
				const deny = (decision: Decision) =>
					Effect.andThen(
						record(access, { action, bundleId, decision }),
						Effect.fail(new BundleNotFound({ bundleId })),
					);
				const row = yield* service
					.getBundle(bundleId)
					.pipe(
						Effect.catchTag("BundleNotFound", () =>
							deny(deniedBy("The bundle does not exist.")),
						),
					);
				if (access.unrestricted) return row;
				if (readableLevels(access.rules, bundleId).length === 0) {
					return yield* deny(decide(access.rules, bundleId, "public", "read"));
				}
				if (needsSelection && !access.selected.has(bundleId)) {
					return yield* deny(
						deniedBy("The bundle is not selected in this session (select_bundles)."),
					);
				}
				return row;
			});

			/** Sensitivity of each indexed concept of a bundle, by file path. */
			const conceptLevels = (bundleId: string) =>
				db
					.select({ path: concepts.path, sensitivity: concepts.sensitivity })
					.from(concepts)
					.where(eq(concepts.bundleId, bundleId))
					.pipe(
						Effect.orDie,
						Effect.map(
							(rows) => new Map(rows.map((row) => [row.path, row.sensitivity])),
						),
					);

			const conceptLevel = (bundleId: string, path: string) =>
				db
					.select({ sensitivity: concepts.sensitivity })
					.from(concepts)
					.where(eq(concepts.id, conceptIdFor(bundleId, path)))
					.pipe(
						Effect.orDie,
						Effect.map(([row]) => row?.sensitivity),
					);

			/** Writing needs write access to every level, and agents write only confidential concepts. */
			const requireWritable = Effect.fnUntraced(function* (
				access: Access,
				bundleId: string,
				path: string,
				action: "write" | "delete",
				content: string | undefined,
			): Effect.fn.Return<void, WriteDenied> {
				if (access.unrestricted) return undefined;
				const conceptId = isConceptFile(path) ? conceptIdFor(bundleId, path) : null;
				const deny = (decision: Decision) =>
					Effect.andThen(
						record(access, { action, bundleId, conceptId, decision }),
						Effect.fail(new WriteDenied({ bundleId, reason: decision.reason })),
					);
				const writable = decideAllLevels(access.rules, bundleId, "write");
				if (!writable.allowed) {
					return yield* deny(writable);
				}
				// Agents publish nothing: whatever they write is confidential, so
				// no copy, rewrite or delete-and-recreate can move content to a level
				// other teams may read. Admins lower a level in the console.
				if (
					content !== undefined &&
					conceptId !== null &&
					parseOkfDocument(path, content).sensitivity !== "confidential"
				) {
					return yield* deny(
						deniedBy(
							"Agents may only write confidential concepts (sensitivity: confidential); an admin can lower it.",
						),
					);
				}
				return yield* record(access, { action, bundleId, conceptId, decision: writable });
			});

			return BundleAccess.of({
				listBundles: Effect.gen(function* () {
					const access = yield* currentAccess;
					const rows = yield* service.listBundles;
					if (access.unrestricted) {
						return rows.map((row) => ({
							row,
							readable: sensitivities,
							writable: true,
							selected: true,
						}));
					}
					const visible = rows.flatMap((row) => {
						const readable = readableLevels(access.rules, row.id);
						return readable.length === 0
							? []
							: [
									{
										row,
										readable,
										writable: decideAllLevels(access.rules, row.id, "write")
											.allowed,
										selected: access.selected.has(row.id),
									},
								];
					});
					yield* record(access, {
						action: "list_bundles",
						bundleId: null,
						decision: allowedBy(
							`Listed the ${visible.length} bundles this user may read.`,
						),
					});
					return visible;
				}).pipe(Effect.withSpan("BundleAccess.listBundles")),

				getBundle: Effect.fn("BundleAccess.getBundle")(function* (bundleId: string) {
					const access = yield* currentAccess;
					const row = yield* requireBundle(access, bundleId, "list_bundles", false);
					yield* record(access, {
						action: "list_bundles",
						bundleId,
						decision: allowedBy("Read the bundle's description."),
					});
					return row;
				}),

				selectBundles: Effect.fn("BundleAccess.selectBundles")(function* (
					bundleIds: ReadonlyArray<string>,
				) {
					const access = yield* currentAccess;
					const unique = Array.from(new Set(bundleIds)).toSorted();
					for (const bundleId of unique) {
						yield* requireBundle(access, bundleId, "select_bundles", false);
					}
					const sessionId = access.session.sessionId;
					yield* db
						.delete(sessionBundles)
						.where(eq(sessionBundles.sessionId, sessionId))
						.pipe(Effect.orDie);
					yield* Effect.forEach(
						unique,
						(bundleId) =>
							db
								.insert(sessionBundles)
								.values({ sessionId, bundleId })
								.onConflictDoNothing()
								.pipe(
									Effect.orDie,
									Effect.andThen(
										record(access, {
											action: "select_bundles",
											bundleId,
											decision: allowedBy("Selected for this session."),
										}),
									),
								),
						{ discard: true },
					);
					return unique;
				}),

				listFiles: Effect.fn("BundleAccess.listFiles")(function* (bundleId: string) {
					const access = yield* currentAccess;
					yield* requireBundle(access, bundleId, "list_files", true);
					const files = yield* service.listFiles(bundleId);
					if (access.unrestricted) return files;
					const levels = yield* conceptLevels(bundleId);
					const visible = files.filter(
						(file) =>
							readDecision(access.rules, bundleId, file.path, levels.get(file.path))
								.allowed,
					);
					yield* record(access, {
						action: "list_files",
						bundleId,
						decision: allowedBy(
							`Listed ${visible.length} files; ${files.length - visible.length} hidden by policy.`,
						),
					});
					return visible;
				}),

				readFile: Effect.fn("BundleAccess.readFile")(function* (
					bundleId: string,
					rawPath: string,
				) {
					const path = yield* normalizeBundleFilePath(rawPath);
					const access = yield* currentAccess;
					yield* requireBundle(access, bundleId, "open", true);
					if (access.unrestricted) return yield* service.readFile(bundleId, path);
					const concept = isConceptFile(path);
					const deny = (decision: Decision) =>
						Effect.andThen(
							record(access, {
								action: "open",
								bundleId,
								conceptId: concept ? conceptIdFor(bundleId, path) : null,
								decision,
							}),
							Effect.fail(new BundleFileNotFound({ bundleId, path })),
						);
					const level = concept ? yield* conceptLevel(bundleId, path) : undefined;
					const indexed = readDecision(access.rules, bundleId, path, level);
					if (!indexed.allowed) return yield* deny(indexed);
					const file = yield* service.readFile(bundleId, path);
					// The index can lag the stored object (a write in flight, or a
					// failed reindex), so the level in the bytes served must pass too.
					const decision = concept
						? decide(
								access.rules,
								bundleId,
								parseOkfDocument(path, file.content).sensitivity,
								"read",
							)
						: indexed;
					if (!decision.allowed) return yield* deny(decision);
					yield* record(access, {
						action: "open",
						bundleId,
						conceptId: concept ? conceptIdFor(bundleId, path) : null,
						decision,
					});
					return file;
				}),

				writeFile: Effect.fn("BundleAccess.writeFile")(function* (
					bundleId: string,
					rawPath: string,
					content: string,
					options?: WriteFileOptions,
				) {
					const path = yield* normalizeBundleFilePath(rawPath);
					const access = yield* currentAccess;
					yield* requireBundle(access, bundleId, "write", true);
					yield* requireWritable(access, bundleId, path, "write", content);
					return yield* service.writeFile(bundleId, path, content, options);
				}),

				deleteFile: Effect.fn("BundleAccess.deleteFile")(function* (
					bundleId: string,
					rawPath: string,
				) {
					const path = yield* normalizeBundleFilePath(rawPath);
					const access = yield* currentAccess;
					yield* requireBundle(access, bundleId, "delete", true);
					yield* requireWritable(access, bundleId, path, "delete", undefined);
					return yield* service.deleteFile(bundleId, path);
				}),
			});
		}),
	);
}
