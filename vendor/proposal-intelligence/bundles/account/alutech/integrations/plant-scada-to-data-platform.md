---
type: Integration
title: Plant SCADA to Data Platform
description: Edge-based streaming of process signals into the data platform.
tags: [alutech, integrations, ot]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

Edge gateways at lead plants collect signals from the [Plant Automation and SCADA Layer](../systems/plant-scada.md) and the [MES](../systems/mill-mes.md) and forward them to the [AluTech Data Platform](../systems/data-platform.md).

# Data Flows

- Process values such as temperatures, rolling forces and line speeds, aggregated per second or minute
- Quality inspection results and defect classes
- Energy consumption per line and furnace

# Characteristics

- One-way data flow from OT to IT through a demilitarised zone
- Buffering at the edge during network interruptions
- Six lead plants connected, about 30 further plants planned
- Security rules follow [OT Network Segmentation](../requirements/ot-network-segmentation.md)
