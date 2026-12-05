---
type: Glossary Term
title: VLANs and Firewalls
description: Technical components used to implement network segmentation by separating network traffic and controlling traffic between segments.
tags: [ferrostahl, network, security, segmentation]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Definition

VLANs (Virtual Local Area Networks) and firewalls together create isolated network segments:[^interview-2026-07-15-ralf-zimmermann]

- **VLANs** separate network traffic logically at layer 2, so that several distinct broadcast domains can share the same physical infrastructure.
- **Firewalls** enforce security policies by filtering traffic between network segments, typically at layer 3 and above.

Segmentation relies on VLANs to define the boundaries between segments and on firewalls to control and inspect the traffic that crosses them.

# Use at Ferrostahl

Ralf Zimmermann named VLANs and firewalls as the technical components for proper network segmentation. The requirement is described in [Network Segmentation](../requirements/network-segmentation.md); the connection between the office and production networks in [Office IT to Production IT Connection](../integrations/office-it-to-production-it.md).

[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
