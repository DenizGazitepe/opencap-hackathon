import type { R2Bucket as CfR2Bucket } from "@cloudflare/workers-types";
import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Order from "effect/Order";
import * as Schema from "effect/Schema";

export class StorageError extends Schema.TaggedError<
	StorageError,
	{ readonly brand: unique symbol }
>()("StorageError", {
	operation: Schema.String,
	key: Schema.String,
	cause: Schema.Defect(),
}) {}

export interface StoredObjectSummary {
	readonly key: string;
	readonly sizeBytes: number;
	readonly etag: string;
	readonly updatedAt: DateTime.Utc;
}

export interface StoredObject extends StoredObjectSummary {
	readonly content: string;
}

const encoder = new TextEncoder();

const computeMemoryEtag = (content: string): string => {
	let h1 = 0xdeadbeef;
	let h2 = 0x41c6ce57;
	for (let i = 0; i < content.length; i += 1) {
		const ch = content.charCodeAt(i);
		h1 = Math.imul(h1 ^ ch, 2654435761);
		h2 = Math.imul(h2 ^ ch, 1597334677);
	}
	h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
	h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
	return `${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0).toString(16).padStart(8, "0")}`;
};

/**
 * Object storage for knowledge bundle files. Backed by Cloudflare R2 in
 * production (`BundleStore.layerR2`) and an in-memory map in tests
 * (`BundleStore.layerMemory`).
 */
export class BundleStore extends Context.Service<
	BundleStore,
	{
		readonly list: (
			prefix: string,
		) => Effect.Effect<ReadonlyArray<StoredObjectSummary>, StorageError>;
		readonly get: (key: string) => Effect.Effect<Option.Option<StoredObject>, StorageError>;
		readonly put: (key: string, content: string) => Effect.Effect<StoredObject, StorageError>;
		readonly putIfAbsent: (
			key: string,
			content: string,
		) => Effect.Effect<Option.Option<StoredObject>, StorageError>;
		readonly delete: (key: string) => Effect.Effect<void, StorageError>;
		readonly deletePrefix: (prefix: string) => Effect.Effect<void, StorageError>;
	}
