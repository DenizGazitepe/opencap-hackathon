---
type: Interview Recap
title: 'Transition Interview: Wolfgang Krause'
description: Recap of the transition interview with Wolfgang Krause in July 2026.
tags: [ferrostahl, interview, transition, seq-master, legacy-systems]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-16_wolfgang_krause.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Wolfgang Krause, held on 2026-07-16. It covers the history, architecture and current state of the SEQ-Master system that he created for Ferrostahl. He explains that SEQ-Master was built in Delphi with a Btrieve database to handle real-time sequencing that standard SAP could not manage. The system polls a flat file from SAP every 15 seconds, processes the data and sends control commands to the PLC on the production line via a proprietary binary protocol.

Krause highlights several critical risks: there is no automated alerting for missing or corrupt files, there is no test environment, the server is a single non-virtualized Windows Server 2008 R2 with no failover, and hardware components such as the USB-serial adapter are failing. He expresses a desire to continue as a freelance consultant to ensure the system's survival, and he outlines immediate steps for 3C: securing and versioning the source code, setting up a virtualized test environment, and documenting the system.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Wolfgang Krause](../people/wolfgang-krause.md) - The creator and primary maintainer of SEQ-Master. He developed it in the early 2000s and possesses deep, undocumented knowledge of its operation and diagnostics. He wishes to continue as a freelance consultant. (T2)
* [Mehmet Öztürk](../people/mehmet-oeztuerk.md) - A shift leader (Mehmet) who calls Wolfgang Krause when errors occur on the production line, such as parts arriving in the wrong sequence. (T10)
* [Piotr Kowalski](../people/piotr-kowalski.md) - A person (Piotr) from Rechenwerk Stuttgart who has been warning about the lack of spare parts for the SEQ-Master server. (T20)
* [SEQ-Master](../systems/seq-master.md) - A custom-built system for real-time sequencing on the production line, developed to fill a gap in standard SAP functionality. Its core is written in Delphi, it uses a Btrieve database, and it communicates with SAP and the PLC system. (T2)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - The standard ERP system used by Ferrostahl. It was unable to handle the required sequencing, which led to the creation of SEQ-Master. It provides data to SEQ-Master by writing a flat file every 15 seconds. (T2)
* [Btrieve Database](../systems/btrieve-database.md) - The database system (Btrieve / Pervasive SQL) used by SEQ-Master, described as highly performant for its time. (T4)
* [PLC System](../systems/plc-system.md) - The programmable logic controller on the production line that receives control commands from SEQ-Master via a proprietary point-to-point protocol. (T6)
* [SEQ-Master Server](../systems/seq-master-server.md) - Windows Server 2008 R2 is the operating system of the single, non-virtualized server in the Stuttgart data center that runs SEQ-Master. (T18)
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) - SAP writes a flat file with sequence data every 15 seconds. A polling service on the SEQ-Master server reads and parses this file and writes the data into the Btrieve database. There is no acknowledgment or handshake mechanism between the two systems. (T6)
* [SEQ-Master to PLC Interface](../integrations/seq-master-to-plc.md) - SEQ-Master sends control commands to the PLC system on the production line using a proprietary point-to-point protocol over a USB-serial adapter. (T6)
* [SEQ-Master Error Diagnosis](../processes/seq-master-error-diagnosis.md) - When a sequence error occurs, the shift leader calls Wolfgang Krause, who uses self-built diagnostic tools to identify the problem. The process relies entirely on his personal knowledge. (T10)
* [Development of SEQ-Master](../decisions/2026-07-15-build-seq-master.md) - The decision was made in the early 2000s because standard SAP could not handle the required real-time sequencing on the production line. Delphi was chosen as the development language and Btrieve as the database because they were state of the art and performant at the time. (T2)
* [Test Environment for SEQ-Master](../decisions/2026-07-15-seq-master-test-environment.md) - A decision, or the lack of one, resulted in no test environment for SEQ-Master. All changes are made directly on the production system. (T18)
* [24/7 Production Uptime](../requirements/24-7-production-uptime.md) - The production line runs continuously, so the SEQ-Master system cannot be shut down for a rebuild; any modernization must happen while the system is live. (T16)
* [SEQ-Master Modernization](../requirements/seq-master-modernization.md) - To become future-proof, the architecture needs a fundamental redesign, including replacing Delphi, migrating Btrieve to a SQL database and switching communication to REST. (T16)
* [SEQ-Master Server Availability](../risks/seq-master-server-availability.md) - The server is a single, non-virtualized Windows Server 2008 R2 with no failover or cluster; if it fails, the entire production line stops (T18). There are no spare parts for the server, and the USB-serial adapter connecting to the PLC system is failing and held together with tape (T20).
* [SEQ-Master Source Code Management](../risks/seq-master-source-code-management.md) - The source code resides only on the production server without version control, and knowledge of which files are current exists only in Wolfgang Krause's head. (T22)
* [Alerting for Data Errors](../risks/data-error-alerting.md) - There is no automatic alarm if the flat file from SAP is missing or corrupt; the error is only noticed later on the production line. (T10)
* [Flat File](../glossary/flat-file.md) - A file format used by SAP to export sequence data every 15 seconds, which is then polled and parsed by SEQ-Master. (T6)
* [Proprietary Point-to-Point Protocol](../glossary/proprietary-point-to-point-protocol.md) - The non-standard, robust binary protocol used for communication between SEQ-Master and the PLC system. (T6)
