---
type: Process
title: Batch Job Chain
description: The chain of scheduled SAP batch jobs that forms the central processing backbone of the system landscape.
tags: [ferrostahl, sap, batch-jobs, operations]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

The batch job chain is the sequence of scheduled batch jobs in [SAP ERP (LogiCore)](../systems/sap-erp.md). It is the central processing backbone of the operational system landscape, and the SAP batch logic that controls it has to be understood in full before it is changed.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-dieter-grossmann]

# Description

- The jobs run as a chain, so the result of one job feeds the next.
- [Dieter Grossmann](../people/dieter-grossmann.md) describes the chain as the heart of the system and names it as the first component that 3C should examine when taking over operations.
- [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) advises that the SAP batch logic must be fully understood before any modification is made.

# Guidelines for Changes

- Do not modify the batch logic before the existing implementation is fully understood.
- Check all upstream and downstream dependencies before making a change.
- Monitor the chain continuously during onboarding and troubleshooting.

# Roles and Systems

- **System:** [SAP ERP (LogiCore)](../systems/sap-erp.md)
- **Transition:** 3C takes over SAP operations from the [incumbent IT service provider](../glossary/incumbent-it-service-provider.md), see [IT Service Provider Transition](it-service-provider-transition.md).

# Related

- [Batch Job Chain Dependency](../risks/batch-job-chain-criticality.md)
- [Change Process](change-process.md)

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
