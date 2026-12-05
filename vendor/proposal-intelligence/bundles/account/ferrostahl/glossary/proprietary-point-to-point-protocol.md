---
type: Glossary Term
title: Proprietary Point-to-Point Protocol
description: Non-standard binary protocol used for communication between SEQ-Master and the PLC system.
tags: [ferrostahl, seq-master, plc, protocol]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

A proprietary point-to-point protocol is a manufacturer- or project-specific communication protocol that connects exactly two endpoints and is not based on an open standard.[^interview-2026-07-16-wolfgang-krause]

# Use at Ferrostahl

[SEQ-Master](../systems/seq-master.md) uses a non-standard binary protocol of this kind to communicate with the PLC of the [PLC system](../systems/plc-system.md). It runs over a USB-serial adapter. See [SEQ-Master to PLC Connection](../integrations/seq-master-to-plc.md).

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
