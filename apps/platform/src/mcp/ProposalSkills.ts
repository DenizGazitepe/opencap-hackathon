import * as Layer from "effect/Layer";
import * as McpServer from "effect/ai/McpServer";
import draftRfpResponse from "../../skills/draft-rfp-response/SKILL.md?raw";
import recommendBidStrategy from "../../skills/recommend-bid-strategy/SKILL.md?raw";
import selectKnowledgeBundles from "../../skills/select-knowledge-bundles/SKILL.md?raw";

export const proposalSkillNames = [
	"draft-rfp-response",
	"recommend-bid-strategy",
	"select-knowledge-bundles",
] as const;

export const proposalSkillSources = {
	"draft-rfp-response": draftRfpResponse,
	"recommend-bid-strategy": recommendBidStrategy,
	"select-knowledge-bundles": selectKnowledgeBundles,
} satisfies Record<(typeof proposalSkillNames)[number], string>;

export const proposalInstructions =
	"For proposals, quotes, and RfPs, load the applicable skill or call read_proposal_skill. " +
	"Use list_bundles and choose relevant readable bundles yourself. Call choose_knowledge to apply and display your picks, then continue with the draft immediately. " +
	"Do not ask the user to select or confirm bundles, even if the app does not render. " +
	"Use gather_evidence or retrieve_proposal_evidence when available, otherwise search_concepts and read_concept. " +
	"Follow the loaded skill to save the quote in the proposal workspace or with the current harness's artifact or file-creation tools. Open it in the available preview or return a link to the verified file. Keep the full quote in the document. " +
	"Cite concept IDs separately and mark missing evidence, prices, and terms as open. Honor any bundle changes the user makes later.";

function registerSkill(name: (typeof proposalSkillNames)[number]) {
	return McpServer.skill({
		uri: `skill://opencap/${name}/SKILL.md`,
		files: { "SKILL.md": proposalSkillSources[name] },
	});
}

export const ProposalSkills = Layer.mergeAll(
	registerSkill("draft-rfp-response"),
	registerSkill("recommend-bid-strategy"),
	registerSkill("select-knowledge-bundles"),
);
