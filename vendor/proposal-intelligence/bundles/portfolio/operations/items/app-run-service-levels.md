---
type: Service Level Specification
title: "3C.AppRun – Service Levels"
description: "Priority-based response and restore times, service hours and availability target of 3C.AppRun."
tags: [operations, app-run, service-levels, sla]
sensitivity: internal
portfolio: operations
item: /items/app-run.md
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

Service levels of [3C.AppRun](app-run.md).

# Service Levels

| Priority | Response | Restore |
|---|---|---|
| P1 | 15 min | 4 h |
| P2 | 1 h | 8 h |
| P3 | 4 h | 5 business days |

- Service hours: 24/7 for P1; local business hours with follow-the-sun cover for P2 and P3
- Availability target: 99.9% per month for managed production applications

# Priority Definitions

- P1: production application down or business process stopped with no workaround.
- P2: major function degraded; workaround available.
- P3: minor issue, question or standard service request.
