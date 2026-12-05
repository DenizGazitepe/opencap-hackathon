/**
 * Pure helpers for OKF 0.2 bundles, shared by the Worker and the registration
 * script: concept paths, relative links and reserved files.
 */

/** `index.md` and `log.md` are reserved OKF files, never concepts. */
export const isReservedFile = (path: string): boolean => {
	const name = path.split("/").at(-1) ?? "";
	return name === "index.md" || name === "log.md";
};

/** A bundle-relative concept path without `.md`, such as `items/rise-path`. */
export const conceptPath = (file: string): string => file.replace(/^\/+/, "").replace(/\.md$/i, "");

/** Splits a concept id such as `portfolio/sap/items/rise-path` into bundle id and path. */
export const splitConceptId = (
	id: string,
): { readonly bundleId: string; readonly path: string } | undefined => {
	const parts = id
		.trim()
		.replace(/^\/+/, "")
		.replace(/\.md$/i, "")
		.split("/")
		.filter((part) => part.length > 0);
	if (parts.length < 3) {
		return undefined;
	}
	return { bundleId: `${parts[0]}/${parts[1]}`, path: parts.slice(2).join("/") };
};

const MARKDOWN_LINK = /\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

/**
 * Resolves a relative Markdown link from the concept at `fromPath` to a
 * bundle-relative concept path. Returns undefined for external links, anchors,
 * folders, reserved files and links that leave the bundle.
 */
export const resolveLink = (fromPath: string, href: string): string | undefined => {
	const target = href.split("#")[0]!.split("?")[0]!;
	if (target.length === 0 || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.endsWith("/")) {
		return undefined;
	}
	if (!/\.md$/i.test(target) || isReservedFile(target)) {
		return undefined;
	}
	const base = target.startsWith("/") ? [] : fromPath.split("/").slice(0, -1);
	const segments = [...base];
	for (const segment of decodeURI(target).split("/")) {
		if (segment === "" || segment === ".") {
			continue;
		}
		if (segment === "..") {
			if (segments.length === 0) {
				return undefined;
			}
			segments.pop();
			continue;
		}
		segments.push(segment);
	}
	return segments.length === 0 ? undefined : conceptPath(segments.join("/"));
};

export interface MarkdownLink {
	readonly label: string;
	readonly href: string;
	readonly toPath: string;
}

/** The relative links of a concept body that point at other concepts of its bundle. */
export const extractLinks = (fromPath: string, body: string): ReadonlyArray<MarkdownLink> => {
	const links: Array<MarkdownLink> = [];
	for (const match of body.matchAll(MARKDOWN_LINK)) {
		const toPath = resolveLink(fromPath, match[2]!);
		if (toPath !== undefined) {
			links.push({ label: match[1]!, href: match[2]!, toPath });
		}
	}
	return links;
};

/**
 * Replaces every link of `body` whose target `keep` rejects with a neutral
 * marker, so neither its label nor its path reaches a caller who may not read
 * the target.
 */
export const withholdLinks = (
	fromPath: string,
	body: string,
	keep: (toPath: string) => boolean,
): string =>
	body.replace(MARKDOWN_LINK, (link, _label: string, href: string) => {
		const toPath = resolveLink(fromPath, href);
		return toPath === undefined || keep(toPath) ? link : "[link withheld]";
	});
