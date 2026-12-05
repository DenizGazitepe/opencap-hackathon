---
type: Decision
title: Development of SEQ-Master
description: Decision record on building the custom sequencing system SEQ-Master.
tags: [ferrostahl, seq-master, delphi, btrieve, architecture]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
aliases: [decisions/decision_to_build_seq_master.md, decisions/technology_choice_delphi_and_btrieve.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

In the early 2000s, Ferrostahl decided to build the custom system [SEQ-Master](../systems/seq-master.md). [Delphi](../systems/delphi.md) was chosen as the development language and the [Btrieve database](../systems/btrieve-database.md) as the database.[^interview-2026-07-16-wolfgang-krause]

# Context

- The standard SAP system in use at the time could not handle the real-time sequencing required on the production line.
- Delphi and Btrieve were considered state-of-the-art and performant at the time of development.
- The information comes from [Wolfgang Krause](../people/wolfgang-krause.md) in the interview on 2026-07-16.

# Consequences

- SEQ-Master was developed as a custom solution that closes the real-time sequencing gap of standard SAP.
- The technology stack from that time (Delphi, Btrieve, flat-file interface) is still in use; its modernization is described in [SEQ-Master Modernization](../requirements/seq-master-modernization.md).

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
