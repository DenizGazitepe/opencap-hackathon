---
type: Delivery Network
title: 3C Operations Delivery Network
description: "Delivery centers, follow-the-sun model, roles and governance bodies through which 3C.Operations delivers its services worldwide."
tags: [operations, delivery-network, follow-the-sun, governance]
sensitivity: internal
portfolio: operations
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Delivery Centers

| Center | Region | Role |
|---|---|---|
| 3C Service Hub, Kraków | Europe | Service delivery management, major incident management, EMEA security operations, Agent Reliability Engineering |
| 3C Cloud Operations Center, Lisbon | Europe | Hybrid and sovereign cloud operations with EU-resident staff, SRE |
| 3C Application Operations Center, Pune | Asia-Pacific | Application management including SAP, AIOps engineering |
| 3C Security Operations Center, Singapore | Asia-Pacific | Asia-Pacific security operations, cloud operations, handover hub |
| 3C Digital Operations Center, Monterrey | Latin America | Application and cloud operations for Americas time zones, Agent Reliability Engineering |
| 3C Edge and OT Operations Center, Raleigh | North America | Americas security operations, OT and robot fleet operations desk |

# Follow-the-Sun Model

Operations hand over between three time zone blocks: Asia-Pacific (Singapore, Pune), EMEA (Kraków, Lisbon) and the Americas (Raleigh, Monterrey).

- Scheduled handovers take place at 06:00, 14:00 and 22:00 UTC with structured shift notes.
- Open P1 incidents stay with the owning center until restore or until the Major Incident Manager transfers them.
- Sovereign scope is operated by EU-resident staff only, on a dedicated 24/7 rota in Lisbon.

# Roles

- Service Delivery Manager: owns service performance and the client relationship per contract.
- Major Incident Manager: leads P1 incidents and post-incident reviews.
- Site Reliability Engineer: maintains SLOs, capacity and resilience.
- Agent Reliability Engineer: operates AI agents and models in production.
- AIOps Engineer: builds and tests automated remediation runbooks.
- SOC Analyst and Detection Engineer: monitor, investigate and tune security detections.
- OT Operations Engineer: operates robot fleets and edge systems.

# Governance

- Weekly operations review per client; monthly service review; quarterly business review.
- Change Advisory Board per client with defined standard changes.
- Automation Guardrail Board: quarterly approval of automated actions and NoOps windows.
- Operations Excellence Council: quarterly cross-service review chaired by the portfolio lead.
- Post-incident review within five business days of every P1 incident.
