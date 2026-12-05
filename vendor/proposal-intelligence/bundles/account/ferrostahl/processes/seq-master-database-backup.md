---
type: Process
title: SEQ-Master Database Backup
description: Regular backup of the SEQ-Master database, carried out by the SEQ-Master developer Wolfgang Krause.
tags: [ferrostahl, seq-master, backup, database]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

The SEQ-Master database holds the data of the sequencing application. It is backed up regularly so that it can be restored if needed.[^interview-2026-07-15-piotr-kowalski]

# Description

* The backup of the SEQ-Master database is carried out by [Wolfgang Krause](../people/wolfgang-krause.md).
* Target state: backup execution is monitored and restorability is verified regularly.

# Roles and Systems

* **Performed by:** [Wolfgang Krause](../people/wolfgang-krause.md).
* **System:** [SEQ-Master](../systems/seq-master.md) and its [server](../systems/seq-master-server.md).

# Related

* [SEQ-Master Deputy Arrangement](seq-master-deputy-arrangement.md)
* [Backup Infrastructure](../systems/backup-infrastructure.md)
* [SEQ-Master Backup Arrangements](../risks/seq-master-backup-arrangements.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
