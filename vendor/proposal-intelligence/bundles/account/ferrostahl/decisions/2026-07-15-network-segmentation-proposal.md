---
type: Decision
title: Network Segmentation Proposal
description: Decision record on the proposal to separate office and production networks.
tags: [ferrostahl, network, segmentation, security, tisax]
sensitivity: confidential
account: ferrostahl
aliases: [decisions/rejection_of_network_segmentation_proposal.md, decisions/2026-07-15-reject-network-segmentation-proposal.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

The proposal by [Markus Schneider](../people/markus-schneider.md) to separate office IT and production IT with [VLANs and firewalls](../glossary/vlans-and-firewalls.md) was rejected because it was considered too expensive. The proposal was not implemented due to financial constraints.

# Context

- The proposal was meant to create a logical separation between the office and production networks (see [Network Segmentation Between Office IT and Production IT](../requirements/network-segmentation.md)).
- The missing separation is an audit finding and relates to [TISAX](../glossary/tisax.md) (see [TISAX Compliance](../requirements/tisax-compliance.md)).
- The statement comes from [Ralf Zimmermann](../people/ralf-zimmermann.md) in the interview on 2026-07-15. The date of the rejection and the decision maker are not stated.

# Consequences

- Office notebooks can still reach the shop-floor PLCs without network-level restriction.
- The audit finding remains open and carries a risk for the TISAX label (see [TISAX Label Status](../risks/tisax-label-status.md)).
