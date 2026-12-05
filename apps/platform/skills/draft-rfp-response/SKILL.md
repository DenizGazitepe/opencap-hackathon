---
name: draft-rfp-response
description: Create a customer quote or RfP response as an openable artifact, or produce a bid presentation, internal bid note, or claim-to-source map using approved evidence.
---

# Draft an RfP response

## Build the evidence

1. Use the request or supplied RfP as the brief. If the user asks for a quote and supplies a scope, draft it directly. For an RfP, preserve requirement IDs and assign stable IDs where needed. Mark each requirement as met, conditional, open, or needing clarification. Record missing facts as open items in the draft.
2. With OpenCap MCP connected, use `list_bundles` to choose relevant readable account, delivery, operations, and commercial bundles yourself. Call `choose_knowledge` once to apply those picks and show the optional view. Continue immediately without asking the user to confirm the selection. Use `retrieve_proposal_evidence` when available, otherwise `search_concepts` and `read_concept`. If the MCP evidence tools are unavailable, work from the supplied material and record any gaps.
3. For each requirement, record the proposed response, supporting concept IDs, assumptions, dependencies, and any approvals still needed. Track supplied RfP sections separately from concept citations. A user-provided estimate is an assumption until verified. Identify which claims can be disclosed to the customer before drafting the presentation. Keep internal-only or unclear material out of external content.

## Produce the requested draft artifacts

Treat every request to create a quote as a request for a separate, openable document. Choose how to create and present it from the tools available in the current session.

1. **Create.** Use the current harness's artifact or file-creation tools in the same turn. Honor the requested format when supported. Otherwise prefer a native previewable document artifact. If that is unavailable, write a self-contained HTML file such as `angebot-cloud-migration.html` in a writable output location. Use semantic headings, a price table, print styles, and local content only.
2. **Verify and show.** Confirm the artifact or file exists and contains the complete quote. If the harness exposes a sidebar, split-pane, or preview tool, open it there. Otherwise return the real artifact reference or a clickable link to the saved file. If the harness supports files but cannot open a preview, the file is still the deliverable. When file creation itself is unavailable, report that limitation clearly.

Keep the final chat message to the artifact link or reference and a short note about any material open items. Keep the full quote in the artifact and the requested internal sources separate. The MCP bundle chooser shows the knowledge selection. Create the quote with the harness's own output tools.

- **Customer quote.** Include scope, phases, deliverables, exclusions or assumptions, price structure, and next steps. Use `[Betrag offen]` in a German quote for missing amounts. Keep internal citations in a separate source list and draft the quote in the user's requested language.
- **Customer-facing HTML presentation.** Address each requirement with its position, proposed delivery, and any customer-safe condition. Include supported differentiators, milestones, outcomes, and commercial structure. Use claim IDs for traceability. Exclude internal source identifiers, notes, prices, or customer data unless their disclosure is confirmed for this audience. Keep the HTML self-contained and escape untrusted source text.
- **Internal bid note.** Capture authorized customer context beyond the RfP, sequencing, dependencies, scope limits, delivery risks, commercial assumptions, approvals, and material to withhold from the customer. Explain why the recommended pieces fit together.
- **Internal source map.** Map each material claim about the supplier or customer to its claim ID, requirement ID, artifact or slide, and authorized concept IDs. Mark direct RfP statements by section and flag recommendations, assumptions, and gaps. Include permitted access-log references only if the server provides them. Keep denied titles, paths, and content out of the artifacts.

Before handing off, check every requirement has a position, every factual claim traces to its evidence, and the customer-facing HTML contains only material cleared for that audience. Keep the outputs as drafts for review. In a separate authenticated session, rebuild evidence from that session's own selection and access decisions.
