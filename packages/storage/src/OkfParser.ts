import type { Sensitivity } from "@opencap/db";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Predicate from "effect/Predicate";
import * as Schema from "effect/Schema";
import * as YAML from "yaml";

export class InvalidBundlePath extends Schema.TaggedError<
	InvalidBundlePath,
	{ readonly brand: unique symbol }
>()("InvalidBundlePath", {
	path: Schema.String,
	reason: Schema.String,
}) {}

export interface ParsedLink {
	readonly toPath: string;
	readonly label: string | null;
}

export interface ParsedOkfDocument {
	readonly okfVersion: string | null;
	readonly type: string | null;
	readonly title: string;
	readonly description: string | null;
	readonly sensitivity: Sensitivity;
	readonly tags: ReadonlyArray<string>;
	readonly aliases: ReadonlyArray<string>;
	readonly frontmatter: Schema.JsonObject;
	readonly body: string;
	readonly generatedAt: Date | null;
	readonly staleAfter: Date | null;
	readonly links: ReadonlyArray<ParsedLink>;
}

const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const markdownLinkRegex = /(?<!!)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const headingRegex = /^#\s+(.+)$/m;

const validSensitivities = new Set<string>(["public", "internal", "confidential"]);

const isSensitivity = (value: Schema.Json | undefined): value is Sensitivity =>
	Predicate.isString(value) && validSensitivities.has(value);

const hasControlChar = (value: string): boolean => {
	for (let i = 0; i < value.length; i += 1) {
		const code = value.charCodeAt(i);
		if (code < 0x20 || code === 0x7f) return true;
	}
	return false;
};

/**
 * Validates and normalizes a relative file path inside a bundle. Rejects
 * absolute paths, backslashes, traversal segments, empty segments and control
 * characters.
 */
export const normalizeBundleFilePath = Effect.fnUntraced(function* (raw: string) {
	const trimmed = raw.trim();
	if (trimmed.length === 0) {
		return yield* new InvalidBundlePath({ path: raw, reason: "Path must not be empty" });
	}
	if (trimmed.startsWith("/") || trimmed.endsWith("/")) {
		return yield* new InvalidBundlePath({
			path: raw,
			reason: "Path must be relative and not start or end with '/'",
		});
	}
	if (trimmed.includes("\\") || hasControlChar(trimmed)) {
		return yield* new InvalidBundlePath({
			path: raw,
			reason: "Path contains forbidden characters",
		});
	}
	const segments = trimmed.split("/");
	for (const segment of segments) {
		if (segment.length === 0 || segment === "." || segment === "..") {
			return yield* new InvalidBundlePath({
				path: raw,
				reason: "Path must not contain empty, '.' or '..' segments",
			});
		}
	}
	return segments.join("/");
});

/** Reserved OKF files (`index.md` in any directory and root `log.md`) are not concepts. */
export const isReservedOkfFile = (path: string): boolean =>
	path === "index.md" || path.endsWith("/index.md") || path === "log.md";

/** Whether a bundle file should be indexed in the `concepts` table. */
export const isConceptFile = (path: string): boolean =>
	path.endsWith(".md") && !isReservedOkfFile(path);

/** The concept ID for a bundle file path (e.g. `account/ferrostahl/profile/company-profile`). */
export const conceptIdFor = (bundleId: string, path: string): string =>
	`${bundleId}/${path.endsWith(".md") ? path.slice(0, -3) : path}`;

const decodeJsonObject = Schema.decodeUnknownOption(Schema.JsonObject);

const parseYamlFrontmatter = (yamlBlock: string): Schema.JsonObject => {
	const doc = YAML.parseDocument(yamlBlock);
	if (doc.errors.length > 0) return {};
	return Option.getOrElse(decodeJsonObject(doc.toJSON()), () => ({}));
};

const parseDate = (value: Schema.Json | undefined): Date | null => {
	if (!Predicate.isString(value) || value.trim().length === 0) return null;
	const parsed = DateTime.make(value);
	return Option.isSome(parsed) ? DateTime.toDateUtc(parsed.value) : null;
};

