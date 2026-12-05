---
type: Integration
title: SAP to SEQ-Master Interface
description: Interface that transfers sequence data from SAP to SEQ-Master through a flat file written every 15 seconds.
tags: [ferrostahl, seq-master, sap, flat-file, interface]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

The SAP to SEQ-Master interface transfers production sequence data from the SAP ERP system [SAP ERP (LogiCore)](../systems/sap-erp.md) to [SEQ-Master](../systems/seq-master.md). The exchange is one-way and file based: SAP writes a [flat file](../glossary/flat-file.md) and a polling service on the SEQ-Master side picks it up.[^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-aylin-demir]

# Data Flow

1. **SAP export**: SAP writes a flat file containing sequence data to a designated location every 15 seconds.
2. **SEQ-Master import**: A service running on the [SEQ-Master server](../systems/seq-master-server.md) polls for the file every 15 seconds. When a new file is found, the service reads and parses it and writes the data into the SEQ-Master [Btrieve database](../systems/btrieve-database.md).

# Technical Characteristics

| Aspect | Description |
|---|---|
| Direction | One-way, from SAP to SEQ-Master |
| Exchange method | Flat file, written by SAP and polled by SEQ-Master |
| Interval | 15 seconds |
| Acknowledgment | No acknowledgment or handshake between the two systems |
| Error handling | No retry logic; files that arrive in the wrong order lead to errors in sequence processing (see [SEQ-Master Stabilisation](../requirements/seq-master-stabilisation.md)) |
| SEQ-Master technology | [Delphi](../systems/delphi.md) application with a Btrieve database on the dedicated [SEQ-Master server](../systems/seq-master-server.md) |

One interview also describes the communication on the SEQ-Master side as using a custom binary protocol; the connection from SEQ-Master to the production line is covered in [SEQ-Master to PLC Connection](seq-master-to-plc.md).

# Known Issues

- A wrong sequence order in the transmitted files leads to production problems. Raised by: Aylin Demir, SAP key user for logistics.

# Modernization

Cemile Arslan has proposed replacing the flat-file exchange with a [REST](../glossary/rest.md) based interface including an [API gateway](../glossary/api-gateway.md), logging and monitoring. The requirement is described in [SEQ-Master Modernization](../requirements/seq-master-modernization.md); the stabilization of the current behavior is described in [SEQ-Master Stabilisation](../requirements/seq-master-stabilisation.md).

# Related

- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master Server](../systems/seq-master-server.md)
- [SEQ-Master Error Diagnosis](../processes/seq-master-error-diagnosis.md)
- [SEQ-Master to Financial Processes Interface](seq-master-to-financial-processes.md)

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
