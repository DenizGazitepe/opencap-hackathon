---
type: Risk
title: Information Security Audit Status
description: Risk record on the status of information security audit items at Ferrostahl.
tags: [ferrostahl, risk, security, tisax, audit]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The information security officer [Ralf Zimmermann](../people/ralf-zimmermann.md) has documented several security audit findings that were still open at the time of the interviews in July 2026. He has escalated them without achieving corrective action.[^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-15-markus-schneider]

| Finding | Topic | Current state | Status |
|---|---|---|---|
| 14b | [Network segmentation](../requirements/network-segmentation.md) | The office and production networks are not segmented. No VLANs or firewalls restrict traffic between the office environment and the production (operational technology) environment, so office notebooks can reach the production line PLCs directly, including the conveyor belt control systems. Required for TISAX at assurance level "Very High". | open, critical |
| 17a | [Password rotation](../requirements/password-rotation.md) | The password of the SEQ-Master administrator access is not rotated, and no procedure for rotating privileged passwords exists for this system. The missing rotation is a security control gap. | open |
| 23c | [Privileged access](../requirements/privileged-access-review.md) | Excessive, SAP_ALL-like privileges exist on the production SAP system; see [Privileged Access on the Production SAP System](sap-privileged-access.md). | open |

Further weaknesses mentioned in the same context:

- SEQ-Master has no integration with an identity and access management (IAM) system.
- The SEQ-Master server runs Windows Server 2008 R2 on a single physical machine without failover; see [SEQ-Master Server Availability](seq-master-server-availability.md).
- Markus Schneider identified the missing network segmentation in his interview and reported it to the information security officer; his proposal for VLANs and firewalls is covered in [Network Segmentation Proposal](../decisions/2026-07-15-network-segmentation-proposal.md).

# Impact

- Malware or an attacker in the office network could reach production controls directly and stop the production line.
- Open critical findings at the TISAX re-audit, about 18 months after July 2026, put the TISAX label at risk; see [TISAX Label Status](tisax-label-status.md).

# Related

- [TISAX Compliance](../requirements/tisax-compliance.md)
- [TISAX Re-Audit](../processes/tisax-re-audit.md)
- [Office IT to Production IT Connection](../integrations/office-it-to-production-it.md)
- [PLC System](../systems/plc-system.md)

[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
