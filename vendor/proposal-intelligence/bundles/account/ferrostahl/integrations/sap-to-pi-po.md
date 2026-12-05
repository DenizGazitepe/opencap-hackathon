---
type: Integration
title: SAP to PI/PO Interface
description: Integration point where IDocs generated in SAP are passed to the PI/PO middleware via the ALE layer.
tags: [ferrostahl, sap, pi-po, idoc, ale]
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

The SAP to PI/PO interface is the point at which [IDocs](../glossary/idoc.md) generated in the SAP system are handed over to the [PI/PO middleware](../systems/pi-po-middleware.md) for further processing.[^interview-2026-07-15-hans-juergen-vogel]

# Integration Flow

| Aspect | Description |
|---|---|
| Source | SAP system ([SAP ERP (LogiCore)](../systems/sap-erp.md)) |
| Target | PI/PO middleware |
| Mechanism | [ALE layer](../glossary/ale-layer.md) (Application Link Enabling) |
| Data format | IDocs |

1. IDocs are generated within the SAP system.
2. The ALE layer transmits these IDocs.
3. The IDocs are delivered to the PI/PO middleware, which processes them further.

# Related

- [IDoc Interface](../systems/idoc-interface.md)
- [IDoc Structure](../systems/idoc-structure.md)
- [PI/PO to OEM Systems Interface](pi-po-to-oem-systems.md)
- [Stable IDoc Interface](../requirements/stable-idoc-interface.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
