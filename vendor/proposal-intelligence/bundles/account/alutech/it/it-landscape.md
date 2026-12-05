---
type: IT Landscape
title: AluTech IT Landscape
description: Core systems, their business purpose and interfaces.
tags: [alutech, it-landscape, systems]
sensitivity: internal
account: alutech
section: it-landscape
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Systems

Details per system are in [Systems](../systems/).

- **SAP S/4HANA Core** – Area: Finance, procurement and order-to-cash; Business goal: One global process and data template for group finance and supply chain; In use since: 2024 (2 years); Interfaces: Smelter and Rolling Mill MES, AluTech Data Platform, Customer Portal and CRM, SAP ECC 6.0 Legacy. See [SAP S/4HANA Core](../systems/sap-s4hana-core.md).
- **SAP ECC 6.0 Legacy** – Area: Finance and production in plants not yet converted; Business goal: Keep regional plants running until migration to the global template; In use since: 2008 (18 years); Interfaces: Smelter and Rolling Mill MES, SAP S/4HANA Core. See [SAP ECC 6.0 Legacy](../systems/sap-ecc-legacy.md).
- **Smelter and Rolling Mill MES** – Area: Production and quality; Business goal: Control batches, track metal genealogy and release quality for casting and rolling lines; In use since: 2014 (12 years); Interfaces: Plant Automation and SCADA Layer, SAP S/4HANA Core, AluTech Data Platform. See [Smelter and Rolling Mill MES](../systems/mill-mes.md).
- **Plant Automation and SCADA Layer** – Area: Operational technology in smelters, casthouses and mills; Business goal: Safe, stable real-time control of furnaces, casters and rolling stands; In use since: 2011 (15 years); Interfaces: Smelter and Rolling Mill MES, AluTech Data Platform. See [Plant Automation and SCADA Layer](../systems/plant-scada.md).
- **Energy Management Platform** – Area: Energy and power management; Business goal: Forecast power demand and schedule smelter load against market and contract prices; In use since: 2019 (7 years); Interfaces: Plant Automation and SCADA Layer, AluTech Data Platform. See [Energy Management Platform](../systems/energy-platform.md).
- **AluTech Data Platform** – Area: Group data and analytics; Business goal: Provide governed, shared data for reporting, advanced analytics and AI use cases; In use since: 2023 (3 years); Interfaces: SAP S/4HANA Core, Smelter and Rolling Mill MES, Plant Automation and SCADA Layer, Carbon Footprint and ESG Reporting Platform. See [AluTech Data Platform](../systems/data-platform.md).
- **Customer Portal and CRM** – Area: Sales and customer service; Business goal: Give customers order, delivery and certificate visibility and support account management; In use since: 2016 (10 years); Interfaces: SAP S/4HANA Core, AluTech Data Platform. See [Customer Portal and CRM](../systems/customer-portal-crm.md).
- **Carbon Footprint and ESG Reporting Platform** – Area: Sustainability; Business goal: Calculate product carbon footprints and produce audited sustainability disclosures; In use since: 2025 (1 year); Interfaces: AluTech Data Platform, SAP S/4HANA Core. See [Carbon Footprint and ESG Reporting Platform](../systems/carbon-reporting-platform.md).
- **Hybrid Cloud Infrastructure** – Area: Group IT infrastructure; Business goal: Host enterprise workloads and plant-edge services with consistent operations; In use since: 2018 (8 years); Interfaces: Security and Identity Stack, AluTech Data Platform. See [Hybrid Cloud Infrastructure](../systems/hybrid-cloud-infrastructure.md).
- **Security and Identity Stack** – Area: IT and OT security; Business goal: Protect identities, endpoints and networks and detect threats across offices and plants; In use since: 2019 (7 years); Interfaces: Hybrid Cloud Infrastructure, Plant Automation and SCADA Layer. See [Security and Identity Stack](../systems/security-identity-stack.md).
