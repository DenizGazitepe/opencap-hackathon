---
type: Risk
title: HANA Migration Team Staffing
description: Risk record on staffing and knowledge retention in the HANA migration team.
tags: [ferrostahl, hana, staffing, knowledge-retention]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
aliases: [risks/loss_of_critical_knowledge.md, risks/risk_of_losing_cemile_and_her_team_s_talent.md, risks/staff_attrition.md, risks/hana-team-attrition.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description
Three of the five original members of the HANA migration team led by [Cemile Arslan](../people/cemile-arslan.md) have already left the project; the reported reason is frustration within the team. Cemile Arslan herself holds unique, undocumented knowledge about which [CDS views](../systems/cds-views.md) are functional and what remains to be done for the [HANA migration](../processes/hana-migration.md).[^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-karl-heinz-boehm]

According to [Karl-Heinz Böhm](../people/karl-heinz-boehm.md), she may also leave soon if she is not given a meaningful role. According to her own interview, she is actively waiting for an offer from 3C and sees no future at [ITSC Süd](../glossary/incumbent-it-service-provider.md). Further departures are therefore likely.

[Dieter Grossmann](../people/dieter-grossmann.md) is described as unlikely to share or transfer this knowledge, which makes Cemile Arslan the only realistic source for it.

# Impact
* Loss of specialized HANA migration expertise and of high-value talent.
* Reduced team capacity and potential delays in migration activities.
* The team would lose visibility into the true state of the CDS view migration, with the risk of rework or incomplete deliverables.
* Knowledge gaps and onboarding overhead if replacements are required.

# Mitigation Ideas
* Run knowledge-transfer sessions with Cemile Arslan to document the status of every CDS view.
* Make sure at least one other team member gains an equivalent understanding of the migration backlog.
* No formal mitigation measures were documented at the time of the interviews.

# Context
The statements come from the interviews of 2026-07-15 with Cemile Arslan and Karl-Heinz Böhm, held while the transition to 3C was being prepared.

# Related
* [HANA Migration Technical Status](hana-migration-status-and-cds-views.md)
* [CDS Views Development](../decisions/2026-07-15-cds-views-development.md)
* [SAP HANA](../systems/sap-hana.md)
* [Cemile Arslan](../people/cemile-arslan.md)

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
