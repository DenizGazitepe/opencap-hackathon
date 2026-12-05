---
type: Risk
title: HANA Migration Technical Status
description: Risk record on the technical status of the HANA migration, its CDS views and the HANA test instance.
tags: [ferrostahl, risk, sap-hana, cds-views, migration]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
aliases: [risks/incomplete-cds-views.md, risks/incomplete_cds_views.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The migration of the SAP system from Oracle to [SAP HANA](../systems/sap-hana.md) did not reach its goal. Several interviewees describe the project as failed:[^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-sabine-lehmann][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-markus-schneider]

- [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) attributes the failure to an incompetent consultant who delivered non-functional [CDS views](../systems/cds-views.md) and a misconfigured test environment. [Thomas Wagner](../people/thomas-wagner.md) likewise describes the consultant as unqualified and says the CDS views never worked.
- SAP HANA is only half implemented and delivers no results, so the legacy Oracle system continues to run the nightly batch and daytime production.
- The Fiori apps that the young development team wanted to build on the CDS views could not be built because the HANA project failed.
- The [HANA test instance](../systems/hana-test-instance.md) has only 512 GB of RAM and is considered under-dimensioned for continued use ([Markus Schneider](../people/markus-schneider.md)). It has never been systematically tested ([Sabine Lehmann](../people/sabine-lehmann.md)).

# CDS Views Status

| Item | State |
|---|---|
| Planned and delivered views | 40 |
| Functional | about 20 |
| Not functional | about 20 |
| Tests | none |
| Documentation | none |
| Completion | not completed |

- The main technical cause is that the views reference tables that exist on the Oracle source system but have different names on HANA. [Dieter Grossmann](../people/dieter-grossmann.md) and [Cemile Arslan](../people/cemile-arslan.md) also mention the broken state.
- Nobody can identify from documentation which views are affected; the status of each individual view is not formally recorded. [Sevda Aksoy](../people/sevda-aksoy.md) raised this concern in her interview on 2026-07-15.
- 3C prepared its offer on the basis of the existing documentation, which does not reflect the actual state of the CDS views.

# Impact

- Only Cemile Arslan knows precisely which views work, and this knowledge is not formally captured.
- The unclear status poses a significant risk during the project handover, because the remaining work cannot be scoped or assigned reliably. Sevda Aksoy and others expect significant problems at handover.
- The legacy Oracle system cannot be replaced for the time being.

# Context

The 40 CDS views were built by an external consultant engaged for the HANA migration. Cemile Arslan, a developer at the incumbent service provider who is officially responsible for HANA development, knows their status and works on the migration backlog. One interview summary states that Cemile Arslan was hired to develop the views; most sources attribute the views to the external consultant, and this record follows the majority of sources. The decision to stop work on the broken views is described in [CDS Views Development](../decisions/2026-07-15-cds-views-development.md); the course of the project is described in [HANA Migration Project History](hana-migration-project-outcome.md).

# Related

- [Fiori](../systems/fiori.md)
- [Oracle Database](../systems/oracle-database.md)
- [HANA Migration](../processes/hana-migration.md)
- [HANA Migration Team Staffing](hana-team-staffing.md)

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
