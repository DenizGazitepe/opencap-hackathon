import { assert, describe, it } from "@effect/vitest";
import { RuleEffect, RulePermission, Sensitivity, SubjectKind } from "@opencap/api";
import { Principal } from "@opencap/auth";
import * as Schema from "effect/Schema";
import examplePersonas from "../scripts/example-personas.json" with { type: "json" };
import {
	type AccessRule,
	decide,
	decideAllLevels,
	readableLevels,
	rulesFor,
} from "../src/access/Policy.ts";

const SeedRules = Schema.Array(
	Schema.Struct({
		subjectKind: SubjectKind,
		subjectId: Schema.NullOr(Schema.String),
		bundlePattern: Schema.String,
		sensitivity: Schema.NullOr(Sensitivity),
		effect: RuleEffect,
		permission: RulePermission,
		reason: Schema.String,
	}),
);

/** The example policy of `example-personas.json`, as stored rows. */
const policy: ReadonlyArray<AccessRule> = Schema.decodeUnknownSync(SeedRules)(
	examplePersonas.accessRules,
).map((rule, index) => Object.assign({ id: index + 1 }, rule));

const persona = (userId: string) => {
	const user = examplePersonas.users.find((candidate) => candidate.id === userId);
	assert.isDefined(user);
	return new Principal({
		userId: user.id,
		name: user.name,
		role: user.role,
		teamId: user.teamId,
		isAdmin: false,
	});
};

const delphine = rulesFor(policy, persona("delphine-achterberg"));
const teodoro = rulesFor(policy, persona("teodoro-landvik"));
const claudia = rulesFor(policy, persona("claudia-mertens"));
const newcomer = rulesFor(policy, persona("new-employee"));

const all = ["public", "internal", "confidential"] as const;

describe("the example access policy", () => {
	it("gives account teams all of their own account and only public facts of the other", () => {
		assert.deepStrictEqual(readableLevels(delphine, "account/ferrostahl"), all);
		assert.deepStrictEqual(readableLevels(delphine, "account/alutech"), ["public"]);
		assert.deepStrictEqual(readableLevels(teodoro, "account/alutech"), all);
		assert.deepStrictEqual(readableLevels(teodoro, "account/ferrostahl"), ["public"]);
	});

	it("never lets AluTech read confidential Ferrostahl content, and records the deny rule", () => {
		const decision = decide(teodoro, "account/ferrostahl", "confidential", "read");
		assert.isFalse(decision.allowed);
		const denyRule = policy.find(
			(rule) =>
				rule.effect === "deny" &&
				rule.subjectId === "alutech" &&
				rule.bundlePattern === "account/ferrostahl",
		);
		assert.strictEqual(decision.ruleId, denyRule?.id);
	});

	it("a deny rule wins over a later allow rule", () => {
		const extra: AccessRule = {
			id: 99,
			subjectKind: "user",
			subjectId: "teodoro-landvik",
			bundlePattern: "*",
			sensitivity: null,
			effect: "allow",
			permission: "write",
			reason: "Mistaken blanket grant",
		};
		const rules = rulesFor([...policy, extra], persona("teodoro-landvik"));
		assert.isFalse(decide(rules, "account/ferrostahl", "confidential", "read").allowed);
		assert.isFalse(decideAllLevels(rules, "account/ferrostahl", "write").allowed);
		assert.isTrue(decide(rules, "account/ferrostahl", "internal", "read").allowed);
	});

	it("opens every portfolio to everyone, including a new employee without a team", () => {
		for (const rules of [delphine, teodoro, claudia, newcomer]) {
			assert.deepStrictEqual(readableLevels(rules, "portfolio/sap"), all);
			assert.deepStrictEqual(readableLevels(rules, "portfolio/cloud"), all);
		}
		assert.deepStrictEqual(readableLevels(newcomer, "account/ferrostahl"), ["public"]);
		assert.deepStrictEqual(readableLevels(newcomer, "account/alutech"), ["public"]);
	});

	it("lets only owner teams change a bundle", () => {
		assert.isTrue(decideAllLevels(delphine, "account/ferrostahl", "write").allowed);
		assert.isFalse(decideAllLevels(delphine, "account/alutech", "write").allowed);
		assert.isFalse(decideAllLevels(delphine, "portfolio/sap", "write").allowed);
		assert.isTrue(decideAllLevels(claudia, "portfolio/sap", "write").allowed);
		assert.isFalse(decideAllLevels(claudia, "portfolio/cloud", "write").allowed);
		assert.isFalse(decideAllLevels(newcomer, "portfolio/sap", "write").allowed);
	});

	it("denies by default when no rule matches", () => {
		assert.deepStrictEqual(readableLevels(newcomer, "account/unknown-customer"), ["public"]);
		assert.deepStrictEqual(readableLevels([], "portfolio/cloud"), []);
		const decision = decide([], "portfolio/cloud", "public", "read");
		assert.isFalse(decision.allowed);
		assert.isNull(decision.ruleId);
	});
});
