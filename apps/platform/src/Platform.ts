import * as Cloudflare from "@alchemy.run/cloudflare";
import { D1Database } from "@opencap/db/D1Database";
import { BundleStore } from "@opencap/storage";
import { BundlesBucket } from "@opencap/storage/BundlesBucket";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import { makeFetch } from "./App.ts";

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
		const r2 = yield* Cloudflare.R2.ReadWriteBucket(yield* BundlesBucket);
		// Runs in the isolate's scope, which workerd never closes.
		return yield* makeFetch(
			// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment -- the Workers runtime creates D1 bindings, never their constructor
			d1.raw,
			Effect.map(r2.raw, (raw) => BundleStore.layerR2(raw)),
		);
	}).pipe(
		// oxlint-disable-next-line effecttsgo/strict-effect-provide -- the Worker's entry point, where its binding layers belong
		Effect.provide(
			Layer.merge(Cloudflare.D1.QueryDatabaseBinding, Cloudflare.R2.ReadWriteBucketBinding),
		),
	),
) {}
