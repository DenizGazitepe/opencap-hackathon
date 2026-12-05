---
type: Decision
title: Test Environment for SEQ-Master
description: Decision record on a test environment for SEQ-Master.
tags: [ferrostahl, seq-master, test-environment, change-management]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
aliases: [decisions/no_test_environment.md, decisions/2026-07-15-no-seq-master-test-environment.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

A decision, or the lack of one, led to [SEQ-Master](../systems/seq-master.md) having no dedicated test or staging environment. All changes are applied directly to the production system.[^interview-2026-07-16-wolfgang-krause]

# Context

- SEQ-Master runs without a separate testing environment.
- Modifications, updates and new features go straight into production, without pre-release validation in an isolated setup.
- The information comes from [Wolfgang Krause](../people/wolfgang-krause.md) in the interview on 2026-07-16. The date and the decision maker are not stated.

# Consequences

- Untested changes increase the likelihood of production incidents.
- There is no safe verification or rollback mechanism before a change goes live.
- This is related to the missing integration of SEQ-Master into the change process (see [SEQ-Master Change Integration](../requirements/seq-master-change-integration.md)).

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
