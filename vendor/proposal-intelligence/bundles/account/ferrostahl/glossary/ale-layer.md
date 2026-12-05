---
type: Glossary Term
title: ALE Layer
description: SAP Application Link Enabling layer that transfers IDocs from the SAP system to the PI/PO middleware.
tags: [ferrostahl, sap, idoc, integration]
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

ALE (Application Link Enabling) is the SAP technology for distributing business data between systems. The ALE layer is the component inside the SAP system that sends [IDocs](idoc.md) to other systems.[^interview-2026-07-15-hans-juergen-vogel]

# Use at Ferrostahl

At Ferrostahl the ALE layer transfers IDocs generated in the SAP system ([SAP ERP (LogiCore)](../systems/sap-erp.md)) to the [PI/PO middleware](../systems/pi-po-middleware.md) for processing. The hand-over point is described in [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md).

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
