---
type: Integration
title: Office IT to Production IT Connection
description: Network connection between the office IT environment and the production IT environment.
tags: [ferrostahl, network, plc, segmentation, production-it]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

This concept describes the network connection between the office IT environment and the production IT environment at Ferrostahl, which includes the production line controllers.[^interview-2026-07-15-markus-schneider][^interview-2026-07-15-ralf-zimmermann]

# Target State

- The production environment, including the [PLC system](../systems/plc-system.md) on the production line, is separated from the office network in line with [TISAX](../glossary/tisax.md).
- Separation is implemented with [VLANs and firewalls](../glossary/vlans-and-firewalls.md); access from office devices to production controls uses defined, controlled paths only.

# Related

- [Network Segmentation](../requirements/network-segmentation.md): requirement and proposal for separating the networks.
- [TISAX Compliance](../requirements/tisax-compliance.md)
- Status: [Information Security Audit Status](../risks/security-audit-status.md)

[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
