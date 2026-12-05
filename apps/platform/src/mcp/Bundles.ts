import { BundleFile, BundleFileSummary } from "@opencap/api";
import { CurrentSession } from "@opencap/auth";
import type {
	BundleFileAlreadyExists,
	BundleFileNotFound,
	BundleNotFound,
	InvalidBundlePath,
	StorageError,
} from "@opencap/storage";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { BundleAccess, type WriteDenied } from "../access/BundleAccess.ts";
import { toBundleFile, toBundleFileSummary } from "../api/convert.ts";

class BundleToolError extends Schema.TaggedError<
	BundleToolError,
	{ readonly brand: unique symbol }
>()("BundleToolError", {
	message: Schema.String,
}) {}

const ListBundleFiles = Tool.make("list_bundle_files", {
	description:
		"Lists the Markdown files of a selected knowledge bundle that this user may read (e.g. bundleId 'account/ferrostahl').",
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
		"Reads a Markdown file from a selected knowledge bundle (e.g. bundleId 'account/ferrostahl', path 'profile/company-profile.md').",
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
		"Creates or updates a Markdown file in a selected knowledge bundle this user may edit, and updates its indexed concept metadata. Concepts must be written with 'sensitivity: confidential' in their frontmatter (or none, which means confidential); only an admin can publish them at a lower level.",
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
	description: "Deletes a Markdown file from a selected knowledge bundle this user may edit.",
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

const toolError = (message: string) => Effect.fail(new BundleToolError({ message }));

/**
 * Turns access and storage failures into tool errors. A bundle the session
 * may not see, or has not selected, gets the same message as one that does
 * not exist, and a file it may not read the same as a missing file.
 */
const mapErrors = <A, R>(
	effect: Effect.Effect<
		A,
		| BundleNotFound
		| BundleFileNotFound
		| BundleFileAlreadyExists
		| InvalidBundlePath
		| StorageError
		| WriteDenied,
		R
	>,
) =>
	effect.pipe(
		Effect.catchTags({
			BundleNotFound: (error) =>
				toolError(
					`Bundle not found or not selected: ${error.bundleId}. Use list_bundles and choose_knowledge.`,
				),
			BundleFileNotFound: (error) =>
				toolError(`File not found in ${error.bundleId}: ${error.path}`),
			BundleFileAlreadyExists: (error) =>
				toolError(`File already exists in ${error.bundleId}: ${error.path}`),
			InvalidBundlePath: (error) => toolError(error.reason),
			WriteDenied: (error) =>
				toolError(`Not allowed to change ${error.bundleId}: ${error.reason}`),
			StorageError: (error) => Effect.die(error),
		}),
	);

/**
 * The bundle tools. They reach bundles only through `BundleAccess`, which
 * applies the access policy and the session's selection on every call.
 */
export const BundlesHandlers = BundlesToolkit.toLayer(
	Effect.gen(function* () {
		const access = yield* BundleAccess;
		return {
			list_bundle_files: Effect.fn("Mcp.list_bundle_files")(function* ({ bundleId }) {
				const files = yield* mapErrors(access.listFiles(bundleId));
				return { bundleId, files: files.map(toBundleFileSummary) };
			}),

			read_bundle_file: Effect.fn("Mcp.read_bundle_file")(function* ({ bundleId, path }) {
				return toBundleFile(yield* mapErrors(access.readFile(bundleId, path)));
			}),

			write_bundle_file: Effect.fn("Mcp.write_bundle_file")(function* ({
				bundleId,
				path,
				content,
			}) {
				return toBundleFile(yield* mapErrors(access.writeFile(bundleId, path, content)));
			}),

			delete_bundle_file: Effect.fn("Mcp.delete_bundle_file")(function* ({ bundleId, path }) {
				yield* mapErrors(access.deleteFile(bundleId, path));
				return { bundleId, path, deleted: true };
			}),
		};
	}),
);
