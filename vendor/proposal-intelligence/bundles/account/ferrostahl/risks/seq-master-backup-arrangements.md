---
type: Risk
title: SEQ-Master Backup Arrangements
description: Risk record on the arrangements for the SEQ-Master database backup.
tags: [ferrostahl, seq-master, backup, oversight]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
aliases: [risks/seq-master-backup-oversight.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The SEQ-Master database is backed up personally by [Wolfgang Krause](../people/wolfgang-krause.md). [Piotr Kowalski](../people/piotr-kowalski.md) has no visibility into whether this backup runs correctly.[^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-karl-heinz-boehm]

In addition, [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) was trained by Wolfgang Krause to cover the system. This is an informal, undocumented arrangement that exists without any official contract and without official organizational recognition.

# Impact

* Nobody other than the person performing the backup can confirm that it is executed correctly.
* The cover arrangement has no contractual or organizational basis, so it cannot be relied on formally.

# Context

* The informal cover arrangement is described neutrally in [SEQ-Master Deputy Arrangement](../processes/seq-master-deputy-arrangement.md); the regular backup in [SEQ-Master Database Backup](../processes/seq-master-database-backup.md).
* Wider dependencies on Wolfgang Krause are covered in [SEQ-Master Knowledge and Access Arrangements](seq-master-knowledge-and-access.md).

# Related

* [SEQ-Master](../systems/seq-master.md)
* [Backup Infrastructure](../systems/backup-infrastructure.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
