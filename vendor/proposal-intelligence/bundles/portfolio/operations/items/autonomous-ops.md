---
type: Portfolio Item
title: "3C.AutonomousOps – Self-Healing Operations"
description: "AIOps layer with event correlation and guardrailed closed-loop remediation that resolves selected runbook classes without human intervention."
tags: [operations, autonomous-ops, aiops, closed-loop-remediation, event-correlation]
sensitivity: internal
portfolio: operations
brand: 3C.AutonomousOps
maturity: 3
owner: "Ayesha Siddiqui"
delivery_models: [service]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:asiddiqui, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

A cross-service AIOps layer that correlates events and executes pre-approved remediations in a closed loop, inside defined guardrails. Agreed time windows run as NoOps windows without engineer intervention. Part of the [3C.Operations portfolio](../overview/portfolio-overview.md).

# Business Value

Fewer manual incidents and shorter restore times for repeatable failure classes, so engineers focus on problems that need judgement. Every automated action stays auditable and reversible.

# Customer Needs

- Alert storms overwhelm on-call engineers and hide the real cause.
- Repeatable incidents still consume manual night-shift effort.
- Automation must stay inside change policy and remain auditable.
- Leaders want fewer escalations without losing human control.

# Service Scope

- Event ingestion and correlation across monitoring, logging, ITSM and cloud platform signals.
- Catalogue of approved remediation runbook classes, versioned and tested in staging before activation.
- Closed-loop execution with verification, automatic rollback and escalation when recovery fails.
- NoOps windows: agreed periods where covered incident classes resolve without engineer intervention.
- Guardrail management: blast-radius limits, change-calendar checks and approval levels per runbook class.
- Monthly automation review covering coverage, success rate and proposed new runbook classes.

# Target Customers

- Enterprises with large multi-vendor monitoring estates
- IT operations leaders targeting lower manual incident effort
- Platform and SRE teams with mature change processes
- Clients already using other 3C operations services

# Typical Use Cases

Representative scenarios are described in [3C.AutonomousOps – Typical Use Cases](autonomous-ops-use-cases.md).

# Differentiators

- Guardrail-first design with blast-radius limits per runbook class
- Works across ITSM, monitoring and cloud tools of any vendor
- Approval level configurable per runbook class
- Full audit trail for every automated action

# Technologies and Platforms

- Dynatrace and Datadog
- ServiceNow ITOM and Event Management
- PagerDuty
- Ansible Automation Platform
- Terraform and Kubernetes operators
- OpenTelemetry
- LLM-assisted correlation with deterministic execution

# Service Levels

| Priority | Response | Restore |
|---|---|---|
| P1 | 5 min (automated), 15 min (engineer) | 1 h for covered runbook classes, otherwise 4 h |
| P2 | 30 min | 4 h |
| P3 | 4 h | 2 business days |

- Service hours: 24/7 including agreed NoOps windows
- Availability target: 99.9% per month for the remediation platform

# Operating Model and Governance

- AIOps engineers in Pune and Kraków build and test runbook classes within the [delivery network](../overview/delivery-network.md).
- The Automation Guardrail Board approves new runbook classes and NoOps windows.
- Automated actions follow the client change calendar and freeze periods.
- A duty engineer stays on call during every NoOps window.

# Operated Portfolio Items

- 3C.LandingZone (3C.Cloud) – runs closed-loop remediation for landing zone platform events
- 3C.onprem (3C.Cloud) – monitors and remediates private cloud and GPU cluster events
- 3C.Composable (3C.Web) – supports automated recovery of commerce platform services

# Delivery Model

Delivered as a service, activated runbook class by runbook class. Initial pilots are limited to agreed runbook classes in one environment.

# References

- [Reference: Self-healing core operations for a telecom operator](../references/autonomous-ops-telecom-self-healing-core.md) - telecom, 8 3C staff
- [Reference: NoOps windows pilot for an online retailer](../references/autonomous-ops-retail-noops-windows.md) - retail, 6 3C staff

# Maturity

**3/10** – Co-developed with early clients; first production pilots running.

# Owner

- Ayesha Siddiqui, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/operations/autonomous-ops/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/operations/autonomous-ops/pitch-deck)
- [Demo Video](https://intranet.3c.example/portfolio/operations/autonomous-ops/demo-video)
- [Runbook Sample](https://intranet.3c.example/portfolio/operations/autonomous-ops/runbook-sample)
