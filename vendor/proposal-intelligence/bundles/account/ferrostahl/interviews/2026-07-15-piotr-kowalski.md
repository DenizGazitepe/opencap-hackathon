---
type: Interview Recap
title: 'Transition Interview: Piotr Kowalski'
description: Recap of the transition interview with Piotr Kowalski in July 2026.
tags: [ferrostahl, interview, transition, hardware, seq-master]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_piotr_kowalski.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with hardware maintenance technician Piotr Kowalski, held on 2026-07-15. It covers the aging hardware landscape at Ferrostahl, which is managed by Rechenwerk Stuttgart. The SAP system runs on six blade servers that are over eight years old, while the Oracle database uses two similarly aged primary/standby servers. A critical single point of failure is the SEQ-Master server, an unsupported Windows Server 2008 R2 machine that is not virtualized and relies on a 2015 USB-serial adapter. Kowalski previously requested a replacement, which was denied due to budget constraints. He notes that Wolfgang Krause claims the PLC connection cannot be virtualized, although this has never been tested. Backups are performed daily via LTO-8 tape and storage snapshots, but the SEQ-Master database is backed up solely by Wolfgang Krause without Kowalski's oversight. The billing arrangement between Rechenwerk Stuttgart and Ferrostahl includes some old barter agreements from the 2000s that may not be properly documented. Kowalski's primary recommendation for the transition to 3C is to replace the SEQ-Master server immediately, before it fails.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Piotr Kowalski](../people/piotr-kowalski.md) - Hardware maintenance technician at Rechenwerk Stuttgart responsible for Ferrostahl's hardware. He highlights the critical state of the SEQ-Master server and previously submitted a replacement request that was denied. (T2)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Manages the PLC connection and personally backs up the SEQ-Master database. He claims the PLC connection cannot be virtualized, though this has not been tested. (T4)
* [Klaus Hartmann](../people/klaus-hartmann.md) - Suggested contact for questions about the old barter billing agreements between Rechenwerk Stuttgart and Ferrostahl. (T10)
* [SAP Blade Servers](../systems/sap-blade-servers.md) - Six blade servers running SAP, all over eight years old. They have redundancy, so that if one fails, another takes over. (T2)
* [Oracle Database](../systems/oracle-database.md) - Two servers (primary and standby) running the Oracle database, also described as aging. (T2)
* [SEQ-Master Server](../systems/seq-master-server.md) - A Windows Server 2008 R2 machine that is not virtualized, has no support or spare parts, and runs on a 2015 USB-serial adapter. It is a single point of failure with no failover, and it controls production. (T2)
* [Backup Infrastructure](../systems/backup-infrastructure.md) - Daily LTO-8 tape backup, described as reliable but with few people who know how to operate it, plus storage snapshots used alongside the tape backup. (T6)
* [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md) - The PLC connection of the SEQ-Master server. Wolfgang Krause claims it cannot be virtualized, though this has never been tested. (T4)
* [PLC System](../systems/plc-system.md) - The programmable logic controller (PLC) in the production environment to which the SEQ-Master server is connected. (T4)
* [SEQ-Master Database Backup](../processes/seq-master-database-backup.md) - The SEQ-Master database is backed up personally by Wolfgang Krause. Piotr Kowalski has no visibility into whether this backup runs correctly. (T6)
* [Historical Billing Arrangements](../risks/historical-billing-arrangements.md) - Old informal billing arrangements from the 2000s between Rechenwerk Stuttgart and Ferrostahl, described as "one hand washes the other". Their documentation status is unclear. (T10)
* [Virtualization of the SEQ-Master Server](../decisions/2026-07-15-seq-master-server-virtualization.md) - A replacement request for the SEQ-Master server was submitted by Piotr Kowalski two years ago but was denied due to budget constraints. (T4)
* [SEQ-Master Server Availability](../risks/seq-master-server-availability.md) - The SEQ-Master server is a single point of failure with no failover. Its failure would stop production, and Kowalski hopes it survives until the transition. (T8)
* [Historical Billing Arrangements](../risks/historical-billing-arrangements.md) - Old barter billing agreements may not be properly documented, which poses a risk for the transition. (T10)
