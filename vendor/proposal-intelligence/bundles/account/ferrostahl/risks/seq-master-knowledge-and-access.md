---
type: Risk
title: SEQ-Master Knowledge and Access Arrangements
description: Risk record on SEQ-Master knowledge, administrative access and support.
tags: [ferrostahl, risk, seq-master, key-person, knowledge-transfer]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
aliases: [risks/risk_of_seq_master_failure.md, risks/seq_master_single_point_of_failure.md, risks/seq_master_support_gap.md, risks/single_point_of_failure_for_seq_master_admin_access.md, risks/wolfgang_krause_withholding_knowledge.md, risks/seq-master-key-person-dependency.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

[SEQ-Master](../systems/seq-master.md) depends heavily on one person, [Wolfgang Krause](../people/wolfgang-krause.md). Several interviewees described different aspects of the same dependency:[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-aylin-demir][^interview-2026-07-15-ralf-zimmermann]

- **Technical fragility and knowledge concentration:** [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) described SEQ-Master as technically fragile, with all critical knowledge about it concentrated in Wolfgang Krause.
- **Administrative access:** [Ralf Zimmermann](../people/ralf-zimmermann.md) stated that Wolfgang Krause is the sole holder of the SEQ-Master admin access. If he is unavailable, no one else can access the system.
- **No official support:** there is no official support arrangement for SEQ-Master. [Aylin Demir](../people/aylin-demir.md) relies on Wolfgang Krause's informal availability and is left without recourse when he is off duty. There is no escalation path and there are no documented troubleshooting procedures.
- **Possible incomplete knowledge transfer:** [Sevda Aksoy](../people/sevda-aksoy.md) suspects that Wolfgang Krause may be deliberately vague about SEQ-Master details in order to preserve his value as a future freelancer, which could lead to an incomplete transfer of knowledge to 3C.

# Impact

- If SEQ-Master has a problem after the cutover and Wolfgang Krause is no longer available, no one would understand the system, and production could be stopped (raised by Sevda Aksoy).
- Failure of SEQ-Master would be a major risk for the overall transition effort (Karl-Heinz Böhm).
- Administration, maintenance and emergency interventions could be blocked while the sole admin is unavailable.
- Users are blocked in their daily work while the informal contact is off duty.
- 3C could receive incomplete knowledge about critical system details.

# Context

SEQ-Master has no official support arrangement, and the transition of IT services from ITSC Süd to 3C increases the importance of capturing the knowledge held by Wolfgang Krause. No mitigation measures were described in the interviews for the access and support aspects.

# Mitigation Ideas

For the suspected incomplete knowledge transfer, the interview material suggests:

- Verify the completeness of transferred documentation.
- Conduct structured handover sessions with specific technical deep-dives.
- Consider contractual obligations regarding the completeness of knowledge transfer.

# Related

- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master Knowledge Continuity](../requirements/seq-master-knowledge-continuity.md)
- [Cooperation from Key Experts](../requirements/cooperation-from-key-experts.md)
- [Reliable Sequencer Support](../requirements/reliable-sequencer-support.md)
- [Post-Cut-Over Consulting Contract](../decisions/2026-07-15-post-cut-over-consulting-contract.md)
- [SEQ-Master Source Code Management](seq-master-source-code-management.md)
- [Wolfgang Krause](../people/wolfgang-krause.md)

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
