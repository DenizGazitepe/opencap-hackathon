---
type: System
title: AluTech Data Platform
description: Governed cloud lakehouse for group reporting, analytics and AI.
tags: [alutech, systems, data]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

The AluTech Data Platform is a cloud lakehouse introduced in 2023. It is the shared data layer for finance, production, energy and sustainability, operated under the Data Office's governance model.

# Architecture

- Ingestion from [SAP S/4HANA](../integrations/sap-s4hana-to-data-platform.md), MES and plant signals via [edge gateways](../integrations/plant-scada-to-data-platform.md)
- Layered storage with raw, curated and product zones
- Central catalogue, lineage and access policies
- Machine-learning workspace for quality and demand models

# Usage

More than 40 data products serve controlling, supply chain, quality and sustainability reporting. It feeds the [Carbon Footprint and ESG Reporting Platform](../integrations/data-platform-to-carbon-reporting.md).

# Constraints

Regional data rules apply, see [Data Residency and Sovereignty](../requirements/data-residency-and-sovereignty.md).
