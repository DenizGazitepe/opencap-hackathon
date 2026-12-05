import { BundleFile, BundleFileSummary } from "@opencap/api";
import type { BundleFileContent, BundleFileEntry } from "@opencap/storage";

/** Bundle files as the MCP file tools return them. */

export const toBundleFileSummary = (entry: BundleFileEntry) =>
	new BundleFileSummary({
		path: entry.path,
		sizeBytes: entry.sizeBytes,
		etag: entry.etag,
		updatedAt: entry.updatedAt,
	});

export const toBundleFile = (file: BundleFileContent) =>
	new BundleFile({
		path: file.path,
		content: file.content,
		sizeBytes: file.sizeBytes,
		etag: file.etag,
		updatedAt: file.updatedAt,
	});
