---
type: Portfolio Item
title: "3C.PayPerUse – Consumption-Based Services"
description: Consumption-based pricing per metered unit such as VM, node, GPU hour, ticket or robot operating hour, with tiered unit rates.
tags: [commercial-models, pay-per-use, consumption, metering, tiered-pricing]
sensitivity: internal
portfolio: commercial-models
brand: 3C.PayPerUse
maturity: 8
owner: Kwame Asante
pricing_basis: consumption
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:kasante, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.PayPerUse bills 3C services per metered unit such as VM, node, GPU hour, ticket or robot operating hour. Tiered unit rates reward volume, and cost follows actual usage. Part of the [3C.Commercial portfolio](../overview/portfolio-overview.md).

# Business Value

Clients align service cost with real consumption and avoid paying for idle capacity, while volume tiers lower unit cost as usage grows.

# Customer Needs

- Service cost that follows actual consumption
- Transparent unit rates per service component
- Scale up and down without new contracts
- Showback and chargeback to internal business units
- Predictability through commitments and tiers

# Pricing Logic

- Price components: unit rate per metered item, volume tiers, optional committed-use discount, one-time onboarding fee; see [commercial principles](../overview/commercial-principles.md).
- Drivers: service level, environment type, volume tier, GPU class, commitment level and contract duration.
- Billing unit: per VM-month, node-month, GPU hour, ticket or robot operating hour, invoiced monthly.
- Indicative ranges: derived from blended EUR 650–1,050/day: VM EUR 45–210/month, GPU hour EUR 0.60–3.80, ticket EUR 18–95, robot hour EUR 6–22.

# Target Customers

- Enterprises with variable workloads and seasonal peaks
- AI and data teams with fluctuating GPU demand
- Warehouse and factory operators with changing robot utilization
- Shared service and IT finance teams running chargeback

# Typical Use Cases

Typical use cases such as metered cloud operations, GPU capacity service and robot operating hours are described in [3C.PayPerUse – Typical Use Cases](pay-per-use-use-cases.md).

# Differentiators

- Metering certified by client finance before go-live
- Four-tier rate cards with automatic tier migration
- Showback per business unit included in every invoice
- Committed-use discounts without lock-in of unit types

# Tooling

- Metering agents and usage collectors across environments
- Usage data store reconciled with monitoring tools
- Rating and billing engine with tiered unit rates
- Showback and chargeback reporting by cost center
- ITSM integration for ticket counting
- Forecasting model for committed usage

# Risk Allocation

| Risk | Customer | 3C |
|---|---|---|
| Usage volume | Pays for actual consumption and forecasts demand | Provides capacity within agreed scaling limits |
| Metering accuracy | Reviews usage reports monthly | Operates certified metering; corrects errors with credits |
| Third-party input cost | Bears pass-through changes beyond the collar | Absorbs input cost changes within the contract year |
| Idle capacity | Bears shortfall against committed use | Bears uncommitted spare capacity |

# Contract Mechanics

- Term: Three years with annual commitment review; five years for hardware-backed units.
- Indexation: Unit rates indexed annually within a 2–5% collar; third-party pass-through shown separately.
- Minimum commitment: 70–80% of forecast monthly consumption, trued up quarterly.
- Exit: Six-month notice; metering data and runbooks handed over; hardware-backed units settled at remaining committed value.

# Suitable Portfolio Items and Prerequisites

- 3C.ManagedCloud (3C.Operations) – prerequisite: standardized environments with agent-based metering of VMs and nodes.
- 3C.FactoryRun (3C.Operations) – prerequisite: robot telemetry delivers time-stamped operating hours.
- 3C.onprem (3C.Cloud) – prerequisite: GPU clusters expose per-hour utilization data.
- 3C.ShieldOps (3C.Operations) – prerequisite: inventory of monitored endpoints and log sources.

# References

- [Reference: Metered cloud operations for a telecom operator](../references/pay-per-use-telecom-managed-cloud.md) - telecom, 120 3C staff
- [Reference: Robot operating hour billing for a logistics operator](../references/pay-per-use-logistics-robot-hours.md) - logistics, 70 3C staff
- [Reference: GPU hour billing for a media company](../references/pay-per-use-media-gpu-capacity.md) - media, 48 3C staff

# Maturity

**8/10** – Delivered repeatedly across industries with a standardized method.

# Owner

- Kwame Asante, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/commercial-models/pay-per-use/factsheet)
- [Solution Brief](https://intranet.3c.example/portfolio/commercial-models/pay-per-use/solution-brief)
- [Pricing Calculator](https://intranet.3c.example/portfolio/commercial-models/pay-per-use/pricing-calculator)
- [Contract Template](https://intranet.3c.example/portfolio/commercial-models/pay-per-use/contract-template)
