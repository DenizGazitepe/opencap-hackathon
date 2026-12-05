import { Auth, CurrentSession } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Redacted from "effect/Redacted";
import * as HttpRouter from "effect/http/HttpRouter";
import * as HttpServerRequest from "effect/http/HttpServerRequest";
import * as HttpServerResponse from "effect/http/HttpServerResponse";

const realm = 'Bearer realm="opencap"';

/** RFC 6750 bearer token from the `Authorization` header. */
const bearerToken = (header: string | undefined) =>
	Option.fromNullishOr(/^Bearer +(\S+) *$/i.exec(header ?? "")?.[1]).pipe(
		Option.map(Redacted.make),
	);

const unauthorized = (challenge: string) =>
	HttpServerResponse.jsonUnsafe(
		{ error: "unauthorized", message: "A valid platform session token is required." },
		{ status: 401, headers: { "www-authenticate": challenge } },
	);

/**
 * Authenticates every request to the routes it is provided to with the bearer
 * token of a live agent session, and provides that session as
 * `CurrentSession`. Requests without a valid token get a 401 with a
 * `WWW-Authenticate` challenge, as the MCP authorization spec asks of a
 * protected resource, and never reach the MCP server.
 */
export const McpAuth = HttpRouter.middleware<{ provides: CurrentSession }>()(
	Effect.gen(function* () {
		const auth = yield* Auth;
		return (httpEffect) =>
			Effect.gen(function* () {
				const request = yield* HttpServerRequest.HttpServerRequest;
				const token = bearerToken(request.headers["authorization"]);
				if (Option.isNone(token)) {
					return unauthorized(realm);
				}
				const session = yield* auth.authenticate(token.value, "agent").pipe(Effect.option);
				if (Option.isNone(session)) {
					return unauthorized(`${realm}, error="invalid_token"`);
				}
				return yield* Effect.provideService(httpEffect, CurrentSession, session.value);
			});
	}),
);
