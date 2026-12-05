---
type: Portfolio Item
title: "3C.AgentMeter – Digital Work Unit Pricing"
description: Per-unit pricing for work completed by 3C-operated AI agents, with defined work units, quality thresholds and a digital-labor rate card.
tags: [commercial-models, agent-meter, digital-labor, unit-pricing, ai-agents]
sensitivity: internal
portfolio: commercial-models
brand: 3C.AgentMeter
maturity: 2
owner: Mei-Ling Tsai
pricing_basis: output
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:mtsai, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.AgentMeter prices digital labor per completed work unit. Each unit has a contractual definition, a quality threshold and a rate on the digital-labor rate card, and is billed only when accepted. Part of the [3C.Commercial portfolio](../overview/portfolio-overview.md).

# Business Value

Clients pay for finished work instead of licenses or headcount, so cost scales with business volume and failed or reworked tasks are never billed.

# Customer Needs

- Agent cost that scales with business volume, not seats
- Auditable definition of what counts as completed work
- No payment for failed or reworked tasks
- Budget predictability while agent workloads grow
- Cost comparable with human-delivered work

# Pricing Logic

- Price components: monthly platform fee, rate per accepted work unit by complexity class, optional quality bonus.
- Drivers: unit complexity, volume tier, quality threshold, human-escalation rate and required audit evidence.
- Billing unit: one accepted work unit, for example a processed document package or a resolved order exception.
- Indicative ranges: EUR 1.20–9.50 per unit, set at 20–40% of equivalent offshore effort (EUR 300–450/day); platform fee EUR 8k–35k per month; see [commercial principles](../overview/commercial-principles.md).

# Target Customers

- Shared service centers and back offices with high-volume transactional work
- CFO and COO organizations scaling digital labor
- Procurement teams moving from licenses to results-based buying
- Insurers, banks and telecom operators with standardized case types

# Typical Use Cases

Typical use cases such as claims intake units and order validation units are described in [3C.AgentMeter – Typical Use Cases](agent-meter-use-cases.md).

# Differentiators

- Unit definitions co-signed by client finance and audit
- Quality threshold built into every unit price
- Sampling-based acceptance with transparent evidence trail
- Rate card recalibrated quarterly after joint review

# Tooling

- Unit metering service capturing completion events and quality scores
- Acceptance sampling workbench for client reviewers
- Billing engine with complexity-class rate cards
- Evidence ledger storing an audit trail per unit
- FinOps dashboard comparing unit cost with the human baseline

# Risk Allocation

| Risk | Customer | 3C |
|---|---|---|
| Volume fluctuation | Bears variable cost within tier bands | Holds capacity and platform readiness |
| Quality below threshold | Reviews samples within the agreed window | Does not bill rejected units; reworks at own cost |
| Unit definition drift | Approves definition changes | Proposes and documents changes |
| Client rule changes | Informs 3C ahead of policy changes | Re-baselines thresholds within 30 days |

# Contract Mechanics

- Term: 12-month pilot-to-production contract, extendable to 36 months; unit definitions reviewed quarterly.
- Indexation: Rate card indexed annually; efficiency gains passed on through tier reductions at agreed volumes.
- Minimum commitment: Platform fee plus a floor of 60% of forecast units per quarter.
- Exit: 90-day notice; units in flight completed; evidence ledger and unit definitions handed over.

# Suitable Portfolio Items and Prerequisites

- 3C.AgentMesh (3C.AI) – prerequisite: agents emit completion events and quality scores to the metering service.
- 3C.AutonomousERP (3C.SAP) – prerequisite: process steps map to measurable units with an audit trail.
- 3C.AgentOps (3C.Operations) – prerequisite: operated agents with monitored acceptance rates and drift thresholds.

# References

- [Reference: Per-unit pricing for claims intake agents at an insurer](../references/agent-meter-insurance-claims-units.md) - insurance, 9 3C staff
- [Reference: Digital work unit rate card for a telecom order back office](../references/agent-meter-telecom-order-validation.md) - telecom, 12 3C staff

# Maturity

**2/10** – Co-developed with early clients; first production pilots running.

# Owner

- Mei-Ling Tsai, Offering Owner

# Sales Assets

- [Pitch Deck](https://intranet.3c.example/portfolio/commercial-models/agent-meter/pitch-deck)
- [Solution Brief](https://intranet.3c.example/portfolio/commercial-models/agent-meter/solution-brief)
- [Pricing Calculator](https://intranet.3c.example/portfolio/commercial-models/agent-meter/pricing-calculator)
