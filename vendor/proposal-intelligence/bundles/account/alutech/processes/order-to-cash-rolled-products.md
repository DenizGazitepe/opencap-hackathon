---
type: Process
title: Order-to-Cash for Rolled Products
description: End-to-end process from customer order to payment for rolled aluminium products.
tags: [alutech, processes, order-to-cash]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

Rolled products are sold under annual and multi-year agreements to automotive, packaging and building customers. Orders are made to specification, so alloy, gauge, temper and surface requirements drive planning.

# Steps

1. Customer releases against a framework agreement or places a spot order, captured in [Customer Portal and CRM](../systems/customer-portal-crm.md).
2. Sales order and technical specification are created in [SAP S/4HANA Core](../systems/sap-s4hana-core.md).
3. Production is planned and executed in the [MES](../systems/mill-mes.md); coils are inspected and released.
4. Material certificate and carbon footprint statement are generated.
5. Shipment, invoicing and payment collection run in SAP.

# Pain Points

- Metal price surcharges are calculated manually in several regions
- Certificate formats differ by customer and delay shipments
- Order changes close to production create rework for planners