const parseString = (value: Schema.Json | undefined): string | null =>
	Predicate.isString(value) && value.trim().length > 0 ? value.trim() : null;

const parseStringArray = (value: Schema.Json | undefined): ReadonlyArray<string> => {
	if (!Array.isArray(value)) return [];
	return value
		.filter((item): item is string => Predicate.isString(item) && item.trim().length > 0)
		.map((item) => item.trim());
};

const parseOkfVersion = (value: Schema.Json | undefined): string | null =>
	Predicate.isString(value)
		? value.trim() || null
		: Predicate.isNumber(value)
			? String(value)
			: null;

const parseGeneratedAt = (value: Schema.Json | undefined): Date | null => {
	const obj = decodeJsonObject(value);
	if (Option.isSome(obj)) {
		return parseDate(obj.value["at"]);
	}
	return parseDate(value);
};

const stemFromPath = (path: string): string => {
	const file = path.split("/").at(-1) ?? path;
	return file.endsWith(".md") ? file.slice(0, -3) : file;
};

/** Resolves a relative Markdown link from `fromPath` inside a bundle; returns null if outside or external. */
const resolveRelativeMarkdownPath = (fromPath: string, href: string): string | null => {
	const cleanHref = href.split("#")[0]?.split("?")[0]?.trim() ?? "";
	if (
		cleanHref.length === 0 ||
		cleanHref.endsWith("/") ||
		cleanHref.startsWith("/") ||
		/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleanHref)
	) {
		return null;
	}
	const baseSegments = fromPath.split("/").slice(0, -1);
	for (const part of cleanHref.split("/")) {
		if (part === "" || part === ".") continue;
		if (part === "..") {
			if (baseSegments.length === 0) return null;
			baseSegments.pop();
		} else {
			baseSegments.push(part);
		}
	}
	const resolved = baseSegments.join("/");
	return resolved.endsWith(".md") ? resolved : null;
};

const extractLinks = (fromPath: string, body: string): ReadonlyArray<ParsedLink> => {
	const seen = new Map<string, string | null>();
	for (const match of body.matchAll(markdownLinkRegex)) {
		const rawLabel = match[1]?.trim() ?? "";
		const rawHref = match[2] ?? "";
		const toPath = resolveRelativeMarkdownPath(fromPath, rawHref);
		if (toPath === null || isReservedOkfFile(toPath)) continue;
		if (!seen.has(toPath)) {
			seen.set(toPath, rawLabel.length > 0 ? rawLabel : null);
		}
	}
	return Array.from(seen.entries(), ([toPath, label]) => ({ toPath, label }));
};

/**
 * Parses an OKF 0.2 Markdown document. Uses forgiving defaults when frontmatter
 * is incomplete or absent so drafts edited in the Console or via MCP always
 * save cleanly.
 */
export const parseOkfDocument = (path: string, raw: string): ParsedOkfDocument => {
	const match = frontmatterRegex.exec(raw);
	const body = match === null ? raw : raw.slice(match[0].length);
	const frontmatter = match === null ? {} : parseYamlFrontmatter(match[1] ?? "");

	const headingTitle = headingRegex.exec(body)?.[1]?.trim();
	const title = parseString(frontmatter["title"]) ?? headingTitle ?? stemFromPath(path);
	const sensitivityRaw = frontmatter["sensitivity"];

	return {
		okfVersion: parseOkfVersion(frontmatter["okf_version"]),
		type: parseString(frontmatter["type"]),
		title,
		description: parseString(frontmatter["description"]),
		// A missing or unknown level fails closed: only readers of every level see it.
		sensitivity: isSensitivity(sensitivityRaw) ? sensitivityRaw : "confidential",
		tags: parseStringArray(frontmatter["tags"]),
		aliases: parseStringArray(frontmatter["aliases"]).map((alias) =>
			alias.endsWith(".md") ? alias.slice(0, -3) : alias,
		),
		frontmatter,
		body,
		generatedAt: parseGeneratedAt(frontmatter["generated"]),
		staleAfter: parseDate(frontmatter["stale_after"]),
		links: extractLinks(path, body),
	};
};
