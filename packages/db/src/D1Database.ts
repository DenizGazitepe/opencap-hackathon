import * as Cloudflare from "@alchemy.run/cloudflare";

/**
 * The platform's D1 database. Alchemy applies the drizzle-kit migrations in
 * `packages/db/migrations` on `alchemy dev` (local simulator) and on deploy.
 * The path is relative to the repository root, where Alchemy runs.
 *
 * A Worker binds it with `yield* Cloudflare.D1.QueryDatabase(yield* D1Database)`
 * and passes the raw binding to `Db.layerD1`.
 */
export const D1Database = Cloudflare.D1.Database("Database", {
	migrations: "packages/db/migrations",
});
