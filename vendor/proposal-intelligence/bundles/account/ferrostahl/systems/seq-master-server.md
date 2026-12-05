---
type: System
title: SEQ-Master Server
description: The physical server in the Stuttgart data center that hosts SEQ-Master and controls production sequencing.
tags: [ferrostahl, seq-master, server, infrastructure, windows-server]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-lena-hofmann
    resource: /interviews/2026-07-15-lena-hofmann.md
    title: 'Transition Interview: Lena Hofmann'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

The SEQ-Master server is the machine on which the [SEQ-Master](seq-master.md) application runs. It controls production sequencing and is connected to the [PLC system](plc-system.md) on the production line.[^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-lena-hofmann][^interview-2026-07-16-wolfgang-krause]

# Technical Facts

- **Operating system:** Windows Server
- **Hardware:** a single physical machine (bare-metal installation), not virtualized
- **Location:** Stuttgart data center
- **Virtualization platform:** the server does not run on the [VMware vSphere Cluster](vmware-vsphere-cluster.md)
- **PLC connection:** via a USB-serial adapter dating from 2015; see [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md)
- **Backup:** see [SEQ-Master Database Backup](../processes/seq-master-database-backup.md)

# Related

- Requirement: [SEQ-Master Virtualization Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md)
- Operator: [Data Center and Hardware Operator](../glossary/data-center-operator.md)

[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-lena-hofmann]: Transition Interview: Lena Hofmann
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
