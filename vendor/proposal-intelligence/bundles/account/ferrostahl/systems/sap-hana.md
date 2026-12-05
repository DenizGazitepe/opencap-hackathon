---
type: System
title: SAP HANA
description: SAP HANA as the target database platform of the migration from the Oracle-based SAP system.
tags: [ferrostahl, sap, hana, migration, database]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

SAP HANA is the target platform of the migration of the [SAP ERP system](sap-erp.md) away from its Oracle database. The migration has not been completed. The [Oracle database](oracle-database.md) continues to run the nightly batch and the daytime production workloads.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-thomas-wagner]

# Migration Work

- [CDS views](cds-views.md) were developed by an external consultant for the migration; their status is being assessed as part of the migration project.
- [Fiori](fiori.md) apps were planned on top of the CDS views.
- A separate [HANA test instance](hana-test-instance.md) exists.
- Process description: [HANA Migration](../processes/hana-migration.md).

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
