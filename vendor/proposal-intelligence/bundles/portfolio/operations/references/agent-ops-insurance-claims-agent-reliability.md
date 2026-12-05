---
type: Reference
title: "Reference: Claims agent reliability for a European insurer"
description: "3C operates a multi-agent claims workflow in production for a European insurer, with continuous evaluation and incident handling."
tags: [operations, agent-ops, reference, insurance]
sensitivity: internal
portfolio: operations
item: /items/agent-ops.md
industry: insurance
region: europe
team_size: 18
period: "2024–2026"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

Mid-sized European insurer with 9,000 employees running AI agents for claims intake, document extraction and triage across four countries, supervised by compliance and claims operations.

# Challenge

- Agent quality fluctuated after model updates.
- No owner for agent incidents.
- Regulator asked for oversight evidence.
- Token cost per claim was not tracked.

# 3C Solution

- Set up 24/7 monitoring, evaluation sets and rollback rules for twelve production agents.
- Introduced an Agent Reliability Engineering rota with monthly evidence packs for compliance.
- Aligned incident severities and escalation paths with claims operations and compliance teams.

# Value Delivered

- Quality regressions detected within 2 hours
- Token cost per claim down 21%
- Audit evidence delivered monthly
- Agent incidents owned by one on-call rota

# Engagement Facts

- Portfolio item: [3C.AgentOps](../items/agent-ops.md)
- Industry: Insurance
- Project size: 18 3C staff
- Period: 2024–2026
- Region: Europe
