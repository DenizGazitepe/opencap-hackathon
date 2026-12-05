---
type: Integration
title: SEQ-Master to PLC Connection
description: Connection through which SEQ-Master sends control commands to the production line PLC using a proprietary protocol over a USB-serial adapter.
tags: [ferrostahl, seq-master, plc, serial-connection, shop-floor]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

The SEQ-Master to PLC connection lets [SEQ-Master](../systems/seq-master.md) control production line hardware. SEQ-Master sends control commands to the programmable logic controller (PLC) of the [PLC system](../systems/plc-system.md) in order to trigger actions on the production line.[^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-markus-schneider]

# Technical Details

- **Direction**: SEQ-Master to PLC.
- **Protocol**: [Proprietary point-to-point protocol](../glossary/proprietary-point-to-point-protocol.md), a non-standard binary protocol.
- **Physical layer**: A USB-to-serial adapter connects the [SEQ-Master server](../systems/seq-master-server.md) to the PLC.
- **Virtualization**: The connection is attached to the physical SEQ-Master server. The approach to virtualizing the server is described in [Virtualization of the SEQ-Master Server](../decisions/2026-07-15-seq-master-server-virtualization.md).

# Related

- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master Server](../systems/seq-master-server.md)
- [PLC System](../systems/plc-system.md)
- [SAP to SEQ-Master Interface](sap-to-seq-master.md)
- [SEQ-Master Virtualization Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md)

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
