---
type: Service Level Specification
title: "3C.AgentOps – Service Levels"
description: "Priority-based response and restore times, service hours and availability target of 3C.AgentOps."
tags: [operations, agent-ops, service-levels, sla]
sensitivity: internal
portfolio: operations
item: /items/agent-ops.md
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

Service levels of [3C.AgentOps](agent-ops.md).

# Service Levels

| Priority | Response | Restore |
|---|---|---|
| P1 | 15 min | 4 h |
| P2 | 1 h | 1 business day |
| P3 | 1 business day | 5 business days |

- Service hours: 24/7 for P1 agents; follow-the-sun business hours for P2 and P3
- Availability target: 99.9% per month for the monitoring and evaluation platform

# Priority Definitions

- P1: agent out of policy, unavailable or causing business harm; kill switch or rollback required.
- P2: material quality regression or budget overrun without business harm.
- P3: minor drift, evaluation findings or reporting requests.
