import * as Cloudflare from "@alchemy.run/cloudflare";
import { Db } from "@opencap/db";
import { D1Database } from "@opencap/db/D1Database";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Scope from "effect/Scope";
import * as HttpRouter from "effect/http/HttpRouter";
import { AppLive } from "./App.ts";

export default class Platform extends Cloudflare.Worker<Platform>()(
	"Platform",
	{
		main: import.meta.url,
		compatibility: { date: "2026-12-03" },
		env: {
			// Read from the deploying shell (or `.env`) and bound as a secret. See README.
			OPENCAP_ADMIN_PASSWORD: Config.Redacted("OPENCAP_ADMIN_PASSWORD"),
			OPENCAP_ADMIN_EMAIL: Config.String("OPENCAP_ADMIN_EMAIL").pipe(
				Config.withDefault("admin@opencap.local"),
			),
		},
	},
	Effect.gen(function* () {
		const d1 = yield* Cloudflare.D1.QueryDatabase(yield* D1Database);
		// The isolate's scope, which workerd never closes, keeps the router alive.
		const isolateScope = yield* Effect.scope;
		// The D1 binding exists only while handling an event, so the router is
		// built on the first request and reused by every later one.
		const app = yield* Effect.cached(
			Effect.gen(function* () {
				const raw = yield* d1.raw;
				// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment -- the Workers runtime creates D1 bindings, never their constructor
				const DbLive = Db.layerD1(raw);
				return yield* HttpRouter.toHttpEffect(AppLive.pipe(Layer.provide(DbLive)));
			}).pipe(
				Effect.provideService(Scope.Scope, isolateScope),
				// The layer only fails on a stateful MCP protocol, a bug.
				Effect.orDie,
			),
		);
		return { fetch: Effect.flatten(app) };
		// oxlint-disable-next-line effecttsgo/strict-effect-provide -- the Worker's entry point, where its binding layers belong
	}).pipe(Effect.provide(Cloudflare.D1.QueryDatabaseBinding)),
) {}
