---
type: Reference
title: "Reference: GPU Burst Placement Pilot for an Energy Company"
description: "3C piloted policy-driven placement of AI training workloads across a private cluster, a hyperscaler and a GPU neocloud for an energy company."
tags: [cloud, fluid-compute, reference, energy]
sensitivity: internal
portfolio: cloud
item: /items/fluid-compute.md
industry: energy
region: europe
team_size: 9
period: "2026–ongoing"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

European energy company with about 30,000 employees, operating a private GPU cluster and facing growing AI training demand.

# Challenge

- Private GPU capacity could not absorb training peaks.
- Provider selection was manual and took weeks.
- Residency rules restricted where data could go.
- No shared view of GPU cost across environments.

# 3C Solution

- Co-developed an intent model and placement engine for training workloads, with residency policies enforced as code.
- Piloted automated placement for two workload classes across three environments, with human approval gates and audit trail.
- Delivered a portability baseline with Kubernetes, OCI images and Terraform modules for the pilot workload classes.

# Value Delivered

- Pilot demonstrated 22% lower cost per training run
- GPU capacity secured in hours instead of weeks
- No residency policy violations in pilot workloads
- Portable workload definitions reused across three environments

# Engagement Facts

- Portfolio item: [3C.FluidCompute](../items/fluid-compute.md)
- Industry: Energy
- Project size: 9 3C staff
- Period: 2026–ongoing
- Region: Europe
