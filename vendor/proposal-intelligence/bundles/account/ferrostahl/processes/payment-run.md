---
type: Process
title: Payment Run
description: Monthly finance process that executes outgoing payments, triggered on the 25th of the month.
tags: [ferrostahl, finance, payment-run, accounts-payable]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-michael-krueger
    resource: /interviews/2026-07-15-michael-krueger.md
    title: 'Transition Interview: Michael Krüger'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

The payment run is the recurring finance process that executes outgoing payments to suppliers. It is carried out in SAP.[^interview-2026-07-15-michael-krueger][^interview-2026-07-15-melek-yilmaz]

# Description

* **Trigger:** the 25th of each month.
* **Weekend rule:** if the 25th falls on a weekend, the run takes place on the next business day.
* [Michael Krüger](../people/michael-krueger.md) describes the process as fundamentally the same as the traditional accounting practice, now executed digitally.
* The process is to remain stable and unchanged during the transition period; see [Stable and Audit-Proof Financial Processes](../requirements/stable-audit-proof-financial-processes.md).

# Roles and Systems

* **Finance contact:** [Melek Yılmaz](../people/melek-yilmaz.md).
* **System:** [SAP ERP (LogiCore)](../systems/sap-erp.md).
* If the run stalls because of unreleased postings, the manual procedures below are used.

# Related

* [Manual Payment Run Release](manual-payment-run-release.md)
* [Manual Release of Stuck Payment Items](manual-release-of-stuck-payment-items.md)
* [Stable and Audit-Proof Financial Processes](../requirements/stable-audit-proof-financial-processes.md)
* [Invoice Verification](invoice-verification.md)

[^interview-2026-07-15-michael-krueger]: Transition Interview: Michael Krüger
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
