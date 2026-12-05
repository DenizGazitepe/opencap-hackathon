/**
 * Registers the knowledge bundles of `config/bundles.json` and applies the
 * access policy of `config/access-policy.json` through the admin API:
 *
 *   PLATFORM_URL=https://… bun run register:bundles            # every bundle + policy
 *   PLATFORM_URL=https://… bun run register:bundles portfolio/sap  # only these bundles
 *   PLATFORM_URL=https://… bun run register:bundles --policy-only
 *
 * Each bundle's Markdown files are parsed here (frontmatter, links, aliases;
 * `index.md` and `log.md` are skipped) and sent in batches. Re-running
 * replaces a bundle's concepts. Admin credentials come from the root `.env`.
 */
// oxlint-disable effect/noNodeBuiltinImport, effect/noModulePathFacts, effect/noUnknownParameters, effect/noUnsafeDictionaryType, effect/noAs, effect/noGlobals, effect/noAsyncFunction, typescript/no-unsafe-type-assertion, eslint/no-await-in-loop -- a Bun-only admin script that reads local Markdown files and untyped YAML frontmatter
import { BunRuntime } from "@effect/platform-bun";
import * as Config from "effect/Config";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Predicate from "effect/Predicate";
import * as Redacted from "effect/Redacted";
import * as Schema from "effect/Schema";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import { dirname, join, resolve } from "node:path";
import { IssuedSession } from "../src/api/Api.ts";
import { conceptPath, extractLinks, isReservedFile } from "../src/knowledge/Okf.ts";
import accessPolicy from "../config/access-policy.json" with { type: "json" };
import bundleConfig from "../config/bundles.json" with { type: "json" };

const CONFIG_DIR = resolve(import.meta.dir, "../config");
const LEVELS = ["public", "internal", "confidential"] as const;

const BundleConfig = Schema.Struct({
	bundles: Schema.Array(
		Schema.Struct({
			id: Schema.String,
			path: Schema.String,
			title: Schema.String,
			description: Schema.String,
			ownerTeam: Schema.NullOr(Schema.String),
		}),
	),
});

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

const asString = (value: unknown): string | null =>
	Predicate.isString(value) ? value : value instanceof Date ? value.toISOString() : null;

/** Parses one concept file into the shape the admin API takes. */
const parseConcept = (file: string, text: string) => {
	const match = FRONTMATTER.exec(text);
	const parsed: unknown = match ? Bun.YAML.parse(match[1]!) : {};
	const meta: Record<string, unknown> = Predicate.isObject(parsed)
		? (JSON.parse(JSON.stringify(parsed)) as Record<string, unknown>)
		: {};
	const body = match ? text.slice(match[0].length) : text;
	const path = conceptPath(file);
	const folder = dirname(path) === "." ? "" : `${dirname(path)}/`;
	const sensitivity = LEVELS.find((level) => level === meta["sensitivity"]) ?? "confidential";
	const generated = meta["generated"];
	const aliases = (Array.isArray(meta["aliases"]) ? meta["aliases"] : [])
		.filter(Predicate.isString)
		.flatMap((alias) => {
			const clean = conceptPath(alias.trim());
			return clean.includes("/") ? [clean] : [clean, `${folder}${clean}`];
		})
		.filter((alias) => alias.length > 0 && alias !== path);
	return {
		path,
		type: asString(meta["type"]),
		title: asString(meta["title"]) ?? path,
		description: asString(meta["description"]),
		sensitivity,
		tags: (Array.isArray(meta["tags"]) ? meta["tags"] : []).map(String),
		frontmatter: meta as Schema.JsonObject,
		body,
		generatedAt: Predicate.isObject(generated) ? asString(generated["at"]) : null,
		staleAfter: asString(meta["stale_after"]),
		links: extractLinks(path, body).map(({ toPath, label }) => ({ toPath, label })),
		aliases: [...new Set(aliases)],
	};
};

const readBundle = (root: string) =>
	Effect.promise(async () => {
		const files = await Array.fromAsync(new Bun.Glob("**/*.md").scan({ cwd: root }));
		const concepts = [];
		for (const file of files.toSorted()) {
			if (!isReservedFile(file)) {
				concepts.push(parseConcept(file, await Bun.file(join(root, file)).text()));
			}
		}
		const index = await Bun.file(join(root, "index.md")).text();
		const okf = /okf_version:\s*"?([\d.]+)"?/.exec(index)?.[1] ?? null;
		return { concepts, okf };
	});

const issued = HttpClientResponse.schemaBodyJson(IssuedSession);

const main = Effect.gen(function* () {
	const baseUrl = yield* Config.String("PLATFORM_URL");
	const email = yield* Config.String("OPENCAP_ADMIN_EMAIL").pipe(
		Config.withDefault("admin@opencap.local"),
	);
	const password = yield* Config.Redacted("OPENCAP_ADMIN_PASSWORD");
	const { bundles } = yield* Schema.decodeEffect(BundleConfig)(bundleConfig);
	const args = process.argv.slice(2);
	const policyOnly = args.includes("--policy-only");
	const only = args.filter((arg) => !arg.startsWith("--"));

	const http = (yield* HttpClient.HttpClient).pipe(
		HttpClient.mapRequest(HttpClientRequest.prependUrl(baseUrl)),
		HttpClient.filterStatusOk,
	);
	const admin = yield* HttpClientRequest.post("/api/auth/login").pipe(
		HttpClientRequest.bodyJsonUnsafe({ email, password: Redacted.value(password) }),
		http.execute,
		Effect.flatMap(issued),
	);
	const send = (request: HttpClientRequest.HttpClientRequest, body: unknown) =>
		http.execute(
			HttpClientRequest.bearerToken(
				HttpClientRequest.bodyJsonUnsafe(request, body),
				admin.token,
			),
		);

	if (!policyOnly) {
		for (const bundle of bundles.filter((b) => only.length === 0 || only.includes(b.id))) {
			const { concepts, okf } = yield* readBundle(resolve(CONFIG_DIR, bundle.path));
			const url = `/api/admin/bundles/${bundle.id}`;
			yield* send(HttpClientRequest.put(url), {
				title: bundle.title,
				description: bundle.description,
				ownerTeam: bundle.ownerTeam,
				okfVersion: okf,
			});
			for (let i = 0; i < concepts.length; i += 40) {
				yield* send(HttpClientRequest.post(`${url}/concepts`), {
					concepts: concepts.slice(i, i + 40),
				});
			}
			yield* send(HttpClientRequest.post(`${url}/finalize`), {});
			yield* Console.log(`${bundle.id}: ${concepts.length} concepts`);
		}
	}

	yield* send(HttpClientRequest.put("/api/admin/access-rules"), { rules: accessPolicy.rules });
	yield* Console.log(`Access policy: ${accessPolicy.rules.length} rules applied`);
});

main.pipe(Effect.provide(FetchHttpClient.layer), BunRuntime.runMain);
