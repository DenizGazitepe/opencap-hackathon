---
type: Risk
title: Batch Job Chain Dependency
description: Risk record on the dependency of production on the SAP batch job chain.
tags: [ferrostahl, sap, batch-jobs, operations]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The batch job chain in the SAP system is described as the heart of the system. [Dieter Grossmann](../people/dieter-grossmann.md) states that it is the first component a new service provider should look at. [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) adds that the SAP batch logic is a critical component that must be fully understood before any change is made.[^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-karl-heinz-boehm]

# Impact

- If the chain breaks, production stops.
- Changes made without full knowledge of the batch logic can have far-reaching consequences across the system because of upstream and downstream dependencies.

# Context

- 3C takes over SAP operations from ITSC Süd during the transition, so the chain is one of the first things 3C has to understand.
- Continuous monitoring of the chain is considered essential to prevent production outages.

# Mitigation Ideas

- Let 3C inspect the batch job chain first during onboarding.
- Analyse all dependencies before changing the batch logic.

# Related

- [Batch Job Chain](../processes/batch-job-chain.md)
- [SAP ERP (LogiCore)](../systems/sap-erp.md)
- [IT Service Provider Transition](../processes/it-service-provider-transition.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
