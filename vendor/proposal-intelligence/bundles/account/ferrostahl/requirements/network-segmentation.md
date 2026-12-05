---
type: Requirement
title: Network Segmentation Between Office IT and Production IT
description: Requirement to separate the office IT network from the production IT network with VLANs and firewalls in line with TISAX.
tags: [ferrostahl, network, security, tisax]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Requirement

The office IT network and the production IT network are to be separated in line with the [TISAX](../glossary/tisax.md) requirement to separate office IT from production IT at the level "Very High". See also [TISAX Compliance](tisax-compliance.md).[^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-15-markus-schneider]

# Target State

- [VLANs and firewalls](../glossary/vlans-and-firewalls.md) separate the office and production network zones.
- Traffic between the office environment and the production (operational technology) environment is restricted to defined, controlled paths (see [Office IT to Production IT](../integrations/office-it-to-production-it.md)).

# Proposed Solution

[Markus Schneider](../people/markus-schneider.md), responsible for network and infrastructure, proposed implementing VLANs and firewalls to create a logical separation between the office and production environments.

# Rationale

Segmentation prevents threats from moving from the less trusted office environment into the production systems. It protects sensitive manufacturing data and processes.

# Raised By

- [Ralf Zimmermann](../people/ralf-zimmermann.md), information security officer.
- Markus Schneider, in his interview on 2026-07-15.

# Related

- Status: [Information Security Audit Status](../risks/security-audit-status.md)

[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
