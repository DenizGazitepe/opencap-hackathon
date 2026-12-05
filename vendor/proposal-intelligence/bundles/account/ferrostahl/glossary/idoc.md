---
type: Glossary Term
title: IDoc
description: Intermediate Document, the standard SAP data format for exchanging structured business data with other systems.
tags: [ferrostahl, sap, edi, idoc]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

An IDoc (Intermediate Document) is a standard SAP data format for electronic data interchange. It carries structured business data between SAP systems and external applications.[^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-arjun-mehta]

# Use at Ferrostahl

- The SAP system ([SAP ERP (LogiCore)](../systems/sap-erp.md)) generates IDocs, which the [PI/PO middleware](../systems/pi-po-middleware.md) consumes and processes. They are transferred through the [ALE layer](ale-layer.md); see [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md).
- The IDoc interface and its mappings are key components for reliable EDI communication (see [IDoc Interface](../systems/idoc-interface.md) and [EDI to SAP Interface](../integrations/edi-to-sap.md)).
- Standard IDocs can be extended with a [Z-segment](z-segment.md).

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
