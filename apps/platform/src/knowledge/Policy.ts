import type { Principal } from "@opencap/auth";
import { type accessRules, type Sensitivity, sensitivities } from "@opencap/db";

export type Rule = Pick<
	typeof accessRules.$inferSelect,
	"id" | "subjectKind" | "subjectId" | "bundlePattern" | "sensitivity" | "effect" | "reason"
>;

/** Whether `pattern` (`account/ferrostahl`, `portfolio/*` or `*`) covers `bundleId`. */
export const matchesBundle = (pattern: string, bundleId: string): boolean =>
	pattern === "*" ||
	pattern === bundleId ||
	(pattern.endsWith("/*") && bundleId.startsWith(pattern.slice(0, -1)));

/** Whether `rule` names `principal` as a user, team, role or everyone. */
export const appliesTo = (rule: Rule, principal: Principal): boolean =>
	rule.subjectKind === "everyone" ||
	(rule.subjectKind === "user" && rule.subjectId === principal.userId) ||
	(rule.subjectKind === "team" &&
		principal.teamId !== null &&
		rule.subjectId === principal.teamId) ||
	(rule.subjectKind === "role" && principal.role !== null && rule.subjectId === principal.role);

export interface Decision {
	readonly allowed: boolean;
	/** The rule that decided: the first matching deny, else the first matching allow. */
	readonly ruleId: number | null;
	readonly reason: string;
}

/**
 * Decides whether `principal` may read a concept of `bundleId` at
 * `sensitivity`: an allow rule must match and no deny rule may.
 */
export const decide = (
	rules: ReadonlyArray<Rule>,
	principal: Principal,
	bundleId: string,
	sensitivity: Sensitivity,
): Decision => {
	const matching = rules.filter(
		(rule) =>
			appliesTo(rule, principal) &&
			matchesBundle(rule.bundlePattern, bundleId) &&
			(rule.sensitivity === null || rule.sensitivity === sensitivity),
	);
	const deny = matching.find((rule) => rule.effect === "deny");
	if (deny !== undefined) {
		return { allowed: false, ruleId: deny.id, reason: `Denied: ${deny.reason}` };
	}
	const allow = matching.find((rule) => rule.effect === "allow");
	if (allow !== undefined) {
		return { allowed: true, ruleId: allow.id, reason: allow.reason };
	}
	return {
		allowed: false,
		ruleId: null,
		reason: `No rule allows ${sensitivity} content of ${bundleId}.`,
	};
};

/** The sensitivity levels of `bundleId` that `principal` may read. */
export const readableLevels = (
	rules: ReadonlyArray<Rule>,
	principal: Principal,
	bundleId: string,
): ReadonlyArray<Sensitivity> =>
	sensitivities.filter((level) => decide(rules, principal, bundleId, level).allowed);

/** `full` when every level is readable, `none` when none is, else the readable levels. */
export const accessLabel = (levels: ReadonlyArray<Sensitivity>): string =>
	levels.length === sensitivities.length
		? "full"
		: levels.length === 0
			? "none"
			: levels.join("+");
