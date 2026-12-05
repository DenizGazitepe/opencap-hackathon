---
type: Glossary Term
title: OEM Mappings
description: Customer-specific message mappings in the PI/PO system that are tailored to individual OEM customers.
tags: [ferrostahl, pi-po, oem, mapping]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-priya-sharma
    resource: /interviews/2026-07-15-priya-sharma.md
    title: 'Transition Interview: Priya Sharma'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Definition

A mapping translates the structure of a message from one format to another. OEM mappings are mappings in the [PI/PO middleware](../systems/pi-po-middleware.md) that are tailored to individual OEM customers. They implement integration logic specific to each OEM.[^interview-2026-07-15-priya-sharma]

# Use at Ferrostahl

OEM mappings sit between the IDocs from SAP and the formats required by the [OEM customers](oem-customers.md), such as [DELFOR](delfor.md) and [DELJIT](deljit.md). They are complex because each customer has its own requirements. Priya Sharma of the [PI/PO support partner](pi-po-support-partner.md) described them as the most intricate part of the PI/PO landscape. See [PI/PO Documentation](../processes/pi-po-documentation.md) and [PI/PO to OEM Systems Interface](../integrations/pi-po-to-oem-systems.md).

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
