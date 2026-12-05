import type { teams } from "@opencap/db";

/** A 3C team, exactly as stored in `@opencap/db` (`teams` table). */
export type Team = typeof teams.$inferSelect;
