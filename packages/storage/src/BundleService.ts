import {
	bundles,
	conceptAliases,
	conceptLinks,
	concepts,
	Db,
	teams,
	type BundleGroup,
} from "@opencap/db";
import { and, asc, eq, inArray } from "drizzle-orm";
import * as Arr from "effect/Array";
import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Schema from "effect/Schema";
import { BundleStore, type StorageError } from "./BundleStore.ts";
import {
	conceptIdFor,
	type InvalidBundlePath,
	isConceptFile,
	normalizeBundleFilePath,
	parseOkfDocument,
} from "./OkfParser.ts";

export class BundleNotFound extends Schema.TaggedError<
	BundleNotFound,
	{ readonly brand: unique symbol }
>()("BundleNotFound", {
	bundleId: Schema.String,
}) {}

export class BundleFileNotFound extends Schema.TaggedError<
	BundleFileNotFound,
	{ readonly brand: unique symbol }
>()("BundleFileNotFound", {
	bundleId: Schema.String,
	path: Schema.String,
}) {}

export class BundleFileAlreadyExists extends Schema.TaggedError<
	BundleFileAlreadyExists,
	{ readonly brand: unique symbol }
>()("BundleFileAlreadyExists", {
	bundleId: Schema.String,
	path: Schema.String,
}) {}

export class TeamNotFound extends Schema.TaggedError<
	TeamNotFound,
	{ readonly brand: unique symbol }
>()("TeamNotFound", {
	teamId: Schema.String,
}) {}

export type BundleRow = typeof bundles.$inferSelect;

export interface BundleFileEntry {
	readonly path: string;
	readonly sizeBytes: number;
	readonly etag: string;
	readonly updatedAt: DateTime.Utc;
}

export interface BundleFileContent extends BundleFileEntry {
	readonly content: string;
}

export interface UpsertBundleInput {
	readonly group: BundleGroup;
	readonly name: string;
	readonly title: string;
	readonly description: string;
	readonly ownerTeam?: string | null | undefined;
}

export interface UpdateBundlePatch {
	readonly title?: string | undefined;
	readonly description?: string | undefined;
	readonly ownerTeam?: string | null | undefined;
}

export interface WriteFileOptions {
	readonly createOnly?: boolean | undefined;
}

/**
 * D1 allows at most 100 bound parameters per query. Link rows bind 4 values
 * each, so 20 rows stay well under it.
 */
const MAX_ROWS_PER_INSERT = 20;
/** Paths per `IN (...)` when re-resolving links, leaving room for the other bindings. */
const MAX_PATHS_PER_UPDATE = 90;

const bundlePrefix = (bundleId: string) => `${bundleId}/`;
const objectKey = (bundleId: string, path: string) => `${bundleId}/${path}`;

/**
 * Coordinates knowledge bundle storage in R2 (`BundleStore`) with indexed
 * metadata, concepts, links and aliases in D1 (`Db`).
 */
export class BundleService extends Context.Service<
	BundleService,
	{
		readonly listBundles: Effect.Effect<ReadonlyArray<BundleRow>>;
		readonly getBundle: (bundleId: string) => Effect.Effect<BundleRow, BundleNotFound>;
		readonly upsertBundle: (input: UpsertBundleInput) => Effect.Effect<BundleRow, TeamNotFound>;
		readonly updateBundle: (
			bundleId: string,
			patch: UpdateBundlePatch,
		) => Effect.Effect<BundleRow, BundleNotFound | TeamNotFound>;
		readonly deleteBundle: (
			bundleId: string,
		) => Effect.Effect<void, BundleNotFound | StorageError>;
		readonly listFiles: (
			bundleId: string,
		) => Effect.Effect<ReadonlyArray<BundleFileEntry>, BundleNotFound | StorageError>;
		readonly readFile: (
			bundleId: string,
			path: string,
		) => Effect.Effect<
			BundleFileContent,
			BundleNotFound | BundleFileNotFound | InvalidBundlePath | StorageError
		>;
		readonly writeFile: (
			bundleId: string,
			path: string,
			content: string,
			options?: WriteFileOptions,
		) => Effect.Effect<
			BundleFileContent,
			BundleNotFound | BundleFileAlreadyExists | InvalidBundlePath | StorageError
		>;
		readonly deleteFile: (
			bundleId: string,
			path: string,
		) => Effect.Effect<
			void,
			BundleNotFound | BundleFileNotFound | InvalidBundlePath | StorageError
		>;
	}
