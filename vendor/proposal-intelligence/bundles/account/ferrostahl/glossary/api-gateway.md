---
type: Glossary Term
title: API Gateway
description: Architectural component that provides a managed entry point for API calls, proposed for the modernized SEQ-Master interface.
tags: [ferrostahl, api, seq-master, modernization]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

An API gateway is an architectural component that sits in front of one or more services and provides a single, managed entry point for API calls. Typical functions include routing, logging and monitoring.[^interview-2026-07-15-cemile-arslan]

# Use at Ferrostahl

Cemile Arslan has proposed an API gateway as part of modernizing the [SEQ-Master](../systems/seq-master.md) interface towards a [REST](rest.md) based approach. The gateway is intended to replace or wrap the existing flat-file interface with a RESTful API layer. See [SEQ-Master Modernization](../requirements/seq-master-modernization.md) and [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md).

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
