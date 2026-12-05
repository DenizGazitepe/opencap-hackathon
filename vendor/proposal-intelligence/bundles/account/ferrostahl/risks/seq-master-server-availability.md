---
type: Risk
title: SEQ-Master Server Availability
description: Risk record on the availability of the SEQ-Master server.
tags: [ferrostahl, risk, seq-master, availability, infrastructure]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
aliases: [risks/lack_of_spare_parts.md, risks/seq_master_server_failure.md, risks/seq_master_server_failure_risk.md, risks/single_point_of_failure_server.md, risks/seq-master-server-failure.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The SEQ-Master server is a single, non-virtualized Windows Server 2008 R2 instance with no failover or clustering mechanism. There is no replacement system and no contingency plan. The risk was raised independently by [Markus Schneider](../people/markus-schneider.md), [Piotr Kowalski](../people/piotr-kowalski.md) and [Wolfgang Krause](../people/wolfgang-krause.md).[^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-piotr-kowalski]

Two hardware aspects add to the picture, as described by Wolfgang Krause:

- There are no spare parts for the server.
- The USB-serial adapter that connects the server to the PLC system is physically failing and is temporarily held together with tape. According to Markus Schneider, the adapter model is no longer commercially available.

# Impact

- If the server fails, the entire production line stops immediately.
- There is no automated or manual failover capability and no standby hardware or system.
- No documented recovery or contingency plan exists.
- Connectivity between the server and the PLC system could be lost if the adapter fails, and downtime could be prolonged if the adapter or the server fails completely.

# Context

Piotr Kowalski described the current strategy as hoping that the server stays operational until the planned transition has been completed. No active mitigation measures are documented in the interviews.

# Mitigation Ideas

- Procure replacement USB-serial adapters and critical server components.
- Document hardware dependencies and establish a spare parts inventory.

# Related

- [SEQ-Master Server](../systems/seq-master-server.md)
- [SEQ-Master](../systems/seq-master.md)
- [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md)
- [Virtualization of the SEQ-Master Server](../decisions/2026-07-15-seq-master-server-virtualization.md)
- [SEQ-Master Virtualization Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md)
- [24/7 Production Uptime](../requirements/24-7-production-uptime.md)

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
