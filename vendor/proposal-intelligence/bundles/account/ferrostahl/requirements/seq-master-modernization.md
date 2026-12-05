---
type: Requirement
title: SEQ-Master Modernization
description: Requirement to modernize the SEQ-Master architecture, starting with replacing the flat-file interface by a REST integration with API gateway, logging and monitoring.
tags: [ferrostahl, seq-master, modernization, rest, delphi]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

[SEQ-Master](../systems/seq-master.md) is built with [Delphi](../systems/delphi.md) and the [Btrieve database](../systems/btrieve-database.md) and exchanges data with SAP through [flat files](../glossary/flat-file.md) (see [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md)). Two stakeholders describe what a modernization has to cover.[^interview-2026-07-15-cemile-arslan][^interview-2026-07-16-wolfgang-krause]

# Interface Modernization

[Cemile Arslan](../people/cemile-arslan.md) names the SEQ-Master interface as the first thing to modernize. The proposed change:

- **Integration pattern:** move from flat-file exchange to a [REST](../glossary/rest.md) API.
- **Infrastructure:** introduce an [API gateway](../glossary/api-gateway.md) to manage and secure the interface.
- **Observability:** add logging and monitoring to the integration layer.

The goal is better maintainability, observability and integration options compared with the current flat-file interface.

# Architecture Redesign

[Wolfgang Krause](../people/wolfgang-krause.md) states that a fundamental redesign of the architecture is needed to make it future-proof:

- Replace the Delphi-based components.
- Migrate the database from Btrieve to a SQL database.
- Switch the communication mechanism to REST.

# Constraints

Production runs around the clock, so the modernization has to be done on the live system (see [24/7 Production Uptime](24-7-production-uptime.md)).

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
