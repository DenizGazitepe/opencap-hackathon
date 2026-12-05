import { Auth } from "@opencap/auth";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as HttpRouter from "effect/http/HttpRouter";
import * as HttpServerRequest from "effect/http/HttpServerRequest";
import * as HttpServerResponse from "effect/http/HttpServerResponse";
import { bearerToken } from "../auth/McpAuth.ts";
import { Knowledge } from "../knowledge/Knowledge.ts";
import { Workspace } from "../proposal/Workspace.ts";

const noStore = { "cache-control": "no-store" };

const unauthorized = HttpServerResponse.jsonUnsafe(
	{ error: "unauthorized", message: "A valid view token is required." },
	{ status: 401, headers: noStore },
);

/**
 * Read-only routes for the inline workspace view. Some MCP hosts do not relay
 * a view's tool calls to the server, so the view reads its session's activity
 * and drafts here instead, with the view token `choose_knowledge` handed it.
 * The token reads one agent session and nothing else.
 */
export const ViewRoutesLive = Layer.unwrap(
	Effect.gen(function* () {
		const auth = yield* Auth;
		const workspace = yield* Workspace;
		const session = Effect.gen(function* () {
			const request = yield* HttpServerRequest.HttpServerRequest;
			const token = bearerToken(request.headers["authorization"]);
			if (Option.isNone(token)) {
				return Option.none();
			}
			return yield* auth.authenticateView(token.value).pipe(Effect.option);
		});
		return Layer.mergeAll(
			HttpRouter.add(
				"GET",
				"/view/activity",
				Effect.gen(function* () {
					const current = yield* session;
					if (Option.isNone(current)) {
						return unauthorized;
					}
					return HttpServerResponse.jsonUnsafe(yield* workspace.activity(current.value), {
						headers: noStore,
					});
				}),
			),
			HttpRouter.add(
				"GET",
				"/view/draft",
				Effect.gen(function* () {
					const current = yield* session;
					if (Option.isNone(current)) {
						return unauthorized;
					}
					const request = yield* HttpServerRequest.HttpServerRequest;
					const name = Option.flatMap(HttpServerRequest.toURL(request), (url) =>
						Option.fromNullishOr(url.searchParams.get("name")),
					);
					if (Option.isNone(name)) {
						return HttpServerResponse.jsonUnsafe(
							{ error: "bad_request", message: "Query parameter 'name' is missing." },
							{ status: 400, headers: noStore },
						);
					}
					return yield* workspace.readDraft(current.value, name.value).pipe(
						Effect.map((draft) =>
							HttpServerResponse.jsonUnsafe(draft, { headers: noStore }),
						),
						Effect.catch((message) =>
							Effect.succeed(
								HttpServerResponse.jsonUnsafe(
									{ error: "not_found", message },
									{ status: 404, headers: noStore },
								),
							),
						),
					);
				}),
			),
		);
	}),
).pipe(Layer.provide(Workspace.layer), Layer.provide(Knowledge.layer));
