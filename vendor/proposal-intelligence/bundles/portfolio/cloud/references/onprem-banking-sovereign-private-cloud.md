---
type: Reference
title: "Reference: Sovereign Private Cloud for a Bank"
description: 3C built a sovereign private cloud with customer-held keys for the regulated core workloads of a European bank.
tags: [cloud, onprem, reference, banking]
sensitivity: internal
portfolio: cloud
item: /items/onprem.md
industry: banking
region: europe
team_size: 38
period: "2024–2026"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

European bank with about 25,000 employees, requiring sovereign hosting for payment and risk workloads under DORA.

# Challenge

- Supervisors questioned dependency on non-EU cloud providers.
- Core workloads needed cloud-native speed on-premises.
- Exit strategy for critical workloads was missing.
- Key control demands exceeded public cloud options.

# 3C Solution

- Built a Kubernetes-based private cloud in two data centers with customer-held keys and external HSM key management.
- Established controlled links to a hyperscaler sovereign region for non-critical workloads, with documented exit paths.
- Mapped platform controls to DORA and national supervisory requirements, with automated evidence for audits.

# Value Delivered

- First 40 core workloads live in production
- Exit plan accepted by the supervisor
- Platform build 30% faster than prior estimates
- Control evidence generated automatically for audits

# Engagement Facts

- Portfolio item: [3C.onprem](../items/onprem.md)
- Industry: Banking
- Project size: 38 3C staff
- Period: 2024–2026
- Region: Europe
