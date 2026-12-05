---
type: Stakeholder Assessment
title: 'Stakeholder notes: Markus Schneider'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Markus Schneider
organization: customer
sources:
  - id: interview-2026-07-15-andreas-richter
    resource: /interviews/2026-07-15-andreas-richter.md
    title: 'Transition Interview: Andreas Richter'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Markus Schneider (Infrastructure Manager), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-andreas-richter][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-ralf-zimmermann]

# Assessment

- **Attitude toward 3C:** Skeptical toward 3C: drawing on his past experience in infrastructure sales, he doubts that 3C can deliver on its promises, especially regarding SEQ-Master. He advises a thorough physical inventory, prioritizing network segmentation and server replacement, and talking directly to operational staff.
- **Influence on decisions:** Owner of the infrastructure view; he proposed the network segmentation solution, which was rejected because of cost. He reported the segmentation issue to Thomas Wagner and Ralf Zimmermann, among others, but no action was taken.
- **Observed behavior:** Provides a candid assessment of the current state of the infrastructure and highlights risks.

# Concerns and Personal Context

- The SEQ-Master server is a physical Windows Server 2008 R2 machine without support, virtualization or a tested backup; if it fails, production stops immediately with no failover, no replacement system and no plan.
- Missing segmentation allows direct access from office notebooks to shop-floor PLCs (including conveyor belt controls); a TISAX auditor flagged this, and failing to remediate it could mean losing the TISAX label and with it OEM business, which he describes as existentially threatening.
- A past decision to keep the server physical was driven by Wolfgang Krause's claim of performance issues with the PLC connection; this was never tested and a replacement request was denied for budget reasons.
- The MPLS bandwidth of 100 Mbit/s per plant is insufficient during concurrent batch jobs and data replication; the HANA test instance is under-dimensioned for continued use.

# Knowledge and Dependencies

- The backup of the SEQ-Master database is opaque to him: Wolfgang Krause manages it independently.
- The connection between the SEQ-Master server and the PLC relies on a USB-to-serial adapter that is no longer commercially available.
- He has past experience in infrastructure sales.
- In his view the infrastructure has grown over time rather than by design.
- He proposed a network segmentation solution based on VLANs and firewalls to separate office IT and production IT.
- He names Mehmet Öztürk and Piotr Kowalski as operational staff who know where the problems lie.

See also [Markus Schneider](markus-schneider.md).

[^interview-2026-07-15-andreas-richter]: Transition Interview: Andreas Richter
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
