---
type: Interview Recap
title: 'Transition Interview: Aylin Demir'
description: Recap of the transition interview with Aylin Demir in July 2026.
tags: [ferrostahl, interview, transition, logistics, seq-master]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_aylin_demir.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is a recap of the transition interview with Aylin Demir, held on 2026-07-15. Demir is a long-time SAP key user for logistics. She describes her deep familiarity with LogiCore, the daily pain caused by the unreliable SEQ-Master interface, and the informal workarounds that she and band worker Mehmet Öztürk use to keep production moving. She points out that there is no official support for SEQ-Master and that she relies on Wolfgang Krause's ad-hoc help. She hopes that 3C will fix the sequencer interface but fears changes made without her input. She also advocates for her friend Lena Hofmann, whose IT talent she believes is underused, and urges 3C to listen to the people who operate the system every day.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Aylin Demir](../people/aylin-demir.md) - SAP key user for logistics with over ten years of experience in LogiCore. She knows the logistics processes thoroughly, relies on informal workarounds and wants to be involved in any process changes. (T2)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - The SAP system used by Aylin Demir for order processing, picking and shipping. She has worked with it for over a decade and knows it well from a functional perspective. (T2)
* [SEQ-Master](../systems/seq-master.md) - Sequencing system that receives data files every 15 seconds. Incorrect sequence order is the biggest daily pain point, and there is no official support for it. (T4)
* [Mehmet Öztürk](../people/mehmet-oeztuerk.md) - Band worker who complains when parts arrive in the wrong order. Aylin calls him to re-sort parts manually when the sequence is wrong. (T4)
* [Wolfgang Krause](../people/wolfgang-krause.md) - The SEQ-Master expert. Aylin calls him when problems occur; he helps via remote maintenance but is not always available, and there is no formal support arrangement. (T6)
* [Lena Hofmann](../people/lena-hofmann.md) - Aylin's friend, who works in IT sorting tickets. Aylin believes she has much more potential and has asked Thomas Wagner to give her more responsibility. (T12)
* [Thomas Wagner](../people/thomas-wagner.md) - Aylin has approached him several times to give Lena Hofmann more responsibility, but he never has time. (T12)
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) - Data connection between SAP/LogiCore and SEQ-Master. Data is sent as a file every 15 seconds; incorrect sequence order causes production issues and is the top problem to fix. (T4)
* [Manual Re-Sorting of Parts](../processes/manual-re-sorting-of-parts.md) - When the sequence is wrong, Aylin calls Mehmet to re-sort parts manually. This is an unofficial workaround learned through experience. (T8)
* [Manual Field Adjustment for Call-Offs](../processes/manual-field-adjustment-for-call-offs.md) - When a customer delivery call-off does not fit the system, Aylin knows which fields to change manually so that it can be processed. This is an undocumented workaround. (T8)
* [SEQ-Master Knowledge and Access Arrangements](../risks/seq-master-knowledge-and-access.md) - There is no official support for SEQ-Master. Aylin relies on Wolfgang Krause's informal availability and is stuck when he is off duty. (T6)
* [User Involvement in Process Changes](../risks/process-change-user-involvement.md) - Aylin fears that 3C might change her processes without consulting her, potentially disrupting workflows she knows well. (T10)
* [Key User Involvement](../requirements/key-user-involvement.md) - Aylin insists that 3C must involve key users and daily system operators in decisions and not decide over their heads. (T10)
* [SEQ-Master Stabilisation](../requirements/seq-master-stabilisation.md) - Fixing the SEQ-Master interface is the number one priority; a stable interface would reduce Aylin's stress by 80 percent. (T14)
