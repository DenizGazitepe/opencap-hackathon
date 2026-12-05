---
type: Risk
title: TISAX Label Status
description: Risk record on the TISAX label status of Ferrostahl.
tags: [ferrostahl, risk, tisax, compliance, network-segmentation]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
aliases: [risks/loss_of_tisax_label.md, risks/new_service_provider_deprioritizing_security.md, risks/tisax-label-loss.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

If the critical network segmentation finding from the TISAX audit is not closed by the re-audit deadline, 18 months after the finding, Ferrostahl could lose its TISAX label. [Markus Schneider](../people/markus-schneider.md) and [Ralf Zimmermann](../people/ralf-zimmermann.md) described this risk.[^interview-2026-07-15-markus-schneider][^interview-2026-07-15-ralf-zimmermann]

A second aspect was raised by Ralf Zimmermann: 3C could postpone closing security findings, which could lead to a failed TISAX re-audit and the potential loss of the certification or compliance status. The concern relates to 3C taking over IT operations and the possibility that security remediation is delayed or deprioritized.

# Impact

- Without the TISAX label, Ferrostahl could not supply certain [OEM customers](../glossary/oem-customers.md).
- The business impact was characterized as existentially threatening.

# Context

- **Trigger condition:** the critical [network segmentation](../requirements/network-segmentation.md) finding is not closed by the re-audit deadline.
- **Second trigger:** open security findings are postponed after the handover to 3C.

# Related

- [Network Segmentation](../requirements/network-segmentation.md)
- [TISAX Compliance](../requirements/tisax-compliance.md)
- [TISAX Re-Audit](../processes/tisax-re-audit.md)
- [TISAX](../glossary/tisax.md)
- [Network Segmentation Proposal](../decisions/2026-07-15-network-segmentation-proposal.md)
- [Markus Schneider](../people/markus-schneider.md)
- [Ralf Zimmermann](../people/ralf-zimmermann.md)

[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
