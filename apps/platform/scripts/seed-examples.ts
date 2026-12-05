/**
 * Creates the example teams and personas of `example-personas.json` through
 * the admin API, issues one agent session per persona and prints their bearer
 * tokens. Run it against a running platform:
 *
 *   PLATFORM_URL=https://… bun run seed:examples
 *
 * The admin's email and password come from the root `.env`
 * (`OPENCAP_ADMIN_EMAIL`, `OPENCAP_ADMIN_PASSWORD`) or the shell.
 *
 * Teams and users are upserted, so it is safe to run again; every run issues
 * new sessions and leaves earlier ones valid until they expire.
 */
import { BunRuntime } from "@effect/platform-bun";
import * as Config from "effect/Config";
import * as Console from "effect/Console";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Redacted from "effect/Redacted";
import * as Schedule from "effect/Schedule";
import * as Schema from "effect/Schema";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import { IssuedSession } from "@opencap/api";
import examplePersonas from "./example-personas.json" with { type: "json" };

const Personas = Schema.Struct({
	teams: Schema.Array(Schema.Struct({ id: Schema.String, name: Schema.String })),
	users: Schema.Array(
		Schema.Struct({
			id: Schema.String,
			name: Schema.String,
			role: Schema.NullOr(Schema.String),
			teamId: Schema.NullOr(Schema.String),
		}),
	),
});

const issued = HttpClientResponse.schemaBodyJson(IssuedSession);

const main = Effect.gen(function* () {
	const baseUrl = yield* Config.String("PLATFORM_URL");
	const email = yield* Config.String("OPENCAP_ADMIN_EMAIL").pipe(
		Config.withDefault("admin@opencap.local"),
	);
	const password = yield* Config.Redacted("OPENCAP_ADMIN_PASSWORD");
	const personas = yield* Schema.decodeEffect(Personas)(examplePersonas);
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

	for (const team of personas.teams) {
		yield* asAdmin(
			HttpClientRequest.put(`/api/admin/teams/${team.id}`).pipe(
				HttpClientRequest.bodyJsonUnsafe({ name: team.name }),
			),
		);
	}
	yield* Console.log(`MCP endpoint: ${baseUrl}/mcp\n`);
	for (const user of personas.users) {
		yield* asAdmin(
			HttpClientRequest.put(`/api/admin/users/${user.id}`).pipe(
				HttpClientRequest.bodyJsonUnsafe({
					name: user.name,
					role: user.role,
					teamId: user.teamId,
				}),
			),
		);
		const session = yield* asAdmin(
			HttpClientRequest.post(`/api/admin/users/${user.id}/sessions`).pipe(
				HttpClientRequest.bodyJsonUnsafe({}),
			),
		).pipe(Effect.flatMap(issued));
		yield* Console.log(
			`${user.name} (${user.teamId ?? "no team"}), until ${DateTime.formatIso(session.session.expiresAt)}\n  Authorization: Bearer ${session.token}\n`,
		);
	}
});

main.pipe(Effect.provide(FetchHttpClient.layer), BunRuntime.runMain);
