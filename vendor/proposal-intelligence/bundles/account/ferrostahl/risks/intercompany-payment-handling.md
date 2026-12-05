---
type: Risk
title: Intercompany Payment Handling
description: Risk record on the handling of intercompany payment items.
tags: [ferrostahl, risk, payment, workaround, documentation]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-15-fatma-koc
    resource: /interviews/2026-07-15-fatma-koc.md
    title: 'Transition Interview: Fatma Koç'
aliases: [risks/undocumented_workaround_dependency.md, risks/undocumented-payment-workaround.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

A manual workaround for resolving stuck intercompany payment items depends on an undocumented transaction. Only [Melek Yılmaz](../people/melek-yilmaz.md) and [Dieter Grossmann](../people/dieter-grossmann.md) know how to execute it, as Melek Yılmaz described in her interview.[^interview-2026-07-15-melek-yilmaz]

# Impact

- If the knowledge is not transferred before one of the two becomes unavailable, the workaround can no longer be used.
- Stuck intercompany payment items could then remain without a known resolution path.

# Context

The workaround is an operational and knowledge-continuity topic: the transaction is needed whenever intercompany payment items get stuck.

# Mitigation Ideas

- Document the transaction and its context.
- Train additional team members on the workaround.
- Investigate whether the root cause can be fixed so that the workaround is no longer needed.

# Additional Interview Notes

- Fatma Koç releases stalled payment-run postings guided by her own personal handwritten notes (the yellow notepad).[^interview-2026-07-15-fatma-koc]

# Related

- [Manual Release of Stuck Payment Items](../processes/manual-release-of-stuck-payment-items.md)
- [Intercompany Settlement](../processes/intercompany-settlement.md)
- [Payment Run](../processes/payment-run.md)
- [SAP Basis Knowledge Continuity](sap-basis-knowledge-continuity.md)
- [Melek Yılmaz](../people/melek-yilmaz.md)
- [Dieter Grossmann](../people/dieter-grossmann.md)

[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-15-fatma-koc]: Transition Interview: Fatma Koç
