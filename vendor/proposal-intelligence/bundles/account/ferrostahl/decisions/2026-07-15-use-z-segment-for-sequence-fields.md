---
type: Decision
title: Use of a Z Segment for Sequence-Dependent Fields
description: Decision record on a custom Z segment for sequence-dependent DELFOR fields.
tags: [ferrostahl, idoc, delfor, z-segment, edi]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
aliases: [decisions/entscheidung_fuer_z_segment.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

A custom [Z segment](../glossary/z-segment.md) was implemented in the IDoc structure to handle sequence-dependent fields in [DELFOR](../glossary/delfor.md) processing for two customers. A standard approach was not used.[^interview-2026-07-15-hans-juergen-vogel]

# Context

- **Scope:** DELFOR (delivery forecast) processing.
- **Affected customers:** two customers, who are not named in the interviews.
- The standard [IDoc](../glossary/idoc.md) structure could not handle the sequence-dependent fields that these customers require (see [OEM Message Formats](../requirements/oem-message-formats.md)).
- The decision is described by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) in his interview on 2026-07-15. The date is not stated.

# Consequences

- The IDoc structure deviates from the standard (see [IDoc Structure](../systems/idoc-structure.md)).
- The Z segment needs custom development and maintenance.
- It may affect future upgrades or compliance with the standard.

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
