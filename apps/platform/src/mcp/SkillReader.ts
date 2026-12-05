import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import * as McpServer from "effect/ai/McpServer";
import * as Tool from "effect/ai/Tool";
import * as Toolkit from "effect/ai/Toolkit";
import { proposalSkillNames, proposalSkillSources } from "./ProposalSkills.ts";

const ReadProposalSkill = Tool.make("read_proposal_skill", {
	description:
		"Read the original workflow for selecting bundles, recommending a bid strategy, or drafting a quote or RfP response.",
	parameters: Schema.Struct({ name: Schema.Literals(proposalSkillNames) }),
	success: Schema.String,
})
	.annotate(Tool.Readonly, true)
	.annotate(Tool.OpenWorld, false);

const SkillToolkit = Toolkit.make(ReadProposalSkill);

export const SkillReader = McpServer.toolkit(SkillToolkit).pipe(
	Layer.provide(
		SkillToolkit.toLayer({
			read_proposal_skill: ({ name }) => Effect.succeed(proposalSkillSources[name]),
		}),
	),
);
