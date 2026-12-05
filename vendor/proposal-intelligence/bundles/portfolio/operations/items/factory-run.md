---
type: Portfolio Item
title: "3C.FactoryRun – OT & Robot Fleet Operations"
description: "Round-the-clock remote operations for robot fleets and edge and OT systems, with unified monitoring and on-site dispatch when remote recovery is not enough."
tags: [operations, factory-run, ot-operations, robot-fleet, edge]
sensitivity: internal
portfolio: operations
brand: 3C.FactoryRun
maturity: 4
owner: "Diego Paredes"
delivery_models: [service]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:dparedes, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

Lights-out factory support: 24/7 remote monitoring and operation of robot fleets and edge and OT systems, with on-site dispatch when remote recovery is not enough. Part of the [3C.Operations portfolio](../overview/portfolio-overview.md).

# Business Value

Maximum line uptime and complete visibility of every robot, edge node and OT system from one operations desk, while specialists work remotely.

# Customer Needs

- Robots and edge systems stop lines outside staffed hours.
- Plants lack specialists for robot and OT failures.
- Fleet, MES and edge tools show fragmented status.
- Spare parts and field service are hard to coordinate.

# Service Scope

- 24/7 remote monitoring of robot fleets, edge gateways and OT systems with unified status dashboards.
- Incident handling, remote recovery and vendor escalation for robots, AMRs and edge platforms.
- On-site dispatch coordination with partner field engineers and spare-part logistics.
- Firmware, patch and configuration management for edge and fleet software in agreed maintenance windows.
- Monthly operations reports on uptime, interventions and recurring fault patterns.

# Target Customers

- Manufacturers with multi-site robot deployments
- Logistics operators running AMR and picking fleets
- Plant managers seeking out-of-hours coverage
- Operations leaders consolidating OT support vendors

# Typical Use Cases

Representative scenarios are described in [3C.FactoryRun – Typical Use Cases](factory-run-use-cases.md).

# Differentiators

- First fully remote operations desk for mixed-vendor robot fleets
- Unique single view across robots, edge nodes and OT systems
- Specialist robot engineers on call around the clock
- Ready-made playbooks for typical cobot and AMR faults

# Technologies and Platforms

- VDA 5050
- OPC UA and MQTT
- Siemens Industrial Edge
- Azure IoT Operations and AWS IoT Greengrass
- ROS 2
- Grafana and Prometheus
- ServiceNow

# Service Levels

| Priority | Response | Restore |
|---|---|---|
| P1 | 15 min | 4 h remote restore |
| P2 | 1 h | 8 h |
| P3 | 8 h | 5 business days |

- Service hours: 24/7 remote monitoring; on-site dispatch 06:00–22:00 at covered sites
- Availability target: 99.5% per month for monitored fleet and edge platforms

# Operating Model and Governance

- Remote desks in Raleigh, Kraków and Singapore hand over operations across time zones within the [delivery network](../overview/delivery-network.md).
- Roles: Service Delivery Manager, OT Operations Engineer and Site Liaison per plant.
- Safety-related configuration changes require approval from the client's plant safety officer.
- Monthly operations review per plant; quarterly review across all sites.

# Operated Portfolio Items

- 3C.FleetControl (3C.Robotics) – operates multi-vendor fleet orchestration and MES and WMS interfaces
- 3C.PhysicalAI (3C.Robotics) – monitors robot cells controlled by AI models
- 3C.HumanoidWorks (3C.Robotics) – supports humanoid pilot deployments remotely

# Delivery Model

Delivered as a service per site with remote monitoring included. Field interventions are called off per event through partner field engineers.

# References

- [Reference: Robot cell monitoring for an electronics manufacturer](../references/factory-run-electronics-robot-cell-monitoring.md) - electronics, 5 3C staff
- [Reference: Packaging fleet operations for a beverage producer](../references/factory-run-food-beverage-packaging-fleet-operations.md) - food-beverage, 8 3C staff

# Maturity

**4/10** – Delivered for selected clients; approach validated.

# Owner

- Diego Paredes, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/operations/factory-run/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/operations/factory-run/pitch-deck)
- [Solution Brief](https://intranet.3c.example/portfolio/operations/factory-run/solution-brief)
- [SLA Catalog](https://intranet.3c.example/portfolio/operations/factory-run/sla-catalog)
