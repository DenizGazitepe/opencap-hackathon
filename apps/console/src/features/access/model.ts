import type { accessRules, Sensitivity } from "@opencap/db";

/** One row of the access policy, exactly as stored in `@opencap/db` (`access_rules` table). */
export type AccessRule = typeof accessRules.$inferSelect;

export function describeSubject(rule: AccessRule, names: { team: (id: string) => string }) {
	const id = rule.subjectId ?? "";
	const labels: Record<AccessRule["subjectKind"], string> = {
		everyone: "Everyone",
		team: `Team · ${names.team(id)}`,
		role: `Role · ${id}`,
		user: `User · ${id}`,
	};
	return labels[rule.subjectKind];
}

/** Whether a rule's bundle pattern (`*`, `prefix/*` or an exact id) covers a bundle id. */
export function patternCovers(pattern: string, bundleId: string) {
	if (pattern === "*") return true;
	if (pattern.endsWith("/*")) return bundleId.startsWith(pattern.slice(0, -1));
	return pattern === bundleId;
}

/** The sensitivity levels in order (`sensitivities` in `@opencap/db`; a value import would pull the DB client into the bundle). */
export const sensitivityLevels = [
	"public",
	"internal",
	"confidential",
] as const satisfies ReadonlyArray<Sensitivity>;

/**
 * Preview of the levels a set of subject-matched rules opens on one bundle,
 * using the schema's semantics: a level needs an allow rule and no deny rule.
 * Display only; the platform's tool layer makes the binding decision.
 */
export function allowedLevels(rules: ReadonlyArray<AccessRule>, bundleId: string) {
	return sensitivityLevels.filter((level) => {
		const applies = (rule: AccessRule) =>
			patternCovers(rule.bundlePattern, bundleId) &&
			(rule.sensitivity === null || rule.sensitivity === level);
		return (
			rules.some((rule) => rule.effect === "allow" && applies(rule)) &&
			// A deny rule with permission `write` takes away only writing.
			!rules.some(
				(rule) => rule.effect === "deny" && rule.permission === "read" && applies(rule),
			)
		);
	});
}
