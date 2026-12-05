---
type: Integration
title: SAP S/4HANA to Data Platform
description: Interface replicating SAP master and transaction data into the data platform.
tags: [alutech, integrations, data]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

Finance, sales, procurement and inventory data from [SAP S/4HANA Core](../systems/sap-s4hana-core.md) are replicated into the [AluTech Data Platform](../systems/data-platform.md).

# Data Flows

- Master data, such as materials, customers and vendors, daily
- Transactions through change data capture, within minutes
- Financial close data for group reporting at defined cut-off times

# Characteristics

- Replication is read-only and governed by data product owners
- Authorisations and masking apply for personal and commercial fields
- Data volumes grow with each rollout wave
