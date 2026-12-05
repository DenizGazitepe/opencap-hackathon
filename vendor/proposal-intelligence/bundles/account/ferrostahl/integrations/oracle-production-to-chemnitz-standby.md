---
type: Integration
title: Oracle Production to Chemnitz Standby Replication
description: Standby replication that copies the Oracle production database to a secondary site in Chemnitz.
tags: [ferrostahl, oracle, replication, standby, chemnitz]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

The Oracle production database of the SAP landscape, about 3.8 TB in size, is replicated through a standby replication connection to a secondary site in Chemnitz.[^interview-2026-07-15-dieter-grossmann]

# Technical Details

| Aspect | Description |
|---|---|
| Source | Oracle production database (3.8 TB) |
| Target | Secondary site in Chemnitz |
| Type | Standby replication |

# Related

- [Oracle Database](../systems/oracle-database.md)
- [SAP ERP (LogiCore)](../systems/sap-erp.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
