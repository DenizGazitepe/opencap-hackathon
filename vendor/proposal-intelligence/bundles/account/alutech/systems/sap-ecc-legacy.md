---
type: System
title: SAP ECC 6.0 Legacy
description: Remaining SAP ECC instances serving plants that are not yet converted.
tags: [alutech, systems, sap]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

Three regional SAP ECC 6.0 instances still run finance and production for plants in Europe, the Americas and Asia that have not moved to [SAP S/4HANA Core](sap-s4hana-core.md). The oldest instance dates back to 2008.

# Characteristics

- Heavily customised, especially batch genealogy, scrap accounting and plant-specific pricing
- Detailed documentation is being consolidated as part of the exit path
- Frozen for new features except legal and tax changes

# Exit Path

Instances are retired plant by plant in waves 2 to 4 of the [Global S/4HANA Convergence](../initiatives/initiatives.md) initiative. Custom logic is either replaced by standard functions or rebuilt on a side-by-side platform.

# Related

- [Mill MES to SAP S/4HANA](../integrations/mill-mes-to-sap-s4hana.md)
- [Plant System Availability](../requirements/plant-system-availability.md)
