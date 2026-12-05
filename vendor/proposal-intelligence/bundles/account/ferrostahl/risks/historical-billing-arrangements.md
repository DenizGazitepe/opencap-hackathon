---
type: Risk
title: Historical Billing Arrangements
description: Risk record on historical billing arrangements with an infrastructure supplier.
tags: [ferrostahl, risk, barter-billing, documentation, transition]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
aliases: [risks/undocumented_barter_agreements_risk.md, risks/undocumented-barter-agreements.md, processes/barter-billing-agreements.md, processes/barter_billing_agreements.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

Since the 2000s, Ferrostahl and Rechenwerk Stuttgart, the [data center and hardware operator](../glossary/data-center-operator.md), have had informal barter billing agreements. Services and charges were offset against each other instead of being invoiced in the usual way. The arrangements were described in the interviews as "one hand washes the other", i.e. reciprocal favors between the two parties, and they are handled outside the standard billing processes; no systems are associated with them.[^interview-2026-07-15-piotr-kowalski]

[Piotr Kowalski](../people/piotr-kowalski.md) identified the arrangements as a risk for the transition: it is unclear whether and how they are documented, and their terms, obligations and settlement conditions may not be captured in a reliable, accessible form. Undocumented offsetting outside the regular invoicing process is also a potential compliance topic (proper bookkeeping under [GoBD](../glossary/gobd.md)).

# Impact

- Uncertainty, disputes or compliance issues during the transition.
- Difficulty in migrating or honoring the agreements correctly in the new setup operated by 3C.

# Mitigation Ideas

- Audit historical agreements to identify barter-based billing arrangements.
- Reconstruct or formalize documentation where gaps exist.
- Validate terms with the involved parties before the migration.

# Related

- [IT Service Provider Transition](../processes/it-service-provider-transition.md)
- [Complete and Accurate Documentation](../requirements/complete-and-accurate-documentation.md)
- [Data Center and Hardware Operator](../glossary/data-center-operator.md)
- [Piotr Kowalski](../people/piotr-kowalski.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
