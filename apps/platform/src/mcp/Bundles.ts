import { BundleFile, BundleFileSummary } from "@opencap/api";
import { CurrentSession } from "@opencap/auth";
import { BundleService } from "@opencap/storage";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { Knowledge } from "../knowledge/Knowledge.ts";

class BundleToolError extends Schema.TaggedError<
	BundleToolError,
	{ readonly brand: unique symbol }
>()("BundleToolError", {
	message: Schema.String,
}) {}

const ListBundleFiles = Tool.make("list_bundle_files", {
	description:
		"Lists the Markdown files of a knowledge bundle that you may read (e.g. bundleId 'account/ferrostahl').",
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
		"Reads a Markdown file from a knowledge bundle, if the access policy lets you read it (e.g. bundleId 'account/ferrostahl', path 'profile/company-profile.md'). Links to files you may not read are withheld.",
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
		"Creates or updates a Markdown file in a knowledge bundle and updates its indexed concept metadata. Only the team that owns the bundle may write, and only content marked 'sensitivity: confidential' (or unmarked, which means confidential); an admin publishes it at a lower level in the console.",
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
	description:
		"Deletes a Markdown file from a knowledge bundle. Only the team that owns the bundle may delete.",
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
	ListBundleFiles,
	ReadBundleFile,
	WriteBundleFile,
	DeleteBundleFile,
);

const denied = (message: string) => new BundleToolError({ message });

export const BundlesHandlers = BundlesToolkit.toLayer(
	Effect.gen(function* () {
		const service = yield* BundleService;
		const knowledge = yield* Knowledge;
		return {
			list_bundle_files: Effect.fn("Mcp.list_bundle_files")(function* ({ bundleId }) {
				const session = yield* CurrentSession;
				// A missing bundle fails like one the session may not use, so
				// guesses do not reveal which bundles exist.
				const files = yield* service.listFiles(bundleId).pipe(
					Effect.catchTags({
						BundleNotFound: () =>
							Effect.fail(denied("File not found, or not available to you.")),
						StorageError: (error) => Effect.die(error),
					}),
				);
				const readable = new Set(
					yield* knowledge
						.fileFilter(
							session,
							bundleId,
							files.map((file) => file.path),
						)
						.pipe(Effect.mapError(denied)),
				);
				return {
					bundleId,
					files: files
						.filter((file) => readable.has(file.path))
						.map(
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
				const session = yield* CurrentSession;
				const serve = yield* knowledge
					.fileRead(session, bundleId, path)
					.pipe(Effect.mapError(denied));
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
					content: yield* serve(file).pipe(Effect.mapError(denied)),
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
				const session = yield* CurrentSession;
				yield* knowledge
					.fileWrite(session, bundleId, { path, content })
					.pipe(Effect.mapError(denied));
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
				const session = yield* CurrentSession;
				yield* knowledge.fileWrite(session, bundleId).pipe(Effect.mapError(denied));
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
