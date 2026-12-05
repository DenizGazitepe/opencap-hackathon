---
type: Risk
title: HANA Migration Project History
description: Risk record on the course and handover of the HANA migration project.
tags: [ferrostahl, sap-hana, migration, cds-views, itsc-sued]
sensitivity: confidential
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
  - id: interview-2026-07-15-lena-hofmann
    resource: /interviews/2026-07-15-lena-hofmann.md
    title: 'Transition Interview: Lena Hofmann'
  - id: interview-2026-07-16-stefan-bauer
    resource: /interviews/2026-07-16-stefan-bauer.md
    title: 'Transition Interview: Stefan Bauer'
aliases: [risks/itsc-sued-handover-and-hana-engagement.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

Several interviewees describe the HANA migration project (Oracle to SAP HANA) as failed.[^interview-2026-07-15-klaus-hartmann][^interview-2026-07-15-frank-weber][^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-bernd-fischer][^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-karl-heinz-boehm]

- [Klaus Hartmann](../people/klaus-hartmann.md) calls it a failed initiative, and [Frank Weber](../people/frank-weber.md) calls it a catastrophe. According to them, a large amount of money was spent without any results, so the business case was no longer tenable.
- The project is described as the biggest operational challenge of recent years and as a turning point for the IT department. It changed how projects and external consultants are handled.
- ITSC Süd engaged an external consultant to lead the migration. The consultant is described as unqualified and incompetent; Dieter Grossmann calls the engagement a "total failure". The consultant built about 40 incomplete CDS Views that reference tables with different names on HANA than on Oracle, and the test environment is described as misconfigured. The technical implementation turned out to be more complex than initially expected.
- The delivered work is described as half-broken, without tests or documentation, left unfinished and without a proper handover; Thomas Wagner says the project was allowed to fail without any handover.
- [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) attributes the failure additionally to a lack of accountability at ITSC Süd, which allowed the technical problems to go unaddressed.
- Three of the five team members quit. The work was abandoned on the instruction of [Dieter Grossmann](../people/dieter-grossmann.md).
- [Bernd Fischer](../people/bernd-fischer.md) refers to the tender documents instead of answering detailed questions on the HANA migration.

# Further Statements About the Incumbent Provider

The following critical statements about ITSC Süd were made in the interviews of 2026-07-15 and 2026-07-16 and are kept here because they relate to the same handover:[^interview-2026-07-15-lena-hofmann][^interview-2026-07-16-stefan-bauer]

- **Successor training:** ITSC Süd has not responded to Dieter Grossmann's requests to train a successor, which leaves a knowledge gap in SAP Basis administration; see [SAP Basis Knowledge Continuity](sap-basis-knowledge-continuity.md).
- **Organizational culture:** processes at ITSC Süd are described as unchallenged and driven by habit, with a tolerance for unauthorized changes in the production environment; see [Production Change Control](production-change-control.md).

# Impact

- The outcome of the project was the trigger for re-tendering the IT services and changing the service provider from ITSC Süd to 3C.
- The HANA migration is not completed, so the open points have to be handed over to 3C without a proper handover of the work done.
- Without a trained successor, SAP Basis knowledge stays with a single administrator during the transition to 3C.

# Context

The migration is described neutrally in [HANA Migration](../processes/hana-migration.md); its technical status is described in [HANA Migration Technical Status](hana-migration-status-and-cds-views.md). The decision to re-tender is described in [IT Services Tender](../decisions/2026-07-15-it-services-tender.md).

# Related

- [HANA Migration](../processes/hana-migration.md)
- [HANA Migration Technical Status](hana-migration-status-and-cds-views.md)
- [HANA Migration Team Staffing](hana-team-staffing.md)
- [CDS Views Development](../decisions/2026-07-15-cds-views-development.md)
- [IT Service Provider Transition](../processes/it-service-provider-transition.md)

[^interview-2026-07-15-klaus-hartmann]: Transition Interview: Klaus Hartmann
[^interview-2026-07-15-frank-weber]: Transition Interview: Frank Weber
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-bernd-fischer]: Transition Interview: Bernd Fischer
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-lena-hofmann]: Transition Interview: Lena Hofmann
[^interview-2026-07-16-stefan-bauer]: Transition Interview: Stefan Bauer
