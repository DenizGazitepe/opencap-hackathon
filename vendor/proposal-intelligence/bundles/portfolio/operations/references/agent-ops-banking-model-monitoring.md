---
type: Reference
title: "Reference: Model and agent monitoring for a retail bank"
description: "3C monitors customer-service agents and scoring models for a North American retail bank, including drift alerts and cost reporting."
tags: [operations, agent-ops, reference, banking]
sensitivity: internal
portfolio: operations
item: /items/agent-ops.md
industry: banking
region: north-america
team_size: 24
period: "2024–2026"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

Retail bank in North America with 20,000 employees running customer-service agents and scoring models across consumer lending, cards and branch banking, supported by a central AI platform team.

# Challenge

- Model drift found only through customer complaints.
- GPU spend lacked attribution per business line.
- Fragmented monitoring tools across teams.
- No shared quality definition across business lines.

# 3C Solution

- Consolidated telemetry for agents and models into one monitoring layer with drift thresholds.
- Introduced chargeback reports for tokens and GPU hours per business line.
- Established monthly review of drift, cost and incident trends with business line owners.

# Value Delivered

- Drift alerts raised within 1 day instead of weeks
- GPU spend visible per business line
- Incident reviews standardized across teams
- Monthly review adopted by all business line owners

# Engagement Facts

- Portfolio item: [3C.AgentOps](../items/agent-ops.md)
- Industry: Banking
- Project size: 24 3C staff
- Period: 2024–2026
- Region: North America
