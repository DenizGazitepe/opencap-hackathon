---
type: Interview Recap
title: 'Transition Interview: Karl-Heinz Böhm'
description: Recap of the transition interview with Karl-Heinz Böhm in July 2026.
tags: [ferrostahl, interview, transition, seq-master, hana]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_karl_heinz_boehm.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Karl-Heinz Böhm, held on 2026-07-15. Böhm is a former ITSC Süd employee who now works for 3C. The interview focuses on the transition of IT services.

Böhm contrasts the lax, habit-driven culture at ITSC Süd with the disciplined, documented approach of 3C. He describes his unofficial role as backup for the critical SEQ-Master system and its severe technical weaknesses, including a fragile file interface and an outdated, non-virtualized server. He identifies key personnel risks, such as the indispensable knowledge of Wolfgang Krause and Dieter Grossmann, and points to untapped talent such as Cemile Arslan.

He attributes the failed HANA migration to an incompetent consultant and a lack of accountability. Finally, he offers a concrete transition plan involving key individuals and technical fixes, and positions himself as a willing and knowledgeable bridge between ITSC Süd and 3C.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) - Former ITSC Süd employee now working for 3C. He served as an unofficial backup for SEQ-Master and has deep, undocumented knowledge of the system and its dependencies. (T2)
* [Dieter Grossmann](../people/dieter-grossmann.md) - ITSC Süd employee who makes changes directly on production without following the proper processes, a practice known to and covered up by Bernd Fischer. Böhm identifies him as a critical path for the transition. (T2)
* [Bernd Fischer](../people/bernd-fischer.md) - Individual at ITSC Süd who is aware of Dieter Grossmann's unauthorized production changes but covers for him. He knows that Böhm is now with 3C but will not disclose this. (T2)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Sole expert on SEQ-Master at ITSC Süd. Böhm considers him invaluable but says he thinks commercially, and suggests engaging him as a freelancer to secure his cooperation during the transition. (T4) [Editor's note: Wolfgang Krause is an external freelancer without a formal relationship to ITSC Süd; see the stakeholder notes.]
* [Thomas Wagner](../people/thomas-wagner.md) - The person who originally asked Böhm to back up Wolfgang Krause unofficially on SEQ-Master. (T4)
* [Piotr Kowalski](../people/piotr-kowalski.md) - Employee of Rechenwerk Stuttgart who has been warning for years about the outdated, non-virtualized SEQ-Master server, but no action has been taken. (T6)
* [Mehmet Öztürk](../people/mehmet-oeztuerk.md) - Shift leader and first point of contact when SEQ-Master fails and Wolfgang Krause is unavailable. (T8)
* [Stefan Bauer](../people/stefan-bauer.md) - Member of the user support team who has no knowledge of SEQ-Master but serves as a contact to reach Böhm. (T8)
* [Cemile Arslan](../people/cemile-arslan.md) - Highly talented young developer in her late 20s with modern skills (CDS views, HANA) who is underused in ticket support. Böhm recommends pulling her into the transition to assess the CDS views. (T14)
* [Sevda Aksoy](../people/sevda-aksoy.md) - Transition manager at 3C. Böhm urges the interviewer to tell her to call him directly, as he can save her a lot of trouble. (T24) [Editor's note: Sevda Aksoy is a transition manager engaged by Ferrostahl, not by 3C.]
* [SEQ-Master](../systems/seq-master.md) - Critical system with a fragile file interface that lacks error handling and retries. It runs on an outdated, non-virtualized Windows Server 2008 R2 with no failover, and its knowledge is concentrated in one person. (T4)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - Standard system whose batch logic must be understood before any changes are made. Its standard operations are documented and transferable. (T12)
* [SAP HANA](../systems/sap-hana.md) - Target platform of the migration project that Böhm calls failed. He says the migration failed because of an incompetent consultant who delivered non-functional CDS views and a misconfigured test environment. (T16)
* [ITSC Süd](../glossary/incumbent-it-service-provider.md) - Incumbent IT service provider, which Böhm characterizes by unchallenged, habit-driven processes and a culture in which unauthorized production changes are tolerated. (T2)
* 3C - Incoming IT service provider, described by Böhm as having a disciplined culture in which actions are documented, tested and approved. (T2)
* [Rechenwerk Stuttgart](../glossary/data-center-operator.md) - Organization responsible for the SEQ-Master server, whose employee Piotr Kowalski has been warning about its outdated state. (T6)
* [Ferrostahl](../profile/company-profile.md) - The client company for which ITSC Süd and 3C provide services. Böhm is not on any official list at Ferrostahl. (T10)
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) - File-based data exchange with SEQ-Master that Böhm calls a "nightmare" because it has no error handling or retry logic and fails if files arrive in the wrong order. (T6)
* [SAP Batch Job Chain](../processes/batch-job-chain.md) - The SAP batch logic must be fully understood before any modification is made, which implies a critical data flow or dependency. (T12)
* [HANA Migration](../processes/hana-migration.md) - Migration project that Böhm calls failed because of an incompetent consultant who produced non-functional CDS views and a misconfigured test environment, compounded by a lack of accountability at ITSC Süd. (T16)
* [IT Service Provider Transition](../processes/it-service-provider-transition.md) - Moving services from ITSC Süd to 3C. Böhm considers it realistic for standard systems but risky for SEQ-Master because of personnel dependencies. (T18)
* [Unofficial SEQ-Master Backup](../processes/seq-master-deputy-arrangement.md) - Informal, undocumented procedure in which Böhm was trained by Wolfgang Krause to cover the system without any official contract or recognition. (T4)
* [Virtualization of the SEQ-Master Server](../decisions/2026-07-15-seq-master-server-virtualization.md) - Despite years of warnings from Piotr Kowalski at Rechenwerk Stuttgart, no action has been taken to virtualize the critical SEQ-Master server or to provide failover. (T6)
* [Handling of Production Changes](../decisions/2026-07-15-production-change-handling.md) - Bernd Fischer is aware of Dieter Grossmann's direct production changes but actively covers for him, which Böhm reads as a deliberate choice to bypass formal change management. (T2)
* [SEQ-Master Stabilisation](../requirements/seq-master-stabilisation.md) - The missing error handling on the SEQ-Master file interface is a critical vulnerability that 3C must prioritize. (T12)
* [SEQ-Master Virtualization Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md) - Böhm states that the SEQ-Master server must be virtualized before the final cut-over to mitigate risk. (T20)
* [Knowledge Holder Availability in the Transition](../risks/knowledge-holder-availability.md) - The success of the transition depends critically on the cooperation of Dieter Grossmann and Wolfgang Krause. If either refuses to cooperate, the transition will fail or become significantly more expensive. (T18)
* [SEQ-Master Knowledge and Access Arrangements](../risks/seq-master-knowledge-and-access.md) - SEQ-Master is a major risk for the transition because of its technical fragility and the concentration of knowledge in one person, Wolfgang Krause. (T18)
* [HANA Migration Team Staffing](../risks/hana-team-staffing.md) - Three of the five members of Cemile Arslan's team have already quit out of frustration, and she may leave soon if she is not given a meaningful role, which would be a loss of high-value talent. (T14)
* [CDS Views](../systems/cds-views.md) - Modern development technology for SAP HANA. According to Böhm, those built by the HANA migration consultant were incomplete and non-functional. (T16)
* [Cut-Over](../glossary/cut-over.md) - Final point of the transition at which services are officially handed over from ITSC Süd to 3C. (T20)
