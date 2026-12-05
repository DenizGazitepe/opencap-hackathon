import * as Layer from "effect/Layer";
import * as McpServer from "effect/ai/McpServer";
import draftRfpResponse from "../../skills/draft-rfp-response/SKILL.md?raw";
import recommendBidStrategy from "../../skills/recommend-bid-strategy/SKILL.md?raw";
import selectKnowledgeBundles from "../../skills/select-knowledge-bundles/SKILL.md?raw";

export const ProposalSkills = Layer.mergeAll(
	McpServer.skill({
		uri: "skill://opencap/draft-rfp-response/SKILL.md",
		files: { "SKILL.md": draftRfpResponse },
	}),
	McpServer.skill({
		uri: "skill://opencap/recommend-bid-strategy/SKILL.md",
		files: { "SKILL.md": recommendBidStrategy },
	}),
	McpServer.skill({
		uri: "skill://opencap/select-knowledge-bundles/SKILL.md",
		files: { "SKILL.md": selectKnowledgeBundles },
	}),
);
