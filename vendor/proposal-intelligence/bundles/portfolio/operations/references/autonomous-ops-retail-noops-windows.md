---
type: Reference
title: "Reference: NoOps windows pilot for an online retailer"
description: "3C pilots agreed NoOps windows with automated remediation for the e-commerce platform of a North American retailer."
tags: [operations, autonomous-ops, reference, retail]
sensitivity: internal
portfolio: operations
item: /items/autonomous-ops.md
industry: retail
region: north-america
team_size: 6
period: "2026–ongoing"
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Client Context

North American online retailer with 6,000 employees operating a headless commerce platform on Kubernetes, with a small platform team on call and strict change freezes around peak trading periods.

# Challenge

- Night incidents were repetitive but pages woke engineers.
- Change freeze rules needed strict adherence.
- Teams distrusted automation without full audit logs.
- Peak trading limited the room for experiments.

# 3C Solution

- Defined weekly NoOps windows with six runbook classes and duty-engineer backup.
- Integrated change calendar checks so no automated action runs during freezes.
- Reviewed all automated actions with the platform team every week.

# Value Delivered

- Demonstrated: 70% fewer night pages in pilot
- All automated actions fully audited
- Weekly review confirmed no unintended changes
- Duty engineers no longer paged for repetitive incidents

# Engagement Facts

- Portfolio item: [3C.AutonomousOps](../items/autonomous-ops.md)
- Industry: Retail
- Project size: 6 3C staff
- Period: 2026–ongoing
- Region: North America
