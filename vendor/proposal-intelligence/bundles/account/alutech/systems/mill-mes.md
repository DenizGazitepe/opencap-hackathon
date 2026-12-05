---
type: System
title: Smelter and Rolling Mill MES
description: Manufacturing execution system for casting, rolling and quality release.
tags: [alutech, systems, mes]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

The Smelter and Rolling Mill MES orchestrates production orders, tracks metal batches from casthouse to finished coil and records quality results. It has been in use since 2014 and exists in plant-specific variants.

# Key Functions

- Batch and coil genealogy, including scrap and recycled content share
- Production scheduling for casting lines and rolling stands
- Inspection results and [casting line quality release](../processes/casting-line-quality-release.md)
- Material certificates passed on to customer documents

# Characteristics

- Different release levels per plant make rollouts of common processes harder
- Close coupling to the automation layer through proprietary interfaces
- Modernisation is part of the [Smart Mill Programme](../initiatives/initiatives.md)

# Related

- [Plant SCADA to Data Platform](../integrations/plant-scada-to-data-platform.md)
- [Mill MES to SAP S/4HANA](../integrations/mill-mes-to-sap-s4hana.md)
- [Plant System Availability](../requirements/plant-system-availability.md)
