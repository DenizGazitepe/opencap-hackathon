---
type: Portfolio Item
title: "3C.AgentOps – AI Agent & Model Operations"
description: "Production operations for AI agents and models, covering monitoring, drift detection, continuous evaluation, cost control and incident handling."
tags: [operations, agent-ops, ai-operations, agent-reliability, monitoring]
sensitivity: internal
portfolio: operations
brand: 3C.AgentOps
maturity: 4
owner: "Anselm Haugerud"
delivery_models: [service, usage-based]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:ahaugerud, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

Production operations for AI agents and models: monitoring, drift detection, continuous evaluation, token cost control and incident handling by Agent Reliability Engineers. Part of the [3C.Operations portfolio](../overview/portfolio-overview.md).

# Business Value

Keeps agents accurate, safe and affordable after go-live. Quality regressions and cost overruns are caught early and handled through defined incident processes.

# Customer Needs

- Agent behavior drifts silently after model, prompt or data changes.
- Nobody owns agent incidents once the project team has left.
- Token and GPU costs grow without clear attribution.
- Auditors expect evidence of continuous monitoring and human oversight.

# Service Scope

- Monitoring of latency, tool-call failures, answer quality, escalation rates and guardrail triggers per agent.
- Continuous evaluation against client-approved test sets, with regression alerts after model, prompt or data changes.
- Drift detection for models, retrieval indexes and prompts, with controlled rollback or version pinning.
- Token and GPU cost tracking per agent and use case, with budget alerts.
- Agent incident management with severities, runbooks and post-incident reviews.
- Starts at go-live; pre-release governance and evaluation design stay with 3C.TrustLayer (3C.AI).

# Target Customers

- Enterprises with agents or assistants in production
- AI platform teams and AI centers of excellence
- Risk and compliance functions needing oversight evidence
- CIOs consolidating agent estates across business units

# Typical Use Cases

Representative scenarios are described in [3C.AgentOps – Typical Use Cases](agent-ops-use-cases.md).

# Differentiators

- Dedicated Agent Reliability Engineering role with agent-specific runbooks
- Evaluation sets maintained jointly with the client's domain experts
- Cost per task reported next to quality metrics
- Platform-neutral monitoring across frameworks and model providers

# Technologies and Platforms

- OpenTelemetry with GenAI semantic conventions
- Langfuse and Arize Phoenix
- MLflow model registry
- Azure AI Foundry, Amazon Bedrock AgentCore and Vertex AI Agent Engine telemetry
- Grafana and Dynatrace
- ServiceNow and PagerDuty

# Service Levels

Response and restore times, service hours and availability target are defined in [3C.AgentOps – Service Levels](agent-ops-service-levels.md).

# Operating Model and Governance

- Agent Reliability Engineers sit in Kraków and Monterrey, covering time zones within the [delivery network](../overview/delivery-network.md).
- Each client has a Service Delivery Manager and a named Agent Reliability Engineer lead.
- The Automation Guardrail Board reviews kill-switch and rollback rules for agents every quarter.
- Evaluation sets and thresholds are approved by client domain owners, not by 3C alone.

# Operated Portfolio Items

- 3C.AgentMesh (3C.AI) – monitors multi-agent workflows, tool calls and escalation queues
- 3C.KnowledgeCore (3C.AI) – monitors answer grounding, retrieval freshness and permission rules
- 3C.Distill (3C.AI) – monitors domain model quality, drift and inference cost
- 3C.AutonomousERP (3C.SAP) – monitors Joule agent exceptions and approval backlogs
- 3C.LiquidExperience (3C.Web) – monitors generated experiences for latency and guardrail triggers

# Delivery Model

Delivered as a service, scaled usage-based per monitored agent and evaluation run. Onboarding proceeds in waves, agent by agent.

# References

- [Reference: Claims agent reliability for a European insurer](../references/agent-ops-insurance-claims-agent-reliability.md) - insurance, 18 3C staff
- [Reference: Model and agent monitoring for a retail bank](../references/agent-ops-banking-model-monitoring.md) - banking, 24 3C staff
- [Reference: Assistant evaluation pilot for a pharma company](../references/agent-ops-pharma-assistant-evaluation-pilot.md) - pharma, 7 3C staff

# Maturity

**4/10** – Delivered in several rollouts; operating patterns are being industrialized.

# Owner

- Anselm Haugerud, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/operations/agent-ops/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/operations/agent-ops/pitch-deck)
- [Solution Brief](https://intranet.3c.example/portfolio/operations/agent-ops/solution-brief)
- [Runbook Sample](https://intranet.3c.example/portfolio/operations/agent-ops/runbook-sample)
