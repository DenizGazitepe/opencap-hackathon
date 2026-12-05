/**
 * Turns free text into FTS5 query strings. Every term is quoted, so FTS5
 * syntax in the input (operators, column filters, `*`) is never interpreted.
 */

const STOPWORDS = new Set([
	"a",
	"an",
	"and",
	"are",
	"as",
	"at",
	"be",
	"by",
	"der",
	"die",
	"das",
	"for",
	"from",
	"how",
	"in",
	"is",
	"it",
	"of",
	"on",
	"or",
	"our",
	"the",
	"to",
	"und",
	"was",
	"we",
	"what",
	"which",
	"who",
	"with",
]);

const WORD = /[\p{L}\p{N}]+/gu;

/** Quoted FTS5 terms of `query`: `"quoted phrases"` stay phrases, other words become terms. */
export const ftsTerms = (query: string): ReadonlyArray<string> => {
	const terms: Array<string> = [];
	for (const match of query.matchAll(/"([^"]+)"|([^\s"]+)/gu)) {
		const words = (match[1] ?? match[2] ?? "").toLowerCase().match(WORD) ?? [];
		if (match[1] !== undefined && words.length > 1) {
			terms.push(`"${words.join(" ")}"`);
			continue;
		}
		for (const word of words) {
			if ((word.length >= 2 || /\d/.test(word)) && !STOPWORDS.has(word)) {
				terms.push(`"${word}"`);
			}
		}
	}
	return [...new Set(terms)].slice(0, 16);
};

/** Every term must match. */
export const allOf = (terms: ReadonlyArray<string>): string => terms.join(" AND ");

/** Any term may match; ranking favours concepts that match more of them. */
export const anyOf = (terms: ReadonlyArray<string>): string => terms.join(" OR ");
