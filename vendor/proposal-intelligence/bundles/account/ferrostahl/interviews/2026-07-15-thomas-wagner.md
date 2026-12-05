---
type: Interview Recap
title: 'Transition Interview: Thomas Wagner'
description: Recap of the transition interview with Thomas Wagner in July 2026.
tags: [ferrostahl, interview, transition, it-leadership, hana-migration]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_thomas_wagner.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Thomas Wagner, IT leader at Ferrostahl, held on 2026-07-15. He reflects on the failed HANA migration, which failed because of an unqualified consultant from ITSC Süd and a lack of handover. As a result, a young, modern development team under Cemile Arslan was pushed into ticket support, and most of its members left the company.

Wagner describes the discrepancy between the formally valid but not enforced SLA and operational reality, for example during SEQ-Master outages. He addresses the resistance of the experienced technician Dieter Grossmann to the transition: Dieter does not feel taken on board by Transition Manager Sevda, who is methodologically strong but technically inexperienced. In addition, Wagner sees untapped potential in the junior employee Lena Hofmann, whom he wants to position as a bridge-builder for 3C. He names as the biggest risks Dieter's premature departure without knowledge transfer and the possible loss of external SEQ-Master support by Wolfgang Krause.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Thomas Wagner](../people/thomas-wagner.md) - IT leader at Ferrostahl for twelve years, who describes the failed HANA migration, the untapped potential of young developers and the risks of the transition from his leadership perspective. (T2)
* [ITSC Süd](../glossary/incumbent-it-service-provider.md) - Outsourcing service provider that took over Ferrostahl's IT, engaged an unqualified consultant for the HANA migration and let the project fail without a handover. (T2)
* [SAP HANA](../systems/sap-hana.md) - Target system of the migration. After the failure it is only half implemented and delivers no results, while the legacy Oracle system continues to run. (T4)
* [Oracle Database](../systems/oracle-database.md) - The legacy system that remains in productive use, with the batch running at night and production during the day, because the HANA migration failed. (T6)
* [CDS Views](../systems/cds-views.md) - Core Data Services views created by an unqualified consultant that never worked. They were meant to be used for modern Fiori apps but are now unused. (T4)
* [Fiori](../systems/fiori.md) - Modern applications that the young development team wanted to build with the CDS views, which failed because of the failed HANA project. (T6)
* [Cemile Arslan](../people/cemile-arslan.md) - Last remaining developer of an originally five-person team with modern skills, built up by ITSC Süd. She is now stuck in ticket support but still has hope. (T8)
* [Service Level Agreement](../requirements/service-level-agreement.md) - Formally valid service level agreement with 99.5% availability, 30-minute P1 response time and penalty clauses, which is not enforced in practice. (T12)
* [SEQ-Master](../systems/seq-master.md) - Critical system for which it takes hours until someone reacts in case of an outage, although the SLA prescribes short response times. (T12)
* [Dieter Grossmann](../people/dieter-grossmann.md) - Experienced technician who blocks the transition because he feels bypassed and rejects Sevda, the technically inexperienced Transition Manager. His premature departure is considered the biggest risk. (T14)
* [Sevda Aksoy](../people/sevda-aksoy.md) - Transition Manager who is methodologically strong but technically inexperienced and is therefore not accepted by Dieter Grossmann. (T14)
* [Lena Hofmann](../people/lena-hofmann.md) - Junior employee with a bachelor's degree in business informatics and modern cloud and automation skills, who currently coordinates tickets below her qualification level and is seen as a bridge-builder for the transition. (T18)
* [Aylin Demir](../people/aylin-demir.md) - Logistics key user who is friends with Lena Hofmann and advocates for a more meaningful role for her. (T18)
* [Wolfgang Krause](../people/wolfgang-krause.md) - External support for SEQ-Master. A possible loss of his contract is a risk because the system could then be left without support. (T22)
* [Klaus Hartmann](../people/klaus-hartmann.md) - According to Thomas Wagner, a person who thinks only in numbers and does not care about Dieter Grossmann's personal situation. (T16)
* [HANA Migration](../processes/hana-migration.md) - A failed project, shaped by an unqualified consultant, a lack of handover and missing documentation, and regarded as a turning point for the IT department. (T4)
* [IT Service Provider Transition](../processes/it-service-provider-transition.md) - The ongoing handover process, from which Thomas Wagner hopes for a proactive provider (3C), adherence to SLAs and a meaningful involvement of young talent. (T10)
* [Knowledge Holder Availability in the Transition](../risks/knowledge-holder-availability.md) - The biggest risk of the transition: that Dieter Grossmann leaves before transferring his knowledge, or that Wolfgang Krause does not get a contract, so that critical system knowledge is lost. (T22)
