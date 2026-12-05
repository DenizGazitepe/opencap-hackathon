---
type: Reference
title: "Reference: Regulated Workload Placement for a Pharma Group"
description: 3C co-developed a sovereignty-aware placement pilot for research and analytics workloads of a global pharmaceutical group.
tags: [cloud, fluid-compute, reference, pharma]
sensitivity: internal
portfolio: cloud
item: /items/fluid-compute.md
industry: pharma
region: global
team_size: 12
period: "2025–2026"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

Global pharmaceutical group with about 70,000 employees, research sites on three continents and strict data residency obligations.

# Challenge

- Research workloads were pinned to a single provider.
- Data residency rules differ per country and study.
- Cost and latency trade-offs were decided manually.
- Existing platform decisions could not be reviewed systematically.

# 3C Solution

- Modeled residency, latency and cost intent per workload class and validated recommendations against historical deployments.
- Executed placement for one non-GxP analytics class on two clouds, with rollback and approval gates.
- Built a policy catalog with residency rules for five jurisdictions, reviewed by compliance and security teams.

# Value Delivered

- Recommendations validated against 18 months of history
- Analytics workload cost lowered by 15% in pilot
- Residency compliance evidenced automatically
- Policy catalog adopted by the architecture board

# Engagement Facts

- Portfolio item: [3C.FluidCompute](../items/fluid-compute.md)
- Industry: Pharma
- Project size: 12 3C staff
- Period: 2025–2026
- Region: Global
