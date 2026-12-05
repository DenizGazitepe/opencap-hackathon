---
type: Process
title: Hidden Error Handling in Mapping Programs
description: Informal error-handling routines inside the OEM mapping programs that log errors and prevent messages from silently disappearing.
tags: [ferrostahl, mapping, error-handling, pi-po]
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

An informal, undocumented set of error-handling routines exists inside the mapping programs. The routines are not part of the official specification and are maintained by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md).[^interview-2026-07-15-hans-juergen-vogel]

# Description

The routines:

- catch errors such as empty mandatory fields,
- log the errors that occur,
- prevent messages from disappearing unnoticed in an error queue.

There are an estimated 10–15 such routines.

# Roles and Systems

- **Maintained by:** [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)
- **Systems:** the mapping programs in [PI/PO Middleware](../systems/pi-po-middleware.md); see also [OEM Mappings](../glossary/oem-mappings.md).

# Related

- [PI/PO Mapping Knowledge](../risks/pi-po-mapping-knowledge.md)
- [OEM Mapping Logic Documentation](../risks/oem-mapping-logic-documentation.md)
- [Alerting for Data Errors](../risks/data-error-alerting.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
