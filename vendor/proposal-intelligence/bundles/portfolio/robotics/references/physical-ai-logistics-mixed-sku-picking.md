---
type: Reference
title: "Reference: Mixed-SKU picking rollout for a fulfillment provider"
description: 3C rolled out goal-driven robot picking for mixed items at several stations of a fulfillment provider after a successful pilot.
tags: [robotics, physical-ai, reference, logistics]
sensitivity: internal
portfolio: robotics
item: /items/physical-ai.md
industry: logistics
region: north-america
team_size: 32
period: "2024–2026"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

North American e-commerce fulfillment provider with 20 sites, more than 100,000 active SKUs and strong seasonal peaks.

# Challenge

- Item variety exceeded the range of fixed picking programs.
- Seasonal labor supply was unreliable.
- Pilot results needed to hold at production scale.
- Human pickers had to remain available as a safe fallback.

# 3C Solution

- Foundation-model-based picking policies fine-tuned on station data and deployed on edge compute at the stations.
- Success-rate gates and automatic handover to human pickers for failed grasps.
- Continuous policy monitoring with weekly retraining on newly observed failure cases.

# Value Delivered

- Pick success above 91 percent on eligible SKUs
- Twelve stations live in two sites
- SKU onboarding reduced from weeks to days

# Engagement Facts

- Portfolio item: [3C.PhysicalAI](../items/physical-ai.md)
- Industry: Logistics
- Project size: 32 3C staff
- Period: 2024–2026
- Region: North America
