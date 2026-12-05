---
type: Decision
title: Documentation of Custom Mapping Logic
description: Decision record on the documentation of custom mapping logic in PI/PO.
tags: [ferrostahl, documentation, mapping, pi-po, integron-consulting]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
aliases: [decisions/entscheidung_gegen_dokumentation.md, decisions/2026-07-15-forgo-mapping-documentation.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

[Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) of [Integron Consulting](../glossary/pi-po-support-partner.md) decided, consciously or implicitly, not to create separate documentation for the custom mapping logic and the error-handling routines.[^interview-2026-07-15-hans-juergen-vogel]

# Context

- **Affected components:** custom mapping logic (see [OEM Mappings](../glossary/oem-mappings.md)) and error-handling routines.
- **Responsible person:** Hans-Jürgen Vogel.
- He considered the logic inside the tool self-explanatory and kept the knowledge about it to himself. Separate documentation was therefore not seen as necessary.

# Consequences

- The knowledge about the mapping logic and error handling is not documented externally.
- There is a dependency on the implicit knowledge of one person (see [PI/PO Mapping Knowledge](../risks/pi-po-mapping-knowledge.md) and [OEM Mapping Logic Documentation](../risks/oem-mapping-logic-documentation.md)).

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
