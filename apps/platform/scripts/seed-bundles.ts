/**
 * Registers all knowledge bundles in `vendor/proposal-intelligence/bundles`
 * and uploads every Markdown file to the platform's R2-backed admin API.
 *
 *   PLATFORM_URL=https://… bun run seed:bundles
 *
 * Safe to re-run: bundles and files are upserted idempotently.
 */
import { BunRuntime, BunServices } from "@effect/platform-bun";
import { IssuedSession } from "@opencap/api";
import * as Config from "effect/Config";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as Order from "effect/Order";
import * as Path from "effect/Path";
import type * as PlatformError from "effect/PlatformError";
import * as Redacted from "effect/Redacted";
import * as Schedule from "effect/Schedule";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";

const bundleCatalog: ReadonlyArray<{
	readonly group: "account" | "portfolio";
	readonly name: string;
	readonly title: string;
	readonly description: string;
}> = [
	{
		group: "account",
		name: "ferrostahl",
		title: "Ferrostahl",
		description:
			"Company profile, IT landscape, initiatives, 3C relationship, stakeholders, projects, requirements, risks, decisions, interview recaps and commercial context.",
	},
	{
		group: "account",
		name: "alutech",
		title: "AluTech",
		description:
			"Global aluminium producer account bundle: profile, IT landscape, initiatives, 3C relationship, stakeholders, projects, requirements, risks and commercial context.",
	},
	{
		group: "portfolio",
		name: "cloud",
		title: "3C.Cloud",
		description: "Cloud, sovereign and private infrastructure, migration, FinOps, carbon.",
	},
	{
		group: "portfolio",
		name: "ai",
		title: "3C.AI",
		description:
			"Agent platforms, grounded assistants, AI-ready data, domain models, AI governance.",
	},
	{
		group: "portfolio",
		name: "robotics",
		title: "3C.Robotics",
		description: "Robot fleets, humanoids, physical AI, safety validation, simulation.",
	},
	{
		group: "portfolio",
		name: "sap",
		title: "3C.SAP",
		description:
			"S/4HANA and RISE transformation, clean core, SAP data, autonomous SAP processes.",
	},
	{
		group: "portfolio",
		name: "web",
		title: "3C.Web",
		description:
			"Composable commerce, content supply chain, accessibility, agentic commerce, AI search visibility.",
	},
	{
		group: "portfolio",
		name: "operations",
		title: "3C.Operations",
		description:
			"Application, cloud, security, AI and OT/robot operations under service levels.",
	},
	{
		group: "portfolio",
		name: "commercial-models",
		title: "Commercial Models",
		description:
			"Price and contract models: fixed price, capacity pools, pay per use, outcome-based, self-funding, per-unit pricing.",
	},
];

const issued = HttpClientResponse.schemaBodyJson(IssuedSession);

const main = Effect.gen(function* () {
	const fs = yield* FileSystem.FileSystem;
	const path = yield* Path.Path;
	const scriptDir = path.dirname(yield* path.fromFileUrl(new URL(import.meta.url)));
	const bundlesRoot = path.resolve(scriptDir, "../../../vendor/proposal-intelligence/bundles");

	const walkMarkdownFiles = Effect.fn("seedBundles.walk")(function* (
		dir: string,
	): Effect.fn.Return<ReadonlyArray<string>, PlatformError.PlatformError> {
		const names = yield* fs.readDirectory(dir);
		const results: Array<string> = [];
		for (const name of names) {
			const fullPath = path.join(dir, name);
			const stat = yield* fs.stat(fullPath);
			if (stat.type === "Directory") {
				results.push(...(yield* walkMarkdownFiles(fullPath)));
			} else if (stat.type === "File" && name.endsWith(".md")) {
				results.push(fullPath);
			}
		}
		return results.toSorted(Order.String);
	});

	const baseUrl = yield* Config.String("PLATFORM_URL");
	const email = yield* Config.String("OPENCAP_ADMIN_EMAIL").pipe(
		Config.withDefault("admin@opencap.local"),
	);
	const password = yield* Config.Redacted("OPENCAP_ADMIN_PASSWORD");
	const http = (yield* HttpClient.HttpClient).pipe(
		HttpClient.mapRequest(HttpClientRequest.prependUrl(baseUrl)),
		HttpClient.filterStatusOk,
		// Workers Free stops requests over its CPU allowance (503, error 1102) until the
		// burst budget recovers, which can take a minute; back off for up to ~3 minutes.
		HttpClient.retryTransient({
			schedule: Schedule.min([
				Schedule.exponential("1 second"),
				Schedule.spaced("20 seconds"),
			]),
			times: 12,
		}),
	);

	const admin = yield* HttpClientRequest.post("/api/auth/login").pipe(
		HttpClientRequest.bodyJsonUnsafe({ email, password: Redacted.value(password) }),
		http.execute,
		Effect.flatMap(issued),
	);
	const asAdmin = (request: HttpClientRequest.HttpClientRequest) =>
		http.execute(HttpClientRequest.bearerToken(request, admin.token));

	let totalFiles = 0;
	for (const bundle of bundleCatalog) {
		const bundleDir = path.join(bundlesRoot, bundle.group, bundle.name);
		yield* asAdmin(
			HttpClientRequest.put(`/api/admin/bundles/${bundle.group}/${bundle.name}`).pipe(
				HttpClientRequest.bodyJsonUnsafe({
					title: bundle.title,
					description: bundle.description,
				}),
			),
		);
		const files = yield* walkMarkdownFiles(bundleDir);
		for (const fullPath of files) {
			const relPath = path.relative(bundleDir, fullPath).replaceAll("\\", "/");
			const content = yield* fs.readFileString(fullPath);
			yield* asAdmin(
				HttpClientRequest.put(
					`/api/bundles/${bundle.group}/${bundle.name}/file?path=${encodeURIComponent(relPath)}`,
				).pipe(HttpClientRequest.bodyJsonUnsafe({ content })),
			);
			totalFiles += 1;
		}
		yield* Console.log(`Uploaded ${bundle.group}/${bundle.name} (${files.length} files)`);
	}
	yield* Console.log(`Done: ${bundleCatalog.length} bundles, ${totalFiles} files.`);
});

main.pipe(
	Effect.provide(Layer.merge(FetchHttpClient.layer, BunServices.layer)),
	BunRuntime.runMain,
);
