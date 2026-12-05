---
type: Requirement
title: Plant System Availability
description: Requirement for availability and recovery of plant systems.
tags: [alutech, requirements, availability]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Requirement

Systems that control casting and rolling must tolerate network and data centre outages. MES and plant-edge services need 99.9 percent availability and a recovery time of under four hours; casting functions must run locally for at least 24 hours without central connectivity.

# Rationale

A stopped casting line or interrupted electrolysis can cause metal freezing and equipment damage. Outages therefore cost far more than IT downtime in other industries.

# Acceptance Criteria

- Local operation mode tested twice a year
- Documented recovery procedures per plant
- Maintenance windows agreed with plant management

Related: [Smelter and Rolling Mill MES](../systems/mill-mes.md), [Hybrid Cloud Infrastructure](../systems/hybrid-cloud-infrastructure.md).
