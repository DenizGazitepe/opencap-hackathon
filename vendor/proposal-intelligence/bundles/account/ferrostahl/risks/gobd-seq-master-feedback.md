---
type: Risk
title: GoBD and SEQ-Master Feedback
description: Risk record on SEQ-Master feedback and the related inventory and invoice postings.
tags: [ferrostahl, gobd, compliance, seq-master]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
aliases: [risks/gobd_compliance_risk_from_seq_master_feedback.md, risks/gobd-compliance-risk.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description
Incorrect feedback from [SEQ-Master](../systems/seq-master.md) can lead to incorrect inventory and invoice postings. This would violate the GoBD principles, which require business transactions to be recorded completely, correctly and in an unalterable way. The risk was raised by [Melek Yılmaz](../people/melek-yilmaz.md).[^interview-2026-07-15-melek-yilmaz]

# Impact
* Inventory and invoice postings become incorrect.
* The completeness, correctness and unalterability of the records are affected.
* Non-compliant records pose a significant problem during tax audits.

# Context
SEQ-Master is the source of the incorrect feedback. The financial processes that depend on it are described separately.

# Related
* [SEQ-Master to Financial Processes Interface](../integrations/seq-master-to-financial-processes.md)
* [Stable and Audit-Proof Financial Processes](../requirements/stable-audit-proof-financial-processes.md)
* [Alerting for Data Errors](data-error-alerting.md)

[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