>()("@opencap/storage/BundleService") {
	static readonly layer = Layer.effect(
		BundleService,
		Effect.gen(function* () {
			const db = yield* Db;
			const store = yield* BundleStore;

			const requireBundle = Effect.fn("BundleService.requireBundle")(function* (
				bundleId: string,
			) {
				const [row] = yield* db
					.select()
					.from(bundles)
					.where(eq(bundles.id, bundleId))
					.pipe(Effect.orDie);
				if (row === undefined) {
					return yield* new BundleNotFound({ bundleId });
				}
				return row;
			});

			const requireTeam = Effect.fn("BundleService.requireTeam")(function* (
				teamId: string | null | undefined,
			): Effect.fn.Return<void, TeamNotFound> {
				if (teamId === undefined || teamId === null) return undefined;
				const [team] = yield* db
					.select({ id: teams.id })
					.from(teams)
					.where(eq(teams.id, teamId))
					.pipe(Effect.orDie);
				if (team === undefined) {
					return yield* new TeamNotFound({ teamId });
				}
				return undefined;
			});

			const recomputeStats = Effect.fn("BundleService.recomputeStats")(function* (
				bundleId: string,
				okfVersion?: string | null,
			) {
				const prefix = bundlePrefix(bundleId);
				const [objects, conceptRows] = yield* Effect.all([
					store.list(prefix),
					db
						.select({ id: concepts.id })
						.from(concepts)
						.where(eq(concepts.bundleId, bundleId))
						.pipe(Effect.orDie),
				]);
				const sizeBytes = objects.reduce((sum, obj) => sum + obj.sizeBytes, 0);
				const now = DateTime.toDateUtc(yield* DateTime.now);
				yield* db
					.update(bundles)
					.set({
						conceptCount: conceptRows.length,
						sizeBytes,
						updatedAt: now,
						okfVersion,
					})
					.where(eq(bundles.id, bundleId))
					.pipe(Effect.orDie);
			});

			/**
			 * Re-resolves incoming `concept_links` in `bundleId` for the given target
			 * `.md` paths using set-based updates (one per distinct resolved target),
			 * with exact concept file paths taking precedence over aliases.
			 */
			const resolveIncomingLinks = Effect.fn("BundleService.resolveIncomingLinks")(function* (
				bundleId: string,
				affectedPaths: ReadonlyArray<string>,
			) {
				const uniquePaths = Array.from(new Set(affectedPaths));
				if (uniquePaths.length === 0) return;

				const [bundleConcepts, bundleAliases] = yield* Effect.all([
					db
						.select({ id: concepts.id, path: concepts.path })
						.from(concepts)
						.where(eq(concepts.bundleId, bundleId))
						.pipe(Effect.orDie),
					db
						.select({
							alias: conceptAliases.alias,
							conceptId: conceptAliases.conceptId,
						})
						.from(conceptAliases)
						.where(eq(conceptAliases.bundleId, bundleId))
						.pipe(Effect.orDie),
				]);

				const byPath = new Map(bundleConcepts.map((c) => [c.path, c.id]));
				const byAlias = new Map(bundleAliases.map((a) => [a.alias, a.conceptId]));
				const bundleConceptSubquery = db
					.select({ id: concepts.id })
					.from(concepts)
					.where(eq(concepts.bundleId, bundleId));

				const pathsByTarget = new Map<string | null, Array<string>>();
				for (const targetPath of uniquePaths) {
					const stem = targetPath.endsWith(".md") ? targetPath.slice(0, -3) : targetPath;
					// Exact file path always takes precedence over aliases.
					const resolvedId = byPath.get(targetPath) ?? byAlias.get(stem) ?? null;
					const group = pathsByTarget.get(resolvedId);
					if (group === undefined) {
						pathsByTarget.set(resolvedId, [targetPath]);
					} else {
						group.push(targetPath);
					}
				}

				for (const [targetConceptId, paths] of pathsByTarget) {
					yield* Effect.forEach(
						Arr.chunksOf(paths, MAX_PATHS_PER_UPDATE),
						(chunk) =>
							db
								.update(conceptLinks)
								.set({ toConceptId: targetConceptId })
								.where(
									and(
										inArray(conceptLinks.fromConceptId, bundleConceptSubquery),
										inArray(conceptLinks.toPath, chunk),
									),
								)
								.pipe(Effect.orDie),
						{ discard: true },
					);
				}
			});

			const indexConceptFile = Effect.fn("BundleService.indexConceptFile")(function* (
				bundleId: string,
				path: string,
				content: string,
			) {
				const parsed = parseOkfDocument(path, content);
				const id = conceptIdFor(bundleId, path);

				const previousAliases = yield* db
					.select({ alias: conceptAliases.alias })
					.from(conceptAliases)
					.where(eq(conceptAliases.conceptId, id))
					.pipe(Effect.orDie);

				yield* db
					.insert(concepts)
					.values({
						id,
						bundleId,
						path,
						type: parsed.type,
						title: parsed.title,
						description: parsed.description,
						sensitivity: parsed.sensitivity,
						tags: [...parsed.tags],
						frontmatter: parsed.frontmatter,
						body: parsed.body,
						generatedAt: parsed.generatedAt,
						staleAfter: parsed.staleAfter,
					})
					.onConflictDoUpdate({
						target: concepts.id,
						set: {
							type: parsed.type,
							title: parsed.title,
							description: parsed.description,
							sensitivity: parsed.sensitivity,
							tags: [...parsed.tags],
							frontmatter: parsed.frontmatter,
							body: parsed.body,
							generatedAt: parsed.generatedAt,
							staleAfter: parsed.staleAfter,
						},
					})
					.pipe(Effect.orDie);

				// Replace aliases for this concept.
				yield* db
					.delete(conceptAliases)
					.where(eq(conceptAliases.conceptId, id))
					.pipe(Effect.orDie);
				yield* Effect.forEach(
					Arr.chunksOf(parsed.aliases, MAX_ROWS_PER_INSERT),
					(chunk) =>
						db
							.insert(conceptAliases)
							.values(chunk.map((alias) => ({ bundleId, alias, conceptId: id })))
							.onConflictDoUpdate({
								target: [conceptAliases.bundleId, conceptAliases.alias],
								set: { conceptId: id },
							})
							.pipe(Effect.orDie),
					{ discard: true },
				);

				// Replace outgoing links for this concept, resolving targets inside the same bundle.
				yield* db
					.delete(conceptLinks)
					.where(eq(conceptLinks.fromConceptId, id))
					.pipe(Effect.orDie);

				if (parsed.links.length > 0) {
					const [bundleConcepts, bundleAliases] = yield* Effect.all([
						db
							.select({ id: concepts.id, path: concepts.path })
							.from(concepts)
							.where(eq(concepts.bundleId, bundleId))
							.pipe(Effect.orDie),
						db
							.select({
								alias: conceptAliases.alias,
								conceptId: conceptAliases.conceptId,
							})
							.from(conceptAliases)
							.where(eq(conceptAliases.bundleId, bundleId))
							.pipe(Effect.orDie),
					]);
					const byPath = new Map(bundleConcepts.map((c) => [c.path, c.id]));
					const byAlias = new Map(bundleAliases.map((a) => [a.alias, a.conceptId]));

					const rows = parsed.links.map((link) => {
						const stem = link.toPath.endsWith(".md")
							? link.toPath.slice(0, -3)
							: link.toPath;
						const toConceptId = byPath.get(link.toPath) ?? byAlias.get(stem) ?? null;
						return {
							fromConceptId: id,
							toPath: link.toPath,
							toConceptId,
							label: link.label,
						};
					});
					yield* Effect.forEach(
						Arr.chunksOf(rows, MAX_ROWS_PER_INSERT),
						(chunk) => db.insert(conceptLinks).values(chunk).pipe(Effect.orDie),
						{ discard: true },
					);
				}

				// Re-resolve incoming links for this path, removed aliases, and newly added aliases.
				yield* resolveIncomingLinks(bundleId, [
					path,
					...previousAliases.map((a) => `${a.alias}.md`),
					...parsed.aliases.map((alias) => `${alias}.md`),
				]);
			});

			return BundleService.of({
				listBundles: db.select().from(bundles).orderBy(asc(bundles.id)).pipe(Effect.orDie),

				getBundle: requireBundle,

				upsertBundle: Effect.fn("BundleService.upsertBundle")(function* (
					input: UpsertBundleInput,
				) {
					yield* requireTeam(input.ownerTeam);
					const id = `${input.group}/${input.name}`;
					const now = DateTime.toDateUtc(yield* DateTime.now);
					const [row] = yield* db
						.insert(bundles)
						.values({
							id,
							group: input.group,
							title: input.title,
							description: input.description,
							ownerTeam: input.ownerTeam ?? null,
							updatedAt: now,
						})
						.onConflictDoUpdate({
							target: bundles.id,
							set: {
								title: input.title,
								description: input.description,
								ownerTeam: input.ownerTeam,
								updatedAt: now,
							},
						})
						.returning()
						.pipe(Effect.orDie);
					return row!;
				}),

				updateBundle: Effect.fn("BundleService.updateBundle")(function* (
					bundleId: string,
					patch: UpdateBundlePatch,
				) {
					yield* requireBundle(bundleId);
					yield* requireTeam(patch.ownerTeam);
					const now = DateTime.toDateUtc(yield* DateTime.now);
					const [row] = yield* db
						.update(bundles)
						.set({
							title: patch.title,
							description: patch.description,
							ownerTeam: patch.ownerTeam,
							updatedAt: now,
						})
						.where(eq(bundles.id, bundleId))
						.returning()
						.pipe(Effect.orDie);
					if (row === undefined) {
						return yield* new BundleNotFound({ bundleId });
					}
					return row;
				}),

				deleteBundle: Effect.fn("BundleService.deleteBundle")(function* (bundleId: string) {
					yield* requireBundle(bundleId);
					yield* store.deletePrefix(bundlePrefix(bundleId));
					yield* db.delete(bundles).where(eq(bundles.id, bundleId)).pipe(Effect.orDie);
				}),

				listFiles: Effect.fn("BundleService.listFiles")(function* (bundleId: string) {
					yield* requireBundle(bundleId);
					const prefix = bundlePrefix(bundleId);
					const objects = yield* store.list(prefix);
					return objects
						.map((obj) => ({
							path: obj.key.startsWith(prefix)
								? obj.key.slice(prefix.length)
								: obj.key,
							sizeBytes: obj.sizeBytes,
							etag: obj.etag,
							updatedAt: obj.updatedAt,
						}))
						.toSorted((a, b) => Order.String(a.path, b.path));
				}),

				readFile: Effect.fn("BundleService.readFile")(function* (
					bundleId: string,
					rawPath: string,
				) {
					const path = yield* normalizeBundleFilePath(rawPath);
					yield* requireBundle(bundleId);
					const stored = yield* store.get(objectKey(bundleId, path));
					if (Option.isNone(stored)) {
						return yield* new BundleFileNotFound({ bundleId, path });
					}
					return {
						path,
						content: stored.value.content,
						sizeBytes: stored.value.sizeBytes,
						etag: stored.value.etag,
						updatedAt: stored.value.updatedAt,
					};
				}),

				writeFile: Effect.fn("BundleService.writeFile")(function* (
					bundleId: string,
					rawPath: string,
					content: string,
					options?: WriteFileOptions,
				) {
					const path = yield* normalizeBundleFilePath(rawPath);
					yield* requireBundle(bundleId);
					const key = objectKey(bundleId, path);
					let stored;
					if (options?.createOnly === true) {
						const created = yield* store.putIfAbsent(key, content);
						if (Option.isNone(created)) {
							return yield* new BundleFileAlreadyExists({ bundleId, path });
						}
						stored = created.value;
					} else {
						stored = yield* store.put(key, content);
					}

					let okfVersion: string | null | undefined = undefined;
					if (path === "index.md") {
						okfVersion = parseOkfDocument(path, content).okfVersion;
					} else if (isConceptFile(path)) {
						yield* indexConceptFile(bundleId, path, content);
					}

					yield* recomputeStats(bundleId, okfVersion);

					return {
						path,
						content: stored.content,
						sizeBytes: stored.sizeBytes,
						etag: stored.etag,
						updatedAt: stored.updatedAt,
					};
				}),

				deleteFile: Effect.fn("BundleService.deleteFile")(function* (
					bundleId: string,
					rawPath: string,
				): Effect.fn.Return<
					void,
					BundleNotFound | BundleFileNotFound | InvalidBundlePath | StorageError
				> {
					const path = yield* normalizeBundleFilePath(rawPath);
					yield* requireBundle(bundleId);
					const key = objectKey(bundleId, path);
					const existing = yield* store.get(key);
					if (Option.isNone(existing)) {
						return yield* new BundleFileNotFound({ bundleId, path });
					}
					yield* store.delete(key);
					if (isConceptFile(path)) {
						const id = conceptIdFor(bundleId, path);
						const removedAliases = yield* db
							.select({ alias: conceptAliases.alias })
							.from(conceptAliases)
							.where(eq(conceptAliases.conceptId, id))
							.pipe(Effect.orDie);
						yield* db.delete(concepts).where(eq(concepts.id, id)).pipe(Effect.orDie);
						yield* resolveIncomingLinks(bundleId, [
							path,
							...removedAliases.map((a) => `${a.alias}.md`),
						]);
					}
					yield* recomputeStats(bundleId, path === "index.md" ? null : undefined);
					return undefined;
				}),
			});
		}),
	);
}
