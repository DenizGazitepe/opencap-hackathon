---
type: Decision
title: Oracle Undo Tablespace Sizing
description: Decision record on the sizing of the Oracle undo tablespace.
tags: [ferrostahl, oracle, database, ora-01555, configuration]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
aliases: [decisions/oracle_undo_tablespace_configuration.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

The undo tablespace of the [Oracle database](../systems/oracle-database.md) was configured at 120 GB instead of the standard 30 GB.[^interview-2026-07-15-dieter-grossmann]

# Context

- Recurring [ORA-01555](../glossary/ora-01555.md) errors ("snapshot too old") occurred.
- Long-running batch reports that ran in parallel with the nightly jobs caused read-consistency failures (see [Batch Job Chain](../processes/batch-job-chain.md)).
- [Dieter Grossmann](../people/dieter-grossmann.md) explained this rationale in his interview on 2026-07-15. The date of the configuration change is not stated.

# Consequences

- The increased undo retention space prevents the snapshot-too-old errors.
- The undo tablespace deviates from the standard size of 30 GB.

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
