---
type: System
title: Backup Infrastructure
description: The daily LTO-8 tape backup and storage snapshots used for data protection.
tags: [ferrostahl, backup, lto-8, storage-snapshots, infrastructure]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

Data protection relies on two mechanisms that are used together: a daily LTO-8 tape backup and storage snapshots.[^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-markus-schneider]

# Components

- **LTO-8 tape backup:** daily tape backup, described as a reliable backup mechanism.
- **Storage snapshots:** used in conjunction with the LTO-8 tape backup.

# Coverage

The SEQ-Master database backup is a separate procedure; see [SEQ-Master Database Backup](../processes/seq-master-database-backup.md) and [SEQ-Master](seq-master.md).

# Related

- [SAN Storage](san-storage.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
