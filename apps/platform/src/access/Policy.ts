import type { Principal } from "@opencap/auth";
import { type accessRules, sensitivities, type Sensitivity } from "@opencap/db";

/** The fields of an access policy row (`access_rules`) that decide access. */
export type AccessRule = Pick<
	typeof accessRules.$inferSelect,
	| "id"
	| "subjectKind"
	| "subjectId"
	| "bundlePattern"
	| "sensitivity"
	| "effect"
	| "permission"
	| "reason"
>;

/** Reading content, or changing it (writing or deleting a file). */
export type Operation = "read" | "write";

/** The outcome of evaluating the policy, with the rule that decided it. */
export interface Decision {
	readonly allowed: boolean;
	readonly ruleId: number | null;
	readonly reason: string;
}

/** Whether a rule's subject is this user: themselves, their team, their role or everyone. */
export const subjectMatches = (rule: AccessRule, principal: Principal): boolean => {
	const subjectIds = {
		everyone: null,
		user: principal.userId,
		team: principal.teamId,
		role: principal.role,
	} satisfies Record<AccessRule["subjectKind"], string | null>;
	if (rule.subjectKind === "everyone") return true;
	const subjectId = subjectIds[rule.subjectKind];
	return subjectId !== null && rule.subjectId === subjectId;
};

/** Whether a bundle pattern (`*`, `prefix/*` or an exact id) covers a bundle id. */
export const patternCovers = (pattern: string, bundleId: string): boolean => {
	if (pattern === "*") return true;
	if (pattern.endsWith("/*")) return bundleId.startsWith(pattern.slice(0, -1));
	return pattern === bundleId;
};

/** The rules whose subject is this user, in rule id order. */
export const rulesFor = (
	rules: ReadonlyArray<AccessRule>,
	principal: Principal,
): ReadonlyArray<AccessRule> =>
	rules
		.filter((rule) => subjectMatches(rule, principal))
		.toSorted((left, right) => left.id - right.id);

/**
 * Decides one operation on one sensitivity level of one bundle, for rules
 * already narrowed to the user with {@link rulesFor}. Nothing is allowed
 * without an allow rule, and a matching deny rule always wins:
 *
 * - reading needs an allow rule of either permission and no deny rule with
 *   permission `read`;
 * - writing needs an allow rule with permission `write` and no deny rule at
 *   all, since a subject may not change what it may not read.
 */
export const decide = (
	rules: ReadonlyArray<AccessRule>,
	bundleId: string,
	level: Sensitivity,
	operation: Operation,
): Decision => {
	const applicable = rules.filter(
		(rule) =>
			patternCovers(rule.bundlePattern, bundleId) &&
			(rule.sensitivity === null || rule.sensitivity === level),
	);
	const deny = applicable.find(
		(rule) => rule.effect === "deny" && (operation === "write" || rule.permission === "read"),
	);
	if (deny !== undefined) {
		return { allowed: false, ruleId: deny.id, reason: deny.reason };
	}
	const allow = applicable.find(
		(rule) => rule.effect === "allow" && (operation === "read" || rule.permission === "write"),
	);
	if (allow !== undefined) {
		return { allowed: true, ruleId: allow.id, reason: allow.reason };
	}
	return {
		allowed: false,
		ruleId: null,
		reason: `No rule allows ${operation} access to ${level} content of ${bundleId}.`,
	};
};

/**
 * Decides an operation that needs every sensitivity level of a bundle: reading
 * reserved files such as `index.md` (which list every concept), and changing
 * the bundle at all. It is allowed only when each level is, and otherwise
 * carries the first level's denial.
 */
export const decideAllLevels = (
	rules: ReadonlyArray<AccessRule>,
	bundleId: string,
	operation: Operation,
): Decision => {
	const decisions = sensitivities.map((level) => decide(rules, bundleId, level, operation));
	const denied = decisions.find((decision) => !decision.allowed);
	return denied ?? decisions[decisions.length - 1]!;
};

/** The sensitivity levels of a bundle this user may read, lowest first. */
export const readableLevels = (
	rules: ReadonlyArray<AccessRule>,
	bundleId: string,
): ReadonlyArray<Sensitivity> =>
	sensitivities.filter((level) => decide(rules, bundleId, level, "read").allowed);

/** Orders sensitivity levels: `public` < `internal` < `confidential`. */
export const sensitivityRank = (level: Sensitivity): number => sensitivities.indexOf(level);
