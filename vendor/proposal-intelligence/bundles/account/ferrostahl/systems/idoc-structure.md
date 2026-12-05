---
type: System
title: IDoc Structure
description: The standard SAP IDoc data structure and its customization with a custom Z-segment for two customers.
tags: [ferrostahl, idoc, z-segment, delfor, sap]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

The IDoc structure is the standard SAP data structure for electronic documents. It is the format in which business data is exchanged between SAP and external partners; see [IDoc](../glossary/idoc.md).[^interview-2026-07-15-hans-juergen-vogel]

# Customization

A custom [Z-segment](../glossary/z-segment.md) was added to the standard IDoc structure for two customers. It carries the sequence-dependent fields required for [DELFOR](../glossary/delfor.md) processing, which the standard structure could not handle. Changes to this segment affect the sequence logic of the IDoc processing, so they have to be made with knowledge of its modification history.

# Related

- [IDoc Interface](idoc-interface.md)
- [Integration Builder](integration-builder.md)
- [DELFOR Processing](../processes/delfor-processing.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
