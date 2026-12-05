/* oxlint-disable effect/noNodeBuiltinImport, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNewPromise -- Local filesystem adapter. */
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import * as Effect from "effect/Effect";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import { loadR2Evidence } from "./R2Evidence.ts";

export const defaultBundleRoot = fileURLToPath(
	new URL("../../local-data/bundles", import.meta.url),
);

export async function loadConfiguredConcepts(env: Record<string, string | undefined>) {
	const bucket = env["LOCAL_MCP_R2_BUCKET"];
	const directory = env["LOCAL_MCP_BUNDLES"];
	if (bucket === undefined) {
		const root = directory ?? defaultBundleRoot;
		return { concepts: await loadLocalConcepts(root), source: `Markdown directory ${root}` };
	}
	const accountId = env["CLOUDFLARE_ACCOUNT_ID"];
	const token = env["CLOUDFLARE_API_TOKEN"];
	if (!bucket || !accountId || !token) {
		throw new Error(
			"R2 requires LOCAL_MCP_R2_BUCKET, CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN.",
		);
	}
	if (directory !== undefined) {
		throw new Error("Set only one of LOCAL_MCP_R2_BUCKET or LOCAL_MCP_BUNDLES.");
	}
	const configuredPrefix = env["LOCAL_MCP_R2_PREFIX"]?.replace(/\/+$/, "") ?? "";
	const prefix = configuredPrefix ? `${configuredPrefix}/` : "";
	if (configuredPrefix.split("/").some((part) => part === "." || part === "..")) {
		throw new Error("LOCAL_MCP_R2_PREFIX cannot contain dot path segments.");
	}
	const jurisdiction = env["LOCAL_MCP_R2_JURISDICTION"];
	const concepts = await Effect.runPromise(
		loadR2Evidence({ accountId, bucket, token, prefix, jurisdiction }).pipe(
			Effect.provide(FetchHttpClient.layer),
		),
	);
	return { concepts, source: `Cloudflare R2 bucket ${bucket}${prefix ? ` at ${prefix}` : ""}` };
}

async function loadLocalConcepts(root: string) {
	const entries = await readdir(root, { withFileTypes: true, recursive: true });
	const files = [];

	for (const entry of entries) {
		if (!entry.isFile() || !entry.name.endsWith(".md")) continue;
		const path = join(entry.parentPath, entry.name);
		const parts = relative(root, path).split(sep);
		const bundleId = parts[0];
		if (parts.length < 2 || !bundleId) continue;

		const id = parts.join("/").slice(0, -".md".length);
		files.push({ id, bundleId, path });
	}

	if (files.length === 0) {
		throw new Error(
			`No Markdown concepts found in ${root}. Use a directory with one subfolder per bundle.`,
		);
	}

	return Promise.all(
		files.map(async ({ id, bundleId, path }) => ({
			id,
			bundleId,
			markdown: await readFile(path, "utf8"),
		})),
	);
}
