---
type: Risk
title: SEQ-Master Source Code Management
description: Risk record on storage and versioning of the SEQ-Master source code.
tags: [ferrostahl, risk, seq-master, version-control, documentation]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
aliases: [risks/undocumented_and_unversioned_code.md, risks/undocumented-seq-master-code.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The source code of [SEQ-Master](../systems/seq-master.md) exists only on the production server, with no version control system. Knowing which files are current and authoritative is held exclusively by [Wolfgang Krause](../people/wolfgang-krause.md).[^interview-2026-07-16-wolfgang-krause]

# Impact

- **Key-person dependency:** if Wolfgang Krause were no longer available, all knowledge about the current state of the codebase would be lost.
- **No rollback:** without version history, reverting to a previous working state after a failed change is impossible.
- **No audit trail:** changes cannot be tracked, attributed or reviewed over time.
- **Production-only code:** the production server is the sole repository, which increases the risk of accidental loss or corruption.

# Context

The statement comes from Wolfgang Krause's interview on 2026-07-16. It complements the broader dependency on him for SEQ-Master knowledge and access and the decision not to provide a SEQ-Master test environment.

# Mitigation Ideas

- Introduce a version control system such as Git.
- Document which files constitute the current production deployment.
- Transfer the knowledge from Wolfgang Krause to a shared, versioned repository.

# Related

- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master Server](../systems/seq-master-server.md)
- [SEQ-Master Knowledge and Access Arrangements](seq-master-knowledge-and-access.md)
- [SEQ-Master Knowledge Continuity](../requirements/seq-master-knowledge-continuity.md)
- [Complete and Accurate Documentation](../requirements/complete-and-accurate-documentation.md)
- [Test Environment for SEQ-Master](../decisions/2026-07-15-seq-master-test-environment.md)
- [Wolfgang Krause](../people/wolfgang-krause.md)

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
