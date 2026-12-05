---
type: System
title: Oracle Database
description: The Oracle database underlying the SAP system, including its size, primary and standby servers and undo configuration.
tags: [ferrostahl, oracle, database, sap, infrastructure]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-juergen-beck
    resource: /interviews/2026-07-15-juergen-beck.md
    title: 'Transition Interview: Jürgen Beck'
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

Oracle is the database underneath the [SAP ERP system](sap-erp.md). It remains in productive operation: the nightly batch runs on it, and production runs on it during the day. The planned migration to [SAP HANA](sap-hana.md) has not been completed.[^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-juergen-beck][^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-piotr-kowalski]

# Technical Facts

- **Size:** 3.8 TB
- **Servers:** two Oracle database servers in a primary/standby arrangement; the primary handles the active workload and the standby provides failover capability
- **Standby replication:** to Chemnitz; see [Oracle Production to Chemnitz Standby](../integrations/oracle-production-to-chemnitz-standby.md)
- **Undo tablespace:** manually increased to 120 GB (default 30 GB) to prevent [ORA-01555](../glossary/ora-01555.md) errors caused by long-running batch reports that run in parallel with the nightly jobs

# Related

- [SAN Storage](san-storage.md)
- [SAP Blade Servers](sap-blade-servers.md)

[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-juergen-beck]: Transition Interview: Jürgen Beck
[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
