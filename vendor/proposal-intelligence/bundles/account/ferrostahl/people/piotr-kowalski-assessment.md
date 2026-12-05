---
type: Stakeholder Assessment
title: 'Stakeholder notes: Piotr Kowalski'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Piotr Kowalski
organization: data-center-operator
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Piotr Kowalski (Hardware Maintenance Technician at Rechenwerk Stuttgart, the data center and hardware operator), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-markus-schneider][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-piotr-kowalski]

# Assessment

- **Attitude toward 3C:** His primary recommendation to 3C is to replace the SEQ-Master server immediately, before it fails; he hopes it survives until the transition.
- **Influence on decisions:** Technical authority for the hardware at Rechenwerk Stuttgart, but without decision power over investments.
- **Observed behavior:** Has warned for years about the outdated, non-virtualized SEQ-Master server and about the lack of spare parts, without any action being taken. He submitted a replacement request two years ago, which was denied because of budget constraints.

# Concerns and Personal Context

- The SEQ-Master server is unsupported, has no spare parts and no failover; its failure would halt production.
- He notes that Wolfgang Krause claims the PLC connection cannot be virtualized, but this has never been tested.
- The LTO-8 backup is reliable, but few people know how to operate it, and he has no visibility into whether the SEQ-Master database backup runs correctly.
- Old barter billing agreements from the 2000s between Rechenwerk Stuttgart and Ferrostahl ("one hand washes the other") may not be properly documented; Klaus Hartmann is suggested as a contact for questions about them. See [Historical Billing Arrangements](../risks/historical-billing-arrangements.md).

# Knowledge and Dependencies

- The six SAP blade servers are all over eight years old; the two Oracle database servers (primary and standby) are of a similar age.
- The SEQ-Master server is a Windows Server 2008 R2 machine that is not virtualized and is connected to the PLC via a USB-serial adapter from 2015.
- The backup of the SEQ-Master database is performed by Wolfgang Krause personally, without his oversight.
- He knows the infrastructure's problem areas, in particular for the SEQ-Master server; Markus Schneider and Karl-Heinz Böhm identify him as someone who knows where the problems lie.

See also [Piotr Kowalski](piotr-kowalski.md).

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
