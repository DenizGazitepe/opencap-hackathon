---
type: Portfolio Item
title: 3C.FluidCompute – Intent-Based Workload Placement
description: "Policy engine and portable architecture that place workloads across hyperscalers, GPU neoclouds and sovereign environments by cost, sovereignty, latency and GPU availability."
tags: [cloud, fluid-compute, workload-placement, multi-cloud, sovereignty]
sensitivity: internal
portfolio: cloud
brand: 3C.FluidCompute
maturity: 2
owner: Darius Farahani
delivery_models: [fixed-price, time-and-materials, outcome-based]
platforms: [aws, coreweave, google-cloud, microsoft-azure, stackit]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:dfarahani, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.FluidCompute lets clients declare placement intent – cost, sovereignty, latency, GPU availability – while a policy engine proposes and executes workload placement across hyperscalers, neoclouds and sovereign environments within defined guardrails. Part of the [3C.Cloud portfolio](../overview/portfolio-overview.md).

# Business Value

Replaces static, project-by-project platform decisions with continuous, policy-driven placement. Early pilots demonstrate lower unit cost and faster GPU access for defined workload classes, with sovereignty constraints enforced by policy.

# Customer Needs

- Workloads are pinned to one provider by historical decisions.
- GPU capacity shortages delay AI delivery.
- Sovereignty rules differ per workload and jurisdiction.
- Cost and latency trade-offs are decided manually, once.

# Scope of Services

- Intent and policy model for cost ceilings, data residency, latency and GPU requirements per workload class.
- Placement engine that scores target environments and proposes or executes moves within approval guardrails.
- Portability baseline using Kubernetes, OCI containers, Terraform or OpenTofu modules and open data-layer standards.
- Data gravity and egress modeling, so placement decisions include transfer cost and residency.
- Pilot design for limited workload classes with rollback, audit trail and human approval gates.

# Target Customers

- CIOs and CTOs of regulated global enterprises
- Heads of platform engineering
- Owners of AI and data platforms
- Architecture boards and data protection officers

# Typical Use Cases

**GPU burst placement.** Training and fine-tuning jobs run on the approved environment that offers capacity within budget and residency limits. Results return to the primary environment through governed pipelines, and every decision is logged.

**Sovereignty-aware placement.** Workloads with regulated data are restricted by policy to sovereign regions, while non-sensitive workloads in the same estate move on cost and latency. Humans approve each new policy class.

# Differentiators

- Own placement-engine IP, developed in the 3C cloud lab
- Direct partnerships with GPU neoclouds and sovereign providers
- Built on open standards, avoiding new lock-in
- Human approval gates and full audit trail by design

# Technologies and Platforms

- Kubernetes multi-cluster management (Cluster API, Karmada)
- OCI container images and registries
- Terraform, OpenTofu and Crossplane
- Open Policy Agent for placement policies
- Kueue and Slurm for GPU scheduling
- OpenTelemetry and Prometheus for placement signals
- Provider pricing and capacity APIs

# Platform Coverage

| Platform | Coverage | Notes |
|---|---|---|
| [AWS](../platforms/aws.md) | Partial | Pilot workload classes on EKS; GPU instances in scope. |
| [CoreWeave](../platforms/coreweave.md) | Partial | GPU burst target in pilots via Kubernetes. |
| [Google Cloud](../platforms/google-cloud.md) | Planned | Target environment planned for the next pilot phase. |
| [Microsoft Azure](../platforms/microsoft-azure.md) | Partial | Pilot workload classes on AKS; policy integration in progress. |
| [STACKIT](../platforms/stackit.md) | Partial | Sovereign target for regulated workload classes in pilot. |

# Delivery Model

Co-innovation pilots at Fixed Price for one or two workload classes; Time & Materials for extension; Outcome-based fees optional against agreed placement KPIs.

# References

- [Reference: GPU Burst Placement Pilot for an Energy Company](../references/fluid-compute-energy-gpu-burst-placement.md) - energy, 9 3C staff
- [Reference: Regulated Workload Placement for a Pharma Group](../references/fluid-compute-pharma-regulated-workload-placement.md) - pharma, 12 3C staff

# Maturity

**2/10** – Co-developed with early clients; first production pilots running.

# Owner

- Darius Farahani, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/cloud/fluid-compute/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/cloud/fluid-compute/pitch-deck)
- [Architecture Poster](https://intranet.3c.example/portfolio/cloud/fluid-compute/architecture-poster)
- [Demo Video](https://intranet.3c.example/portfolio/cloud/fluid-compute/demo-video)
