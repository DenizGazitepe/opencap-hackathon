import * as D1Client from "@effect/sql-d1/D1Client";
import * as SQLiteD1Drizzle from "drizzle-orm/effect-d1";
import * as Context from "effect/Context";
import * as Layer from "effect/Layer";
import { relations } from "./relations.ts";

/**
 * The platform database: Drizzle over Cloudflare D1, with every query as an
 * Effect. Provide `Db.layer` together with a `D1Client` layer, or use
 * `Db.layerD1` with the Worker's D1 binding.
 */
export class Db extends Context.Service<
	Db,
	SQLiteD1Drizzle.EffectSQLiteD1Database<typeof relations>
>()("@opencap/db/Db") {
	static readonly layer = Layer.effect(Db, SQLiteD1Drizzle.makeWithDefaults({ relations }));

	static readonly layerD1 = (database: D1Database) =>
		Db.layer.pipe(
			// oxlint-disable-next-line typescript/no-unsafe-class-instance-assignment -- the Workers runtime creates D1 bindings, never their constructor
			Layer.provide(D1Client.layer({ db: database })),
		);
}
