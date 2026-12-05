---
type: Integration
title: Data Platform to Carbon Reporting
description: Interface supplying plant, energy and procurement data to the carbon reporting platform.
tags: [alutech, integrations, sustainability]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

Curated data products from the [AluTech Data Platform](../systems/data-platform.md) feed the [Carbon Footprint and ESG Reporting Platform](../systems/carbon-reporting-platform.md).

# Data Flows

- Energy use and power certificates per plant, monthly
- Production volumes, scrap share and alloy mix per batch group
- Procurement data on alumina and alloying elements
- Calculated footprints return to the data platform for reporting and the customer portal

# Characteristics

- Versioned data snapshots protect the audit trail, see [PCF Audit Trail](../requirements/pcf-audit-trail.md)
- Data delivery delays of several weeks from some plants are the main quality issue
