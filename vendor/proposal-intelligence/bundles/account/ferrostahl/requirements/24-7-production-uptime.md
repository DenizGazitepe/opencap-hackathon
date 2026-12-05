---
type: Requirement
title: 24/7 Production Uptime
description: Requirement that SEQ-Master stays operational around the clock because the production line runs continuously, so modernization must happen without shutdowns.
tags: [ferrostahl, availability, seq-master, modernization]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

The production line at Ferrostahl runs continuously. [SEQ-Master](../systems/seq-master.md) therefore has to remain operational at all times and cannot be shut down for a rebuild. Any modernization of the system has to be carried out while it is live.[^interview-2026-07-16-wolfgang-krause]

# Raised By

[Wolfgang Krause](../people/wolfgang-krause.md), in the interview on 2026-07-16.

# Implications

- Shutdowns of SEQ-Master for maintenance or upgrades are not possible.
- Modernization approaches must support in-place, live updates (see [SEQ-Master Modernization](seq-master-modernization.md)).

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
