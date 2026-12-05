---
type: Portfolio Item
title: 3C.CarbonShift – Cloud Carbon Intelligence
description: Measures and reports cloud and data-center emissions and shifts flexible workloads to lower-carbon execution through green architecture reviews and carbon-aware scheduling.
tags: [cloud, carbon-shift, sustainability, csrd, green-architecture]
sensitivity: internal
portfolio: cloud
brand: 3C.CarbonShift
maturity: 4
owner: Lucía Ferreira
delivery_models: [time-and-materials]
platforms: [aws, google-cloud, microsoft-azure]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:lferreira, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.CarbonShift is the carbon intelligence layer for cloud and data-center estates. It measures IT emissions, reports them audit-ready for CSRD, and shifts flexible workloads to cleaner times and regions. Part of the [3C.Cloud portfolio](../overview/portfolio-overview.md).

# Business Value

Turns IT emissions into a transparent, reportable number and a steering lever. Clients gain CSRD-ready disclosure and clear visibility of where cleaner compute is possible.

# Customer Needs

- Scope 3 disclosure for cloud services lacks reliable, auditable data.
- Emissions data sits in provider dashboards with inconsistent methods.
- Architects have no emissions view during design decisions.
- Batch workloads run without regard to grid carbon intensity.

# Scope of Services

- Emissions baseline across public cloud, colocation and own data centers using one harmonized methodology.
- CSRD and ESRS E1 reporting pipeline with audit trail and evidence packs for assurance.
- Green architecture reviews covering region choice, utilization, storage tiering and AI workload efficiency.
- Carbon-aware batch scheduling that shifts flexible jobs to lower-intensity time windows and regions.
- Emissions dashboards for IT leadership with reduction targets per business unit.

# Target Customers

- Sustainability and CSRD reporting leads
- CIOs and CTOs with large cloud estates
- Heads of infrastructure and enterprise architecture
- Procurement teams assessing cloud providers

# Typical Use Cases

**Audit-ready Scope 3 reporting.** Emissions from several hyperscalers and colocation sites are consolidated under one methodology. The client receives disclosure-ready figures, allocation by business unit and an evidence package for external assurance.

**Carbon-aware batch windows.** Nightly analytics and rendering jobs are rescheduled to low-intensity windows and cleaner regions. Architects get an emissions-per-job metric that becomes part of design reviews and release criteria.

# Differentiators

- First carbon-aware scheduling accelerator built for enterprise estates
- Only single methodology spanning hyperscalers and colocation sites
- Proprietary emissions-per-workload index for every cloud environment
- Audit-ready CSRD reporting included out of the box

# Technologies and Platforms

- Cloud Carbon Footprint (open source) and provider carbon exports
- AWS Customer Carbon Footprint Tool
- Microsoft Emissions Impact Dashboard
- Google Cloud Carbon Footprint
- Electricity Maps and WattTime grid-intensity data
- Kubernetes with carbon-aware autoscaling (KEDA)
- Green Software Foundation Software Carbon Intensity specification

# Platform Coverage

| Platform | Coverage | Notes |
|---|---|---|
| [AWS](../platforms/aws.md) | Full | Customer Carbon Footprint data integrated into the baseline. |
| [Google Cloud](../platforms/google-cloud.md) | Partial | Carbon Footprint export integrated; scheduling limited to batch jobs. |
| [Microsoft Azure](../platforms/microsoft-azure.md) | Full | Emissions Impact Dashboard and cost data integrated. |

# Delivery Model

Time & Materials engagements, typically a six-week baseline followed by iterative reporting and scheduling sprints.

# References

- [Reference: Carbon-Aware Batch Scheduling for a Media Group](../references/carbon-shift-media-batch-scheduling.md) - media, 4 3C staff
- [Reference: Cloud Emissions Reporting for a European Retailer](../references/carbon-shift-retail-cloud-emissions-reporting.md) - retail, 6 3C staff

# Maturity

**4/10** – Delivered for selected clients; approach validated.

# Owner

- Lucía Ferreira, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/cloud/carbon-shift/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/cloud/carbon-shift/pitch-deck)
- [Solution Brief](https://intranet.3c.example/portfolio/cloud/carbon-shift/solution-brief)
