---
type: System
title: Plant Automation and SCADA Layer
description: Operational technology controlling furnaces, casters and rolling stands.
tags: [alutech, systems, ot]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

The automation and SCADA layer provides real-time control and monitoring of electrolysis cells, casthouse furnaces, casters and rolling stands. It is the foundation for safe plant operation and has grown with each plant since 2011.

# Characteristics

- Mix of modern controllers and legacy PLCs with long lifecycles of 15 years or more
- Plant networks are separated from corporate IT
- Vendor remote access is used for maintenance and is covered by the [OT network segmentation requirement](../requirements/ot-network-segmentation.md)

# Data Use

Process signals are streamed to the data platform for analytics and predictive models through edge gateways. See [Plant SCADA to Data Platform](../integrations/plant-scada-to-data-platform.md).

# Related

- [Smelter and Rolling Mill MES](mill-mes.md)
- [Plant System Availability](../requirements/plant-system-availability.md)
