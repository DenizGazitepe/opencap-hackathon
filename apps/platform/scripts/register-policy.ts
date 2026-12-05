/**
 * Applies `config/bundles.json` (owner team, title, description) to bundles
 * already registered with `bun run seed:bundles`, then replaces the access
 * policy with `config/access-policy.json`:
 *
 *   PLATFORM_URL=https://… bun run register:policy
 *
 * Admin credentials come from the root `.env`. Safe to re-run.
 */
import { BunRuntime } from "@effect/platform-bun";
import { IssuedSession } from "@opencap/api";
import * as Config from "effect/Config";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Redacted from "effect/Redacted";
import * as Schedule from "effect/Schedule";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import accessPolicy from "../config/access-policy.json" with { type: "json" };
import bundleConfig from "../config/bundles.json" with { type: "json" };

interface BundlePatch {
	readonly title: string;
	readonly description: string;
	readonly ownerTeam: string | null;
}

const main = Effect.gen(function* () {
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
		Effect.flatMap(HttpClientResponse.schemaBodyJson(IssuedSession)),
	);
	const send = (
		request: HttpClientRequest.HttpClientRequest,
		body: BundlePatch | { readonly rules: typeof accessPolicy.rules },
	) =>
		http.execute(
			HttpClientRequest.bearerToken(
				HttpClientRequest.bodyJsonUnsafe(request, body),
				admin.token,
			),
		);

	yield* Effect.forEach(
		bundleConfig.bundles,
		(bundle) =>
			send(HttpClientRequest.patch(`/api/admin/bundles/${bundle.id}`), {
				title: bundle.title,
				description: bundle.description,
				ownerTeam: bundle.ownerTeam,
			}).pipe(
				Effect.andThen(Console.log(`${bundle.id}: owner ${bundle.ownerTeam ?? "none"}`)),
			),
		{ discard: true },
	);
	yield* send(HttpClientRequest.put("/api/admin/access-rules"), { rules: accessPolicy.rules });
	yield* Console.log(`Access policy: ${accessPolicy.rules.length} rules applied`);
});

main.pipe(Effect.provide(FetchHttpClient.layer), BunRuntime.runMain);
