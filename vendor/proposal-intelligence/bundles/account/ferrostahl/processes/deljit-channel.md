---
type: Process
title: DELJIT Channel
description: Processing channel for DELJIT just-in-time delivery schedules, including the manual morning check of message sequencing.
tags: [ferrostahl, deljit, edi, oem-messages]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

The DELJIT channel is the processing channel for just-in-time delivery schedules ([DELJIT](../glossary/deljit.md)) from customers. It was described by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md).[^interview-2026-07-15-hans-juergen-vogel]

# Description

- The channel interacts with the SAP nightly batch. This interaction has a known timing problem that can lead to messages being processed in the wrong order.
- To verify the sequencing, Hans-Jürgen Vogel performs a manual check every morning.

# Steps

1. The SAP nightly batch runs.
2. Each morning the sequence of the messages is checked manually.

# Roles and Systems

- **Manual check:** [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)
- **Systems:** [PI/PO Middleware](../systems/pi-po-middleware.md) and [SAP ERP (LogiCore)](../systems/sap-erp.md)

# Related

- [DELJIT Processing Timing](../risks/deljit-processing-timing.md)
- [Manual DELJIT Sequence Check](manual-deljit-sequence-check.md)
- [DELFOR Processing](delfor-processing.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
