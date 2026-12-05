import { defineRelations } from "drizzle-orm";
import * as schema from "./schema.ts";

export const relations = defineRelations(schema, (r) => ({
	bundles: {
		concepts: r.many.concepts({ from: r.bundles.id, to: r.concepts.bundleId }),
		aliases: r.many.conceptAliases({ from: r.bundles.id, to: r.conceptAliases.bundleId }),
	},
	concepts: {
		bundle: r.one.bundles({ from: r.concepts.bundleId, to: r.bundles.id, optional: false }),
		outgoingLinks: r.many.conceptLinks({
			from: r.concepts.id,
			to: r.conceptLinks.fromConceptId,
			alias: "outgoing",
		}),
		incomingLinks: r.many.conceptLinks({
			from: r.concepts.id,
			to: r.conceptLinks.toConceptId,
			alias: "incoming",
		}),
		aliases: r.many.conceptAliases({ from: r.concepts.id, to: r.conceptAliases.conceptId }),
	},
	conceptLinks: {
		from: r.one.concepts({
			from: r.conceptLinks.fromConceptId,
			to: r.concepts.id,
			optional: false,
			alias: "outgoing",
		}),
		to: r.one.concepts({
			from: r.conceptLinks.toConceptId,
			to: r.concepts.id,
			alias: "incoming",
		}),
	},
	conceptAliases: {
		concept: r.one.concepts({
			from: r.conceptAliases.conceptId,
			to: r.concepts.id,
			optional: false,
		}),
	},
	teams: {
		users: r.many.users({ from: r.teams.id, to: r.users.teamId }),
	},
	users: {
		team: r.one.teams({ from: r.users.teamId, to: r.teams.id }),
		sessions: r.many.sessions({ from: r.users.id, to: r.sessions.userId }),
	},
	sessions: {
		user: r.one.users({ from: r.sessions.userId, to: r.users.id, optional: false }),
		selectedBundles: r.many.sessionBundles({
			from: r.sessions.id,
			to: r.sessionBundles.sessionId,
		}),
		accessLog: r.many.accessLog({ from: r.sessions.id, to: r.accessLog.sessionId }),
	},
	sessionBundles: {
		session: r.one.sessions({
			from: r.sessionBundles.sessionId,
			to: r.sessions.id,
			optional: false,
		}),
		bundle: r.one.bundles({
			from: r.sessionBundles.bundleId,
			to: r.bundles.id,
			optional: false,
		}),
	},
	accessLog: {
		session: r.one.sessions({
			from: r.accessLog.sessionId,
			to: r.sessions.id,
			optional: false,
		}),
		rule: r.one.accessRules({ from: r.accessLog.ruleId, to: r.accessRules.id }),
	},
}));
