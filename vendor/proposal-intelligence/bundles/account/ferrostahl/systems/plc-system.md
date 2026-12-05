---
type: System
title: PLC System
description: The programmable logic controllers on the production line that receive control commands from SEQ-Master.
tags: [ferrostahl, plc, shop-floor, production, seq-master]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

The PLC system consists of the programmable logic controllers (PLC) on the production line. They receive control commands from [SEQ-Master](seq-master.md) and also appear as an interface connected to the [SEQ-Master server](seq-master-server.md).[^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-15-piotr-kowalski]

# Communication

- **Protocol:** [proprietary point-to-point protocol](../glossary/proprietary-point-to-point-protocol.md)
- **Connected to:** SEQ-Master; see [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md)

# Network

The controllers are part of the production network, which is to be separated from the office network in line with TISAX; see [Office IT to Production IT Interface](../integrations/office-it-to-production-it.md) and [Network Segmentation](../requirements/network-segmentation.md).

# Related

- [SEQ-Master](seq-master.md)

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
