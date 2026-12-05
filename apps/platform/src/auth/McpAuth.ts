import { Auth, CurrentSession } from "@opencap/auth";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Redacted from "effect/Redacted";
import * as HttpRouter from "effect/http/HttpRouter";
import * as HttpServerRequest from "effect/http/HttpServerRequest";
import * as HttpServerResponse from "effect/http/HttpServerResponse";

/**
 * The platform's public origin as the current request reached it, such as
 * `https://platform.example.workers.dev`. The inline view calls the platform
 * there, and its content security policy allows exactly this origin.
 */
export class PlatformOrigin extends Context.Service<PlatformOrigin, string>()(
	"@opencap/platform/PlatformOrigin",
) {}

/**
 * The origin of a request, as `PlatformOrigin` provides it. Web requests (a
 * Worker's) carry their absolute URL; others fall back to the `Host` header.
 */
export const originOf = (request: HttpServerRequest.HttpServerRequest): string =>
	URL.canParse(request.originalUrl)
		? new URL(request.originalUrl).origin
		: Option.match(HttpServerRequest.toURL(request), {
				onNone: () => "",
				onSome: (url) => url.origin,
			});

const realm = 'Bearer realm="opencap"';

/** RFC 6750 bearer token from the `Authorization` header. */
export const bearerToken = (header: string | undefined) =>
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
 * protected resource, and never reach the MCP server. It also provides the
 * origin the request reached, as `PlatformOrigin`.
 */
export const McpAuth = HttpRouter.middleware<{ provides: CurrentSession | PlatformOrigin }>()(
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
				return yield* httpEffect.pipe(
					Effect.provideService(CurrentSession, session.value),
					Effect.provideService(PlatformOrigin, originOf(request)),
				);
			});
	}),
);
