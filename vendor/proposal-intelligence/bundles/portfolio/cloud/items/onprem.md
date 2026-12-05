---
type: Portfolio Item
title: "3C.onprem – Sovereign Private & AI Cloud"
description: "Designs and builds sovereign private clouds and on-premises or colocation GPU clusters with key sovereignty, EU operability and links to hyperscaler sovereign regions."
tags: [cloud, onprem, sovereign-cloud, gpu-clusters, private-cloud]
sensitivity: internal
portfolio: cloud
brand: 3C.onprem
maturity: 5
owner: Annika Brandvold
delivery_models: [time-and-materials, fixed-price]
platforms: [aws, coreweave, google-cloud, microsoft-azure, stackit, vmware-cloud-foundation]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:abrandvold, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.onprem builds sovereign private clouds and GPU-ready on-premises or colocation platforms with customer-held keys, EU-operable controls and secure links to hyperscaler sovereign regions. Production-grade in months, not years. Part of the [3C.Cloud portfolio](../overview/portfolio-overview.md).

# Business Value

Regulated enterprises keep control of data, keys and jurisdiction while gaining cloud-native and AI capabilities. Reference architectures compress design and build time and reduce regulatory exposure.

# Customer Needs

- Regulators and clients demand control over data, keys and jurisdiction.
- GPU capacity for AI is scarce, costly and hard to host.
- Public cloud dependency raises geopolitical and exit-risk concerns.
- Existing data centers lack cloud-native platform capabilities.
- Platforms must remain operable under EU jurisdiction.

# Scope of Services

- Sovereignty architecture: jurisdiction analysis, customer-held keys and external HSM key management.
- Private cloud platform on Kubernetes, virtualization and software-defined storage and networking.
- GPU cluster design for training and inference: power, cooling, network fabric and scheduling.
- Colocation selection and design with EU-based providers, including capacity and resilience planning.
- Secure connectivity and workload portability to hyperscaler and European sovereign cloud regions.
- Compliance mapping to DORA, NIS2 and BSI C5 with audit-ready control evidence.

# Target Customers

- CIOs and CISOs of banks and insurers
- Public-sector agencies
- Healthcare and life sciences organizations
- Critical infrastructure operators in energy, utilities and telecom
- Owners of enterprise AI platforms

# Typical Use Cases

**Sovereign core platform.** Business-critical workloads move to a Kubernetes-based private cloud under customer-held keys, with documented exit paths and controlled links to a hyperscaler sovereign region for less sensitive workloads.

**On-premises AI factory.** A GPU cluster is designed, built and acceptance-tested in a colocation site. Scheduling, quotas and key management let data science teams train and serve models without data leaving the jurisdiction.

# Differentiators

- Reference architectures from early regulated-sector rollouts
- Established partnerships with GPU, storage and sovereign-cloud vendors
- Sovereignty control library mapped to DORA, NIS2 and C5
- Accelerator for GPU cluster design and acceptance testing

# Technologies and Platforms

- Red Hat OpenShift and upstream Kubernetes
- VMware Cloud Foundation
- Azure Local and Azure Arc
- Ceph and software-defined storage
- NVIDIA HGX systems and NVIDIA AI Enterprise
- Slurm and Kueue for GPU scheduling
- External HSMs and HashiCorp Vault for key management
- Cilium and Terraform for network and automation

# Platform Coverage

| Platform | Coverage | Notes |
|---|---|---|
| [AWS](../platforms/aws.md) | Partial | Secure link to the AWS European Sovereign Cloud. |
| [CoreWeave](../platforms/coreweave.md) | Partial | GPU burst capacity alongside the private GPU core. |
| [Google Cloud](../platforms/google-cloud.md) | Partial | Connectivity patterns for Google Distributed Cloud. |
| [Microsoft Azure](../platforms/microsoft-azure.md) | Full | Azure Local and Azure Arc based sovereign patterns. |
| [STACKIT](../platforms/stackit.md) | Partial | Connectivity and workload portability patterns. |
| [VMware Cloud Foundation](../platforms/vmware-cloud-foundation.md) | Full | Private cloud foundation built on VMware Cloud Foundation. |

# Delivery Model

Time & Materials for architecture and build phases; Fixed Price for defined platform increments such as a GPU cluster pod or a sovereign control baseline.

# References

- [Reference: Sovereign Private Cloud for a Bank](../references/onprem-banking-sovereign-private-cloud.md) - banking, 38 3C staff
- [Reference: Sovereign Clinical Data Cloud for a Healthcare Group](../references/onprem-healthcare-sovereign-data-platform.md) - healthcare, 26 3C staff
- [Reference: Sovereign GPU Cluster Pilot for a Public Agency](../references/onprem-public-sector-gpu-colocation.md) - public sector, 14 3C staff

# Maturity

**5/10** – Delivered in several rollouts; patterns being industrialized.

# Owner

- Annika Brandvold, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/cloud/onprem/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/cloud/onprem/pitch-deck)
- [Architecture Poster](https://intranet.3c.example/portfolio/cloud/onprem/architecture-poster)
- [Solution Brief](https://intranet.3c.example/portfolio/cloud/onprem/solution-brief)
