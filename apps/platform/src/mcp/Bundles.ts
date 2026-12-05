import { Bundle, BundleFile, BundleFileSummary } from "@opencap/api";
import { CurrentSession } from "@opencap/auth";
import { BundleService } from "@opencap/storage";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";

class BundleToolError extends Schema.TaggedError<
	BundleToolError,
	{ readonly brand: unique symbol }
>()("BundleToolError", {
	message: Schema.String,
}) {}

const ListBundles = Tool.make("list_bundles", {
	description: "Lists all registered knowledge bundles hosted in object storage.",
	parameters: Tool.EmptyParams,
	success: Schema.Struct({ bundles: Schema.Array(Bundle) }),
	dependencies: [CurrentSession],
});

const ListBundleFiles = Tool.make("list_bundle_files", {
	description:
		"Lists all Markdown files stored in a knowledge bundle (e.g. bundleId 'account/ferrostahl').",
	parameters: Schema.Struct({
		bundleId: Schema.NonEmptyString,
	}),
	success: Schema.Struct({
		bundleId: Schema.String,
		files: Schema.Array(BundleFileSummary),
	}),
	failure: BundleToolError,
	dependencies: [CurrentSession],
});

const ReadBundleFile = Tool.make("read_bundle_file", {
	description:
		"Reads a Markdown file from a knowledge bundle in object storage (e.g. bundleId 'account/ferrostahl', path 'profile/company-profile.md').",
	parameters: Schema.Struct({
		bundleId: Schema.NonEmptyString,
		path: Schema.NonEmptyString,
	}),
	success: BundleFile,
	failure: BundleToolError,
	dependencies: [CurrentSession],
});

const WriteBundleFile = Tool.make("write_bundle_file", {
	description:
		"Creates or updates a Markdown file in a knowledge bundle in object storage and updates its indexed concept metadata.",
	parameters: Schema.Struct({
		bundleId: Schema.NonEmptyString,
		path: Schema.NonEmptyString,
		content: Schema.String,
	}),
	success: BundleFile,
	failure: BundleToolError,
	dependencies: [CurrentSession],
});

const DeleteBundleFile = Tool.make("delete_bundle_file", {
	description: "Deletes a Markdown file from a knowledge bundle in object storage.",
	parameters: Schema.Struct({
		bundleId: Schema.NonEmptyString,
		path: Schema.NonEmptyString,
	}),
	success: Schema.Struct({
		bundleId: Schema.String,
		path: Schema.String,
		deleted: Schema.Boolean,
	}),
	failure: BundleToolError,
	dependencies: [CurrentSession],
});

export const BundlesToolkit = Toolkit.make(
	ListBundles,
	ListBundleFiles,
	ReadBundleFile,
	WriteBundleFile,
	DeleteBundleFile,
);

export const BundlesHandlers = BundlesToolkit.toLayer(
	Effect.gen(function* () {
		const service = yield* BundleService;
		return {
			list_bundles: Effect.fn("Mcp.list_bundles")(function* () {
				yield* CurrentSession;
				const rows = yield* service.listBundles;
				return {
					bundles: rows.map(
						(row) =>
							new Bundle({
								id: row.id,
								group: row.group,
								title: row.title,
								description: row.description,
								ownerTeam: row.ownerTeam,
								okfVersion: row.okfVersion,
								conceptCount: row.conceptCount,
								sizeBytes: row.sizeBytes,
								registeredAt: DateTime.fromDateUnsafe(row.registeredAt),
								updatedAt: DateTime.fromDateUnsafe(row.updatedAt),
							}),
					),
				};
			}),

			list_bundle_files: Effect.fn("Mcp.list_bundle_files")(function* ({ bundleId }) {
				yield* CurrentSession;
				const files = yield* service.listFiles(bundleId).pipe(
					Effect.catchTags({
						BundleNotFound: () =>
							Effect.fail(
								new BundleToolError({ message: `Bundle not found: ${bundleId}` }),
							),
						StorageError: (error) => Effect.die(error),
					}),
				);
				return {
					bundleId,
					files: files.map(
						(file) =>
							new BundleFileSummary({
								path: file.path,
								sizeBytes: file.sizeBytes,
								etag: file.etag,
								updatedAt: file.updatedAt,
							}),
					),
				};
			}),

			read_bundle_file: Effect.fn("Mcp.read_bundle_file")(function* ({ bundleId, path }) {
				yield* CurrentSession;
				const file = yield* service.readFile(bundleId, path).pipe(
					Effect.catchTags({
						BundleNotFound: () =>
							Effect.fail(
								new BundleToolError({ message: `Bundle not found: ${bundleId}` }),
							),
						BundleFileNotFound: () =>
							Effect.fail(
								new BundleToolError({
									message: `File not found in ${bundleId}: ${path}`,
								}),
							),
						InvalidBundlePath: (error) =>
							Effect.fail(new BundleToolError({ message: error.reason })),
						StorageError: (error) => Effect.die(error),
					}),
				);
				return new BundleFile({
					path: file.path,
					content: file.content,
					sizeBytes: file.sizeBytes,
					etag: file.etag,
					updatedAt: file.updatedAt,
				});
			}),

			write_bundle_file: Effect.fn("Mcp.write_bundle_file")(function* ({
				bundleId,
				path,
				content,
			}) {
				yield* CurrentSession;
				const file = yield* service.writeFile(bundleId, path, content).pipe(
					Effect.catchTags({
						BundleNotFound: () =>
							Effect.fail(
								new BundleToolError({ message: `Bundle not found: ${bundleId}` }),
							),
						BundleFileAlreadyExists: () =>
							Effect.fail(
								new BundleToolError({
									message: `File already exists in ${bundleId}: ${path}`,
								}),
							),
						InvalidBundlePath: (error) =>
							Effect.fail(new BundleToolError({ message: error.reason })),
						StorageError: (error) => Effect.die(error),
					}),
				);
				return new BundleFile({
					path: file.path,
					content: file.content,
					sizeBytes: file.sizeBytes,
					etag: file.etag,
					updatedAt: file.updatedAt,
				});
			}),

			delete_bundle_file: Effect.fn("Mcp.delete_bundle_file")(function* ({ bundleId, path }) {
				yield* CurrentSession;
				yield* service.deleteFile(bundleId, path).pipe(
					Effect.catchTags({
						BundleNotFound: () =>
							Effect.fail(
								new BundleToolError({ message: `Bundle not found: ${bundleId}` }),
							),
						BundleFileNotFound: () =>
							Effect.fail(
								new BundleToolError({
									message: `File not found in ${bundleId}: ${path}`,
								}),
							),
						InvalidBundlePath: (error) =>
							Effect.fail(new BundleToolError({ message: error.reason })),
						StorageError: (error) => Effect.die(error),
					}),
				);
				return { bundleId, path, deleted: true };
			}),
		};
	}),
);
