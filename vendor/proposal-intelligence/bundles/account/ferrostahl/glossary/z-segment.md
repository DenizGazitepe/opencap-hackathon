---
type: Glossary Term
title: Z-Segment
description: Custom segment added to a standard SAP IDoc structure to carry additional, non-standard data fields.
tags: [ferrostahl, sap, idoc, customization]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

A Z-segment is a customer-specific extension of the standard SAP [IDoc](idoc.md) structure. It carries additional fields that the default IDoc segments do not cover, without changing the segments delivered by SAP.[^interview-2026-07-15-hans-juergen-vogel]

# Use at Ferrostahl

Z-segments are used in SAP integration scenarios where the standard IDoc structure is not sufficient, typically as part of a tailored interface between SAP and external systems. They allow customer-specific or project-specific data to be included in EDI processes. See [IDoc Structure](../systems/idoc-structure.md) and [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md).

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
