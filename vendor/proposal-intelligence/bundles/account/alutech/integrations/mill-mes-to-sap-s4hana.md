---
type: Integration
title: Mill MES to SAP S/4HANA
description: Interface exchanging production orders, confirmations and batch data between MES and SAP.
tags: [alutech, integrations, mes]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Overview

The interface links the [Smelter and Rolling Mill MES](../systems/mill-mes.md) with [SAP S/4HANA Core](../systems/sap-s4hana-core.md) and the legacy [SAP ECC](../systems/sap-ecc-legacy.md) instances.

# Data Flows

- Production orders and recipes flow from SAP to MES
- Confirmations, scrap and consumption flow back to SAP
- Batch and coil genealogy is replicated for certificates and costing

# Characteristics

- Mix of message-based and file-based exchange, depending on the plant
- Plant-specific mappings and custom code on both sides
- Interface latency requirements differ for casting (near real time) and rolling (shift-based)

# Known Issues

Plant-specific mappings require careful testing in each rollout wave.
