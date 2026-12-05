---
type: Risk
title: Infrastructure Lifecycle, Capacity and Backup
description: Risk record on infrastructure lifecycle, capacity and backup.
tags: [ferrostahl, risk, infrastructure, backup, network]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The infrastructure interviews with [Piotr Kowalski](../people/piotr-kowalski.md) and [Markus Schneider](../people/markus-schneider.md) raised the following points:[^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-markus-schneider]

- **MPLS bandwidth:** the [MPLS network](../systems/mpls-network.md) provides 100 Mbit/s to each of the three plants. This is insufficient when batch jobs and data replication run concurrently.
- **Oracle servers:** the two primary/standby [Oracle database servers](../systems/oracle-database.md) are described as aging.
- **Backup operation:** the daily LTO-8 tape backup is described as reliable, but only a few team members know how to operate it, which creates a bus-factor risk.
- **Backup coverage:** it is uncertain whether the tape backup covers the SEQ-Master database. The backup of the SEQ-Master server is untested.

# Impact

- Network congestion between the plants affects operational throughput.
- Aging servers may require maintenance, migration or replacement.
- Unclear backup coverage and operating knowledge limited to a few people put the completeness of database backups into question.

# Context

The age of the six [SAP blade servers](../systems/sap-blade-servers.md) (all over eight years) is mitigated by failover. The risk of the physical SEQ-Master server itself is covered in [SEQ-Master Server Availability](seq-master-server-availability.md).

# Related

- [Backup Infrastructure](../systems/backup-infrastructure.md)
- [SEQ-Master Server](../systems/seq-master-server.md)
- [SEQ-Master Database Backup](../processes/seq-master-database-backup.md)
- [IT Landscape Lifecycle](it-landscape-lifecycle.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
