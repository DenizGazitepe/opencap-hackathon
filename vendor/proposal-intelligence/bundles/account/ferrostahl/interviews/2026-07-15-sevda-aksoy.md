---
type: Interview Recap
title: 'Transition Interview: Sevda Aksoy'
description: Recap of the transition interview with Sevda Aksoy in July 2026.
tags: [ferrostahl, interview, transition, knowledge-transfer, seq-master]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_sevda_aksoy.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Transition Manager Sevda Aksoy, held on 2026-07-15. It captures her candid assessment of the knowledge and cultural risks facing the transition at Ferrostahl. She explains that critical undocumented knowledge resides with a few key individuals: Wolfgang Krause (the SEQ-Master expert), Aylin Demir (logistics key user) and Dieter Grossmann (a veteran who is blocking cooperation).

The SEQ-Master system, which runs on an old Windows Server with a custom binary protocol, is a single point of failure understood only by Wolfgang, who may withhold details to secure a future freelance contract. Sevda is systematically interviewing staff to map informal networks and identify trust-bearers, but faces resistance from Dieter, who is near retirement and unwilling to share his knowledge. She is exploring a temporary post-cutover contract for Wolfgang and considering escalating Dieter's case to IT leader Thomas Wagner.

The interview also highlights incomplete CDS views, the gap between documented processes and actual informal workflows, and the cultural challenge of managing key users' fears about the transition.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Sevda Aksoy](../people/sevda-aksoy.md) - Transition Manager hired specifically for this transition. She is systematically interviewing staff to map informal knowledge networks and identify trust-bearers, but lacks deep SAP expertise and struggles to gain cooperation from key experts. (T1)
* [Wolfgang Krause](../people/wolfgang-krause.md) - External expert who is the only person who truly understands the SEQ-Master system. He is friendly but vague about details, likely because he wants to secure a freelance contract with 3C and fears becoming redundant if he shares all his knowledge. (T2)
* [Dieter Grossmann](../people/dieter-grossmann.md) - A 22-year veteran near retirement who is blocking the transition and refusing to share his knowledge. He deflects with comments such as "it's in the SAP handbook", and Sevda considers him a major knowledge-loss risk. (T3)
* [Klaus Hartmann](../people/klaus-hartmann.md) - Head of Purchasing and one of Sevda's two main contacts. He thinks in terms of ROI and business cases, and Sevda needs to convince him to fund a temporary contract for Wolfgang Krause. (T6)
* [Bernd Fischer](../people/bernd-fischer.md) - From ITSC Süd, one of Sevda's two main contacts, who opened doors for her. He may know about former ITSC Süd colleagues but has not mentioned them. (T6)
* [Aylin Demir](../people/aylin-demir.md) - SAP key user for logistics. She knows every workaround and exception in order processing and is a treasure trove of process knowledge, though she is not technically versed and describes updates vaguely. (T6)
* [Thomas Wagner](../people/thomas-wagner.md) - IT leader who has known Dieter Grossmann for years. Sevda is considering involving him to exert hierarchical influence on Dieter to cooperate. (T8)
* [Melek Yılmaz](../people/melek-yilmaz.md) - Key user for finance, described as conscientious and almost pedantic. She is afraid of change and frequently questions why the transition is necessary when accounting already works. (T18)
* [SEQ-Master](../systems/seq-master.md) - A critical legacy system running on an old Windows Server 2008 with a Btrieve database. It communicates with SAP via a custom binary protocol and is understood only by Wolfgang Krause, making it a major single point of failure. (T2)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - The ERP system used at Ferrostahl. It interfaces with SEQ-Master via a custom binary protocol and has incomplete CDS views (40 were planned, about half work). (T4)
* [CDS Views](../systems/cds-views.md) - 40 CDS views were planned but never fully completed; roughly half function and half do not, and no one can reliably say which are which. This gap will cause pain during handover. (T4)
* [Btrieve Database](../systems/btrieve-database.md) - A database used by the SEQ-Master system, mentioned by Sevda as something she does not understand. (T12)
* [Informal Communication Network](../processes/informal-communication-network.md) - Daily work relies on thousands of small informal agreements via phone, hallway conversations and WhatsApp groups, none of which are documented in the official process documentation. (T2)
* [Knowledge Transfer Interviews](../processes/knowledge-transfer-interviews.md) - Sevda is conducting systematic weekly interviews with two to three people to understand who knows what and who knows whom, aiming to map the informal network and identify trust-bearers. (T6)
* [Transition Manager Engagement](../decisions/2026-07-15-hire-transition-manager.md) - Sevda was hired specifically for this transition, indicating a deliberate choice to bring in external transition management expertise. (T1)
* [Post-Cut-Over Consulting Contract](../decisions/2026-07-15-post-cut-over-consulting-contract.md) - Sevda is considering a six-month post-cutover consulting contract for Wolfgang to secure his knowledge transfer; budget approval from Klaus Hartmann is pending and requires a business case showing the cost of a SEQ-Master failure. (T16)
* [SAP Basis Knowledge Continuity](../risks/sap-basis-knowledge-continuity.md) - Dieter is actively blocking the transition, refusing to share his knowledge and deflecting requests; Sevda is considering escalating to IT leader Thomas Wagner to apply hierarchical pressure (T8). As a 22-year veteran near retirement, he may take his knowledge with him when he leaves, creating a critical knowledge gap (T8).
* [SEQ-Master Knowledge Continuity](../requirements/seq-master-knowledge-continuity.md) - The transition requires that SEQ-Master knowledge be transferred before Wolfgang Krause's contract ends; otherwise no one will understand the system on day one after cutover. (T3)
* [Complete and Accurate Documentation](../requirements/complete-and-accurate-documentation.md) - 3C bid based on the existing documentation, but the reality differs significantly (for example incomplete CDS views and undocumented informal workflows), creating a gap that must be closed. (T4)
* [Cooperation from Key Experts](../requirements/cooperation-from-key-experts.md) - Sevda needs Wolfgang Krause and Dieter Grossmann to share their knowledge fully; without their cooperation she considers the transition impossible. (T22)
* [SEQ-Master Knowledge and Access Arrangements](../risks/seq-master-knowledge-and-access.md) - Wolfgang may be deliberately vague about SEQ-Master details to maintain his value as a future freelancer, risking incomplete knowledge transfer to 3C (T14). If SEQ-Master has a problem after cutover and Wolfgang is gone, no one will understand the system, potentially stopping production (T3).
* [HANA Migration Technical Status](../risks/hana-migration-status-and-cds-views.md) - Half of the 40 planned CDS views do not work and no one can identify which ones, posing a significant handover risk. (T4)
* [Cultural Factors in the Transition](../risks/cultural-factors.md) - Key users such as Melek Yılmaz fear the transition and Dieter Grossmann actively resists, making the cultural component unpredictable and challenging. (T20)
* [IT Service Provider Transition](../processes/it-service-provider-transition.md) - The project of handing over IT operations from the current setup (ITSC Süd) to 3C, managed by Sevda Aksoy. (T1)
* [Cut-Over](../glossary/cut-over.md) - The go-live date when responsibility transfers to 3C; Sevda refers to it as the day after which Wolfgang's absence would be critical. (T3)
* [Key User](../glossary/key-user.md) - Business-side super users (Aylin Demir for logistics, Melek Yılmaz for finance) who possess deep process knowledge but limited technical understanding. (T18)
* [ITSC Süd](../glossary/incumbent-it-service-provider.md) - The organization Bernd Fischer belongs to, which has historical ties to the current IT operations; former colleagues might have useful insider knowledge. (T6)
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) - Communication between SAP and SEQ-Master runs over a custom binary protocol on an old Windows Server 2008, with a Btrieve database. This integration is critical and understood only by Wolfgang Krause. (T12)
