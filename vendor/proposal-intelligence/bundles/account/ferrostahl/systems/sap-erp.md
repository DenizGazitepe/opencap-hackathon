---
type: System
title: SAP ERP (LogiCore)
description: The SAP ERP system at Ferrostahl, called LogiCore, covering its three-tier landscape, functional scope, users and interfaces.
tags: [ferrostahl, sap, erp, logicore, landscape]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-15-andreas-richter
    resource: /interviews/2026-07-15-andreas-richter.md
    title: 'Transition Interview: Andreas Richter'
  - id: interview-2026-07-15-michael-krueger
    resource: /interviews/2026-07-15-michael-krueger.md
    title: 'Transition Interview: Michael Krüger'
  - id: interview-2026-07-15-juergen-beck
    resource: /interviews/2026-07-15-juergen-beck.md
    title: 'Transition Interview: Jürgen Beck'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-fatma-koc
    resource: /interviews/2026-07-15-fatma-koc.md
    title: 'Transition Interview: Fatma Koç'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

LogiCore is the name of the SAP ERP system at Ferrostahl. It is the standard ERP system for core business processes such as order processing, picking, shipping, finance, procurement and material requirements planning (MRP). It is operated by the [incumbent IT service provider](../glossary/incumbent-it-service-provider.md) and is not going to be decommissioned during the transition to 3C.[^interview-2026-07-15-aylin-demir][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-melek-yilmaz][^interview-2026-07-15-andreas-richter][^interview-2026-07-15-michael-krueger][^interview-2026-07-15-juergen-beck][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-fatma-koc]

# System Landscape

LogiCore is a classic three-tier landscape:

| Tier | Purpose |
|---|---|
| Development (DEV) | Building and unit-testing changes |
| Quality (QAS) | Integration and quality assurance testing |
| Production (PRD) | The live system serving end users |

An SAP dispatcher sits at the entry point of the landscape and distributes incoming requests to the available work processes. The production database is an [Oracle database](oracle-database.md); the SAP workloads run on [six blade servers](sap-blade-servers.md). The migration of the platform to [SAP HANA](sap-hana.md) has not been completed.

# Functional Scope and Users

- **Order processing, picking and shipping:** used by [Aylin Demir](../people/aylin-demir.md), SAP key user for logistics.
- **Sales and distribution:** the [SAP SD](sap-sd.md) module is used to view customer orders and monitor delivery schedules.
- **Finance:** accounts payable work ([Fatma Koç](../people/fatma-koc.md)), invoice verification (MIRO) and payment runs ([Melek Yılmaz](../people/melek-yilmaz.md)), using SAP-specific transactions.
- **Procurement and MRP:** the [MRP run](../processes/mrp-run.md) is a key function of the system.

Users work with the system through [SAP GUI](sap-gui.md); [Fiori](fiori.md) apps were planned as a modern UI.

# Batch Logic and Standard Operations

SAP is a standard system: its standard operations are documented and transferable. The batch logic must be understood before any change is made. A nightly batch job runs in the system and generates IDocs; the timing of this job relative to DELJIT message processing is described in [DELJIT Channel](../processes/deljit-channel.md). See also [Batch Job Chain](../processes/batch-job-chain.md).

# Interfaces

- **SEQ-Master:** standard SAP functionality cannot handle sequencing, which is why [SEQ-Master](seq-master.md) was created. SAP provides data to it through a flat file written every 15 seconds and through a custom binary protocol; see [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md).
- **PI/PO and OEM systems:** SAP generates IDocs that are passed through the ALE layer to the [PI/PO middleware](pi-po-middleware.md); see [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md) and [IDoc Interface](idoc-interface.md).
- **CDS views:** [CDS views](cds-views.md) were developed as part of the HANA migration to expose data.
- **Custom code:** [Z programs and user exits](z-programs-and-user-exits.md) and [Z tables](z-tables.md) extend the standard system.

[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-15-andreas-richter]: Transition Interview: Andreas Richter
[^interview-2026-07-15-michael-krueger]: Transition Interview: Michael Krüger
[^interview-2026-07-15-juergen-beck]: Transition Interview: Jürgen Beck
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-fatma-koc]: Transition Interview: Fatma Koç