>()("@opencap/storage/BundleStore") {
	static readonly layerR2 = (bucket: CfR2Bucket) =>
		Layer.succeed(
			BundleStore,
			BundleStore.of({
				list: Effect.fn("BundleStore.list")(function* (prefix: string) {
					const results: Array<StoredObjectSummary> = [];
					let cursor: string | undefined = undefined;
					while (true) {
						const page = yield* Effect.tryPromise({
							try: () =>
								bucket.list(cursor === undefined ? { prefix } : { prefix, cursor }),
							catch: (cause) =>
								new StorageError({ operation: "list", key: prefix, cause }),
						});
						for (const obj of page.objects) {
							results.push({
								key: obj.key,
								sizeBytes: obj.size,
								etag: obj.etag,
								updatedAt: DateTime.fromDateUnsafe(obj.uploaded),
							});
						}
						if (!page.truncated) break;
						cursor = page.cursor;
					}
					return results;
				}),

				get: Effect.fn("BundleStore.get")(function* (key: string) {
					const obj = yield* Effect.tryPromise({
						try: () => bucket.get(key),
						catch: (cause) => new StorageError({ operation: "get", key, cause }),
					});
					if (obj === null) return Option.none();
					const content = yield* Effect.tryPromise({
						try: () => obj.text(),
						catch: (cause) => new StorageError({ operation: "get.text", key, cause }),
					});
					return Option.some({
						key: obj.key,
						content,
						sizeBytes: obj.size,
						etag: obj.etag,
						updatedAt: DateTime.fromDateUnsafe(obj.uploaded),
					});
				}),

				put: Effect.fn("BundleStore.put")(function* (key: string, content: string) {
					const obj = yield* Effect.tryPromise({
						try: () =>
							bucket.put(key, content, {
								httpMetadata: {
									contentType: key.endsWith(".md")
										? "text/markdown; charset=utf-8"
										: "text/plain; charset=utf-8",
								},
							}),
						catch: (cause) => new StorageError({ operation: "put", key, cause }),
					});
					return {
						key: obj.key,
						content,
						sizeBytes: obj.size,
						etag: obj.etag,
						updatedAt: DateTime.fromDateUnsafe(obj.uploaded),
					};
				}),

				putIfAbsent: Effect.fn("BundleStore.putIfAbsent")(function* (
					key: string,
					content: string,
				) {
					const obj = yield* Effect.tryPromise({
						try: () =>
							bucket.put(key, content, {
								onlyIf: { etagDoesNotMatch: "*" },
								httpMetadata: {
									contentType: key.endsWith(".md")
										? "text/markdown; charset=utf-8"
										: "text/plain; charset=utf-8",
								},
							}),
						catch: (cause) =>
							new StorageError({ operation: "putIfAbsent", key, cause }),
					});
					if (obj === null) return Option.none();
					return Option.some({
						key: obj.key,
						content,
						sizeBytes: obj.size,
						etag: obj.etag,
						updatedAt: DateTime.fromDateUnsafe(obj.uploaded),
					});
				}),

				delete: Effect.fn("BundleStore.delete")(function* (key: string) {
					yield* Effect.tryPromise({
						try: () => bucket.delete(key),
						catch: (cause) => new StorageError({ operation: "delete", key, cause }),
					});
				}),

				deletePrefix: Effect.fn("BundleStore.deletePrefix")(function* (prefix: string) {
					let cursor: string | undefined = undefined;
					while (true) {
						const page = yield* Effect.tryPromise({
							try: () =>
								bucket.list(cursor === undefined ? { prefix } : { prefix, cursor }),
							catch: (cause) =>
								new StorageError({
									operation: "deletePrefix.list",
									key: prefix,
									cause,
								}),
						});
						const keys = page.objects.map((obj) => obj.key);
						if (keys.length > 0) {
							yield* Effect.tryPromise({
								try: () => bucket.delete(keys),
								catch: (cause) =>
									new StorageError({
										operation: "deletePrefix.delete",
										key: prefix,
										cause,
									}),
							});
						}
						if (!page.truncated) break;
						cursor = page.cursor;
					}
				}),
			}),
		);

	static readonly layerMemory = Layer.effect(
		BundleStore,
		Effect.sync(() => {
			const objects = new Map<string, StoredObject>();
			return BundleStore.of({
				list: (prefix) =>
					Effect.sync(() =>
						Array.from(objects.values())
							.filter((obj) => obj.key.startsWith(prefix))
							.map(({ key, sizeBytes, etag, updatedAt }) => ({
								key,
								sizeBytes,
								etag,
								updatedAt,
							}))
							.toSorted((a, b) => Order.String(a.key, b.key)),
					),

				get: (key) => Effect.sync(() => Option.fromNullishOr(objects.get(key))),

				put: Effect.fn("BundleStore.memory.put")(function* (key: string, content: string) {
					const etag = computeMemoryEtag(content);
					const updatedAt = yield* DateTime.now;
					const stored: StoredObject = {
						key,
						content,
						sizeBytes: encoder.encode(content).byteLength,
						etag,
						updatedAt,
					};
					objects.set(key, stored);
					return stored;
				}),

				putIfAbsent: Effect.fn("BundleStore.memory.putIfAbsent")(function* (
					key: string,
					content: string,
				) {
					const updatedAt = yield* DateTime.now;
					if (objects.has(key)) return Option.none();
					const etag = computeMemoryEtag(content);
					const stored: StoredObject = {
						key,
						content,
						sizeBytes: encoder.encode(content).byteLength,
						etag,
						updatedAt,
					};
					objects.set(key, stored);
					return Option.some(stored);
				}),

				delete: (key) =>
					Effect.sync(() => {
						objects.delete(key);
					}),

				deletePrefix: (prefix) =>
					Effect.sync(() => {
						for (const key of objects.keys()) {
							if (key.startsWith(prefix)) objects.delete(key);
						}
					}),
			});
		}),
	);
}
