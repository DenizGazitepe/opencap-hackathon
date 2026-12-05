import * as Config from "effect/Config";

/**
 * The first admin, from `OPENCAP_ADMIN_EMAIL` (default `admin@opencap.local`)
 * and `OPENCAP_ADMIN_PASSWORD`. Signing in creates this admin when no user
 * has the email yet, so a fresh database has a way in. Afterwards the database
 * is the source of truth: changing the variable does not change the password.
 */
export const AdminBootstrap = Config.all({
	email: Config.String("OPENCAP_ADMIN_EMAIL").pipe(Config.withDefault("admin@opencap.local")),
	password: Config.Redacted("OPENCAP_ADMIN_PASSWORD"),
}).pipe(Config.option);
