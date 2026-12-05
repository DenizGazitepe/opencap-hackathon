---
type: Interview Recap
title: 'Transition Interview: Dieter Grossmann'
description: Recap of the transition interview with Dieter Grossmann in July 2026.
tags: [ferrostahl, interview, transition, sap-basis, oracle]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_dieter_grossmann.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is a recap of the transition interview with Dieter Grossmann, held on 2026-07-15. Grossmann is a veteran SAP Basis administrator; the interview covers his deep, undocumented knowledge of the company's SAP system landscape. He describes the system as a classic three-tier landscape (Development, Quality, Production) running on a 3.8 TB Oracle database with standby replication to Chemnitz.

The conversation details several critical technical challenges and custom configurations he has implemented over 22 years: a failed HANA migration attempt with incomplete CDS views, a production outage caused by an obsolete Z-program locking a non-existent table, and specific parameter tuning such as the Oracle undo tablespace set to 120 GB to prevent ORA-01555 errors. Grossmann expresses frustration with management's lack of technical understanding and its failure to facilitate proper knowledge transfer, stating that his expertise is not documented and will be lost when he retires. He emphasizes that only specific, technically deep questions would demonstrate competence and trigger his willingness to share his knowledge.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Dieter Grossmann](../people/dieter-grossmann.md) - SAP Basis administrator with over 22 years of experience who holds extensive undocumented knowledge of the system's custom configurations, historical problems and workarounds. (T2)
* [ITSC Süd](../glossary/incumbent-it-service-provider.md) - The organization that engaged a consultant for the HANA migration, whom Grossmann describes as a total failure, and which has not responded to his requests to train a successor. (T2)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - The SAP system landscape is a classic three-tier landscape consisting of Development, Quality and Production systems, with an SAP dispatcher distributing requests to work processes. (T6)
* [Oracle Database](../systems/oracle-database.md) - Underlying database of the SAP system, sized at 3.8 TB with standby replication to Chemnitz. Its undo tablespace was manually increased to 120 GB to prevent ORA-01555 errors. (T6)
* [HANA Migration](../processes/hana-migration.md) - A failed migration project in which a consultant built 40 incomplete CDS views that reference tables with different names on HANA than on Oracle, leaving the work unfinished and undocumented. (T2)
* [Enqueue Server](../systems/enqueue-server.md) - Critical SAP component that manages lock entries. A production outage occurred when a batch run hung because a user exit in an old Z-program failed to release a lock entry. (T6)
* [Z-Programs and User Exits](../systems/z-programs-and-user-exits.md) - Custom, obsolete code, including a 12-year-old Z-program with a user exit that locked a table which no longer exists, causing a two-hour production outage. (T8)
* [Cemile Arslan](../people/cemile-arslan.md) - According to Grossmann, she and her team are younger team members who want to move everything to the cloud but lack understanding of fundamental SAP Basis concepts such as lock entries. (T12)
* [Sevda Aksoy](../people/sevda-aksoy.md) - Transition manager who uses ITIL processes and milestone plans but, in Grossmann's view, has no SAP knowledge, which makes collaboration impossible for him. (T14)
* [Ralf Zimmermann](../people/ralf-zimmermann.md) - Information security officer who has documented that Grossmann holds de facto SAP_ALL rights on the production system, a situation that has not been changed. (T20)
* [Batch Job Chain](../processes/batch-job-chain.md) - Described as the heart of the system; if this chain breaks, production stops. It is the first thing Grossmann advises 3C to examine. (T22)
* [Oracle Undo Tablespace Sizing](../decisions/2026-07-15-oracle-undo-tablespace-sizing.md) - The undo tablespace was set to 120 GB instead of the standard 30 GB to resolve recurring ORA-01555 "snapshot too old" errors caused by long-running batch reports running in parallel with nightly jobs. (T18)
* [Privileged Access on the Production SAP System](../risks/sap-privileged-access.md) - Grossmann holds de facto SAP_ALL rights on the production system, a known and documented security risk that has not been remediated because the system is perceived to depend on his access. (T20)
* [SAP Basis Knowledge Continuity](../risks/sap-basis-knowledge-continuity.md) - Critical system knowledge, including custom scripts, parameter tuning and historical bug fixes, exists only in Grossmann's head and is not documented, posing a significant operational risk upon his retirement. (T10)
* [CDS Views](../systems/cds-views.md) - Core Data Services views built during the failed HANA migration; half are non-functional because they reference tables that exist on Oracle but have different names on HANA. (T4)
* [ORA-01555](../glossary/ora-01555.md) - Oracle error ("snapshot too old") that occurred because long-running batch reports conflicted with nightly jobs, which was the reason for increasing the undo tablespace. (T18)
* [rdisp/wp_no_vb](../glossary/rdisp-wp-no-vb.md) - SAP profile parameter for configuring the number of update work processes, mentioned as an example of the type of detailed question that would demonstrate competence. (T14)
* [rdisp/max_wprun_time](../glossary/rdisp-max-wprun-time.md) - SAP profile parameter that Grossmann increased beyond the standard value to accommodate long-running background jobs. (T20)
* [Oracle Production to Chemnitz Standby](../integrations/oracle-production-to-chemnitz-standby.md) - The 3.8 TB Oracle production database has a standby replication connection to a secondary site in Chemnitz. (T6)
* [SAP RFC Connections](../integrations/sap-rfc-connections.md) - Remote Function Call connections, some of which Grossmann has manually configured as "unicode" and others as "non-unicode" based on specific requirements. (T16)
