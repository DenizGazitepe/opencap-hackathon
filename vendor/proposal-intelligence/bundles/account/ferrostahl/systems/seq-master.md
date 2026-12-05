---
type: System
title: SEQ-Master
description: Custom-built system for real-time sequencing on the production line (the sequencer), including its technology stack, interfaces and operating environment.
tags: [ferrostahl, seq-master, sequencing, production, legacy]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-klaus-hartmann
    resource: /interviews/2026-07-15-klaus-hartmann.md
    title: 'Transition Interview: Klaus Hartmann'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-bernd-fischer
    resource: /interviews/2026-07-15-bernd-fischer.md
    title: 'Transition Interview: Bernd Fischer'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-15-juergen-beck
    resource: /interviews/2026-07-15-juergen-beck.md
    title: 'Transition Interview: Jürgen Beck'
  - id: interview-2026-07-15-lena-hofmann
    resource: /interviews/2026-07-15-lena-hofmann.md
    title: 'Transition Interview: Lena Hofmann'
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-16-stefan-bauer
    resource: /interviews/2026-07-16-stefan-bauer.md
    title: 'Transition Interview: Stefan Bauer'
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-mehmet-oeztuerk
    resource: /interviews/2026-07-15-mehmet-oeztuerk.md
    title: 'Transition Interview: Mehmet Öztürk'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

SEQ-Master is a custom-built legacy system for real-time sequencing on the production line. It was developed to fill a gap in standard SAP functionality, because the [SAP ERP system](sap-erp.md) cannot handle sequencing on its own, and it is embedded in daily operations. It is maintained by the external freelancer [Wolfgang Krause](../people/wolfgang-krause.md).[^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-klaus-hartmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-bernd-fischer][^interview-2026-07-15-aylin-demir][^interview-2026-07-15-melek-yilmaz][^interview-2026-07-15-juergen-beck][^interview-2026-07-15-lena-hofmann][^interview-2026-07-15-sabine-lehmann][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-16-stefan-bauer][^interview-2026-07-15-cemile-arslan]

# Technology

- **Programming language:** [Delphi](delphi.md)
- **Database:** [Btrieve (Pervasive SQL)](btrieve-database.md)
- **Server:** a dedicated physical Windows server in the Stuttgart data center; see [SEQ-Master Server](seq-master-server.md)

# Sequencing on the Production Line

On the shop floor, SEQ-Master is usually called "the sequencer". It delivers parts in the sequence required by production. When parts arrive in the wrong order, manual intervention is needed; see [Manual Re-Sorting of Parts](../processes/manual-re-sorting-of-parts.md).[^interview-2026-07-15-mehmet-oeztuerk][^interview-2026-07-16-stefan-bauer]

Issues with the sequencer are reported by [Mehmet Öztürk](../people/mehmet-oeztuerk.md) and forwarded to [Wolfgang Krause](../people/wolfgang-krause.md); see [Sequencer Issue Escalation](../processes/sequencer-issue-escalation.md) and the requirement [Reliable Sequencer Support](../requirements/reliable-sequencer-support.md).

# Interfaces

- **SAP:** SAP provides data through a flat file written every 15 seconds and through a custom binary protocol; see [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md).
- **PLC:** control commands go to the [PLC system](plc-system.md) on the production line; see [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md).
- **Financial processes:** feedback from SEQ-Master feeds quantity settlement and inventory accuracy; see [SEQ-Master to Financial Processes Interface](../integrations/seq-master-to-financial-processes.md).

# Data Protection

SEQ-Master processes manufacturing data and does not handle personal data in the strict sense, so it is assessed as unproblematic from a data protection perspective.

# Related

- Open requirements: [SEQ-Master Modernization](../requirements/seq-master-modernization.md), [SEQ-Master Change Integration](../requirements/seq-master-change-integration.md), [Password Rotation](../requirements/password-rotation.md)
- Support: [SEQ-Master Error Diagnosis](../processes/seq-master-error-diagnosis.md)
- Backup: [SEQ-Master Database Backup](../processes/seq-master-database-backup.md)
- Deputy arrangement: [SEQ-Master Deputy Arrangement](../processes/seq-master-deputy-arrangement.md)
- Shop floor: [PLC System](plc-system.md)

[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-klaus-hartmann]: Transition Interview: Klaus Hartmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-bernd-fischer]: Transition Interview: Bernd Fischer
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-15-juergen-beck]: Transition Interview: Jürgen Beck
[^interview-2026-07-15-lena-hofmann]: Transition Interview: Lena Hofmann
[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-16-stefan-bauer]: Transition Interview: Stefan Bauer
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-mehmet-oeztuerk]: Transition Interview: Mehmet Öztürk
