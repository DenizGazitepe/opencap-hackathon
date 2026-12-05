---
type: Stakeholder Assessment
title: 'Stakeholder notes: Melek Yılmaz'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Melek Yılmaz
organization: customer
sources:
  - id: interview-2026-07-15-fatma-koc
    resource: /interviews/2026-07-15-fatma-koc.md
    title: 'Transition Interview: Fatma Koç'
  - id: interview-2026-07-15-michael-krueger
    resource: /interviews/2026-07-15-michael-krueger.md
    title: 'Transition Interview: Michael Krüger'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Melek Yılmaz (SAP Key User Finance), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-fatma-koc][^interview-2026-07-15-michael-krueger][^interview-2026-07-15-melek-yilmaz][^interview-2026-07-15-sevda-aksoy]

# Assessment

- **Attitude toward 3C:** Cautious: she is afraid of change and frequently questions why the transition is necessary when accounting already works (Sevda Aksoy). Toward 3C she demands stability, no surprises and advance notice of any change to the payment run or invoice verification, because of compliance requirements.
- **Influence on decisions:** Operational authority for the payment run; her requirement that financial processes stay stable and audit-proof is a condition for the transition.
- **Observed behavior:** Conscientious and almost pedantic (Sevda Aksoy). She relies on personal, unofficial documentation and on a workaround for stuck intercompany payment items that she developed with Dieter Grossmann using a transaction outside the standard process.

# Concerns and Personal Context

- Her greatest concern is that financial processes remain audit-proof after the transition.
- She worries that incorrect SEQ-Master feedback leads to incorrect inventory and invoice postings, which she identifies as a GoBD compliance problem; she admits she has not investigated in depth whether the SEQ-Master integration is GoBD-compliant.

# Knowledge and Dependencies

- The transaction used for manually releasing stuck intercompany payment items is known only to her and Dieter Grossmann; there is a risk if this knowledge is not transferred.

# Working Practices

- When the payment run stalls, Fatma Koç calls her to decide whether a posting can be released or has to wait. According to Michael Krüger she is currently responsible for the payment run.
- She uses an informal procedure, developed with Dieter Grossmann, to manually release stuck intercompany payment items (see [Manual Release of Stuck Payment Items](../processes/manual-release-of-stuck-payment-items.md)).
- She maintains personal process documentation.
- She works with SAP-specific transactions and terminology in finance.
- She notes that feedback from SEQ-Master affects quantity settlement and inventory accuracy.
- She would consult Jürgen Beck about the GoBD compliance of the SEQ-Master integration.

See also [Melek Yılmaz](melek-yilmaz.md).

[^interview-2026-07-15-fatma-koc]: Transition Interview: Fatma Koç
[^interview-2026-07-15-michael-krueger]: Transition Interview: Michael Krüger
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
