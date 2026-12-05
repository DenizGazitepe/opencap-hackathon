---
type: Requirement
title: Stable and Audit-Proof Financial Processes
description: Requirement that financial processes such as payment runs and invoice verification stay stable and audit-proof during and after the transition, with advance notice of any change.
tags: [ferrostahl, finance, audit, gobd, transition]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

The financial processes must remain stable and audit-proof (compliant with [GoBD](../glossary/gobd.md) principles) during and after the transition to 3C. There must be no surprises and no unannounced changes.[^interview-2026-07-15-melek-yilmaz]

# Advance Notice

Any change to the [payment run](../processes/payment-run.md) or to [invoice verification](../processes/invoice-verification.md) has to be communicated to [Melek Yılmaz](../people/melek-yilmaz.md) with sufficient advance notice before it is implemented. This applies to:

- **Payment runs:** any change to scheduling, execution or reconciliation of outgoing payments.
- **Invoice verification:** any change to how invoices are validated, approved or processed.

3C may not make unilateral changes to these processes. The exact lead time is not specified, but it has to satisfy the compliance requirements.

# Rationale

- Compliance obligations demand strict oversight of financial workflows. Unannounced changes could disrupt audit trails, regulatory reporting or internal controls.
- The requirement ensures business continuity and reliable financial operations while other system changes are implemented.

# Raised By

[Melek Yılmaz](../people/melek-yilmaz.md), SAP key user for finance, in the interview on 2026-07-15. She names audit-proof financial processes after the provider transition as her main concern.

# Related

- [IT Service Provider Transition](../processes/it-service-provider-transition.md)
- [Transition Success Criteria](transition-success-criteria.md)

[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
