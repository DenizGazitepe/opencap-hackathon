---
type: Process
title: DELFOR Processing
description: Processing of DELFOR delivery forecast messages, including the variant for two customers that uses a custom Z-segment.
tags: [ferrostahl, delfor, edi, oem-messages]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Purpose

DELFOR processing handles incoming delivery forecast messages ([DELFOR](../glossary/delfor.md)) from customers within the system landscape. It was described by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md).[^interview-2026-07-15-hans-juergen-vogel]

# Description

- Standard DELFOR messages follow the standard processing path.
- For two customers the processing deviates from the standard because sequence-dependent additional fields have to be processed.
- These additional fields are handled through a custom [Z-segment](../glossary/z-segment.md).

# Roles and Systems

- **Contact:** [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)

# Related

- [PI/PO Middleware](../systems/pi-po-middleware.md)
- [OEM Mappings](../glossary/oem-mappings.md)
- [Use of a Z Segment for Sequence-Dependent Fields](../decisions/2026-07-15-use-z-segment-for-sequence-fields.md)
- [DELJIT Channel](deljit-channel.md)
- [OEM Message Formats](../requirements/oem-message-formats.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
