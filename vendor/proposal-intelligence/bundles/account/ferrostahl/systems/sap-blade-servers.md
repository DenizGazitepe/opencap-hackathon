---
type: System
title: SAP Blade Servers
description: The six blade servers on which the SAP workloads run, configured with automatic failover.
tags: [ferrostahl, sap, blade-servers, hardware, infrastructure]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

Six blade servers are dedicated to running the SAP workloads of the [SAP ERP system](sap-erp.md).[^interview-2026-07-15-piotr-kowalski]

# Technical Facts

- **Number of servers:** six
- **Redundancy:** failover is configured; if one blade fails, another takes over its workload

# Related

- [Oracle Database](oracle-database.md)
- Information provided by [Piotr Kowalski](../people/piotr-kowalski.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
