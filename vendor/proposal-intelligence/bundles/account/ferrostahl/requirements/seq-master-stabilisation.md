---
type: Requirement
title: SEQ-Master Stabilisation
description: Requirement to prioritize error handling and stabilisation of the SEQ-Master file interface as the top priority for the transition.
tags: [ferrostahl, seq-master, interface, error-handling, transition]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

The SEQ-Master file interface has to be stabilised, and error handling has to be added to it. This is the number one priority of the project for the stakeholders concerned, and 3C is expected to prioritize it.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-aylin-demir]

# Details

- **Target:** 3C
- **Scope:** error handling for the [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md), which currently transfers flat files without acknowledgment.
- **Priority:** highest

# Raised By

- [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) asks 3C to prioritize error handling for the file interface.
- [Aylin Demir](../people/aylin-demir.md) names the stabilisation of the interface as the top priority.

# Related

- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master Modernization](seq-master-modernization.md)

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
