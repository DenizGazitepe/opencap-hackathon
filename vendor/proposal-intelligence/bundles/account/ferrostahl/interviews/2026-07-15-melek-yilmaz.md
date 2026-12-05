---
type: Interview Recap
title: 'Transition Interview: Melek Yılmaz'
description: Recap of the transition interview with Melek Yılmaz in July 2026.
tags: [ferrostahl, interview, transition, finance, gobd]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_melek_ylmaz.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Melek Yılmaz, held on 2026-07-15. Yılmaz is the SAP key user for finance. The interview covers her responsibilities and her concerns about the financial processes during a service provider transition.

She describes her core processes: accounts payable, invoice verification (MIRO), monthly payment runs (scheduled for the 25th), intercompany settlement across three plants, consignment settlement and a special OEM credit memo procedure. While the standard processes run reliably, she worries that incorrect SEQ-Master feedback affects quantity settlement and inventory accuracy, which she identifies as a GoBD compliance problem. She admits that she has not investigated in depth whether the SEQ-Master integration is GoBD-compliant and would defer to Jürgen Beck, the data protection officer.

She demands stability, no surprises and advance notice of any changes from 3C, because of compliance requirements. She keeps personal, unofficial documentation and uses a workaround for stuck intercompany payment items that she developed with Dieter Grossmann using an undocumented transaction. Her overriding concern is that the financial processes remain audit-proof after the transition.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Melek Yılmaz](../people/melek-yilmaz.md) - SAP key user for finance, responsible for accounts payable, invoice verification, payment runs, intercompany settlement, consignment settlement and the OEM credit memo procedure. She maintains personal process documentation and is strongly concerned about keeping the financial processes audit-proof during the transition. (T2)
* [Jürgen Beck](../people/juergen-beck.md) - Data protection officer whom Yılmaz would consult about the GoBD compliance of the SEQ-Master integration. (T8)
* [Dieter Grossmann](../people/dieter-grossmann.md) - Colleague who previously helped Yılmaz develop a workaround, using an undocumented transaction, to release stuck intercompany payment items manually. (T14)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - ERP system used for the financial processes, including MIRO (invoice verification) and payment runs. Yılmaz refers to SAP-specific transactions and terminology. (T2)
* [SEQ-Master](../systems/seq-master.md) - System whose feedback affects quantity settlement and inventory accuracy. Yılmaz is concerned that incorrect feedback from SEQ-Master leads to incorrect postings and potential GoBD compliance issues. (T4)
* [Payment Run](../processes/payment-run.md) - Monthly financial process triggered on the 25th (or the next business day if the 25th falls on a weekend). Yılmaz insists that it must remain stable and unchanged during the transition. (T2)
* [Invoice Verification](../processes/invoice-verification.md) - Standard SAP process (MIRO) that runs reliably. Yılmaz wants no new fields or changes introduced without advance notice. (T2)
* [Intercompany Settlement](../processes/intercompany-settlement.md) - Complex process of settlement across three plants. It can cause payment run items to get stuck, which requires a manual workaround. (T2)
* [OEM Credit Memo Procedure](../processes/oem-credit-memo-procedure.md) - Specialized financial process that Yılmaz describes as very specific. (T2)
* [Consignment Settlement](../processes/consignment-settlement.md) - One of the financial processes managed by Yılmaz. (T2)
* [Manual Release of Stuck Payment Items](../processes/manual-release-of-stuck-payment-items.md) - Undocumented workaround developed with Dieter Grossmann to release intercompany payment items that block the payment run manually, using a transaction that is not part of the standard process. (T14)
* [Stable, Audit-Proof Financial Processes](../requirements/stable-audit-proof-financial-processes.md) - Yılmaz demands that 3C makes no changes to payment runs or invoice verification without informing her with sufficient lead time, because of compliance requirements (T10); that the financial processes remain stable during the transition, with no surprises or unannounced changes (T10); and, as her greatest concern, that they remain audit-proof after the transition (T16).
* [GoBD and SEQ-Master Feedback](../risks/gobd-seq-master-feedback.md) - Incorrect SEQ-Master feedback can lead to incorrect inventory and invoice postings, which violates the GoBD principles of complete, correct and unalterable recording of business transactions and is a problem in audits. (T4)
* [Intercompany Payment Handling](../risks/intercompany-payment-handling.md) - The manual workaround for stuck intercompany payment items relies on an undocumented transaction known only to Yılmaz and Dieter Grossmann, which is a risk if the knowledge is not transferred. (T14)
* [GoBD](../glossary/gobd.md) - German principles for the proper keeping and retention of books, records and documents in electronic form; they require complete, correct and unalterable recording of all business-relevant transactions. (T6)
* [MIRO](../glossary/miro.md) - SAP transaction code for invoice verification, which Yılmaz names as a core part of her responsibilities. (T2)
* [SEQ-Master to Financial Processes Interface](../integrations/seq-master-to-financial-processes.md) - Connection between SEQ-Master and the financial processes, where SEQ-Master feedback affects quantity settlement and inventory accuracy. Yılmaz is unsure whether this integration meets GoBD compliance standards. (T4)
