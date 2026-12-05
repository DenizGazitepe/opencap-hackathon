---
type: Process
title: HANA Migration
description: Project to migrate the SAP ERP database from Oracle to SAP HANA, including the CDS Views delivered so far.
tags: [ferrostahl, sap-hana, migration, cds-views]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-klaus-hartmann
    resource: /interviews/2026-07-15-klaus-hartmann.md
    title: 'Transition Interview: Klaus Hartmann'
  - id: interview-2026-07-15-frank-weber
    resource: /interviews/2026-07-15-frank-weber.md
    title: 'Transition Interview: Frank Weber'
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-bernd-fischer
    resource: /interviews/2026-07-15-bernd-fischer.md
    title: 'Transition Interview: Bernd Fischer'
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

The HANA migration is the project to move the SAP ERP system from the [Oracle database](../systems/oracle-database.md) to [SAP HANA](../systems/sap-hana.md). The migration had not been completed at the time of the interviews in July 2026.[^interview-2026-07-15-klaus-hartmann][^interview-2026-07-15-frank-weber][^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-bernd-fischer][^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-karl-heinz-boehm]

# Description

- The target platform is SAP HANA; the current platform is Oracle.
- An external consultant developed the [CDS Views](../systems/cds-views.md) for the migration. Their status is being assessed as part of the migration project.
- Lessons learned from the project have been formally documented.
- [Cemile Arslan](../people/cemile-arslan.md) works on the migration backlog and the status of the CDS Views.
- The tender documents contain further details and open points on the HANA migration, see [IT Re-Tendering](it-re-tendering.md).

# Roles and Systems

- **Systems:** [Oracle Database](../systems/oracle-database.md), [SAP HANA](../systems/sap-hana.md), [HANA Test Instance](../systems/hana-test-instance.md) and [CDS Views](../systems/cds-views.md).
- **Provider:** the project was carried out within the scope of the [incumbent IT service provider](../glossary/incumbent-it-service-provider.md).

# Related

- [CDS Views Development](../decisions/2026-07-15-cds-views-development.md)
- [IT Services Tender](../decisions/2026-07-15-it-services-tender.md)
- [HANA Migration Technical Status](../risks/hana-migration-status-and-cds-views.md)
- [HANA Migration Team Staffing](../risks/hana-team-staffing.md)
- [HANA Migration Project History](../risks/hana-migration-project-outcome.md)

[^interview-2026-07-15-klaus-hartmann]: Transition Interview: Klaus Hartmann
[^interview-2026-07-15-frank-weber]: Transition Interview: Frank Weber
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-bernd-fischer]: Transition Interview: Bernd Fischer
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
