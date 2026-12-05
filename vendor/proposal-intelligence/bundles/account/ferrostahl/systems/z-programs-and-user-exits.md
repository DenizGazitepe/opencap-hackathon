---
type: System
title: Z Programs and User Exits
description: Custom ABAP extensions (Z programs and user exits) of the SAP system, including a past incident caused by an old user exit.
tags: [ferrostahl, sap, z-programs, user-exits, custom-code]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

Z programs and user exits are custom, non-standard extensions of the [SAP ERP system](sap-erp.md). They were developed for specific business requirements that standard functionality does not cover.[^interview-2026-07-15-dieter-grossmann]

# Known Incident

A Z program that is 12 years old contained a user exit that tried to lock a table that no longer exists. The lock entry was not released, a batch run hung, and the incident resulted in a two-hour production outage. The lock entries are managed by the [enqueue server](enqueue-server.md). The incident was described by [Dieter Grossmann](../people/dieter-grossmann.md).

# Related

- [Z Tables](z-tables.md)
- [Z-Segment](../glossary/z-segment.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
