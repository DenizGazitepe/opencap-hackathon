---
type: Decision
title: Virtualization of the SEQ-Master Server
description: Decision record on the virtualization of the SEQ-Master server.
tags: [ferrostahl, seq-master, virtualization, infrastructure, hardware]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
aliases: [decisions/decision_to_not_virtualize_seq_master_server.md, decisions/seq_master_server_replacement_decision.md, decisions/seq_master_virtualization.md, decisions/2026-07-15-keep-seq-master-server-physical.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

The [SEQ-Master server](../systems/seq-master-server.md) was kept as a physical (bare-metal) machine. It was not virtualized, and no failover was provided. The decision took effect before 2026-07-15; the exact date is unknown. One interview describes it as a decision made implicitly through inaction rather than as a formal resolution.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-markus-schneider]

# Context

- **Reason cited:** [Wolfgang Krause](../people/wolfgang-krause.md) claimed that the connection to the PLC would suffer performance problems if the server were virtualized (see [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md)). This claim was never tested or validated (statement by [Markus Schneider](../people/markus-schneider.md)).
- **Warnings:** over a period of years, [Piotr Kowalski](../people/piotr-kowalski.md) of [Rechenwerk Stuttgart](../glossary/data-center-operator.md) warned about the risks of this setup and recommended virtualizing the server or providing failover (statement by [Karl-Heinz Böhm](../people/karl-heinz-boehm.md)).
- **Replacement request:** Piotr Kowalski submitted a formal request to replace the server about two years before July 2026. The request was denied because of budget constraints. The interviews do not say who denied it.
- The rationale behind keeping the server as it is is not documented beyond these points.

# Consequences

- The SEQ-Master server remains a single point of failure.
- The recommendations of the external hardware partner were not acted upon for years.
- Karl-Heinz Böhm now states that the server should be virtualized before the final cut-over (see [Virtualization of the SEQ-Master Server Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md)).
- Related risk: [SEQ-Master Server Availability](../risks/seq-master-server-availability.md).

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
