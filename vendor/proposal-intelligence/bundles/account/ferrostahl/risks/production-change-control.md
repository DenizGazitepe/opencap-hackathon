---
type: Risk
title: Production Change Control
description: Risk record on the control of changes to the production system.
tags: [ferrostahl, risk, change-management, production, qm-handbook]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
aliases: [processes/direct_to_production_changes.md, processes/production_changes_without_approval.md, risks/unapproved-production-changes.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

[Dieter Grossmann](../people/dieter-grossmann.md) makes changes directly on the production system without prior testing or formal release approval. This is a non-standard practice and a violation of section 3.1 of the QM handbook. [Sabine Lehmann](../people/sabine-lehmann.md) described the practice as a breach of the QM handbook, and [Cemile Arslan](../people/cemile-arslan.md) described the lack of testing and release approval.[^interview-2026-07-15-sabine-lehmann][^interview-2026-07-15-cemile-arslan]

The practice is known to [Thomas Wagner](../people/thomas-wagner.md) and [Bernd Fischer](../people/bernd-fischer.md). It is tolerated because Dieter Grossmann is considered irreplaceable within the organization.

# Impact

- Standard testing and release approval processes are bypassed.
- Unverified changes enter the production environment directly.
- Quality management rules are undermined, which is also relevant for audits.

# Context

The tolerance of the practice is recorded as a decision. The same person's broad authorization on the production system and the dependence on his knowledge are covered by separate risks.

# Related

- [Handling of Production Changes](../decisions/2026-07-15-production-change-handling.md)
- [QM Handbook](../processes/qm-handbook.md)
- [Change Process](../processes/change-process.md)
- [Privileged Access on the Production SAP System](sap-privileged-access.md)
- [SAP Basis Knowledge Continuity](sap-basis-knowledge-continuity.md)
- [Strict Process Adherence](../requirements/strict-process-adherence.md)
- [Dieter Grossmann](../people/dieter-grossmann.md)

[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
