---
type: Glossary Term
title: Flat File
description: File-based data exchange method used by the SAP to SEQ-Master interface, with a new file written every 15 seconds.
tags: [ferrostahl, seq-master, interface, file-exchange]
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
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Definition

A flat file is a plain file in which records are stored line by line without a database structure. As an exchange method, one system writes the file and another reads and parses it.[^interview-2026-07-15-cemile-arslan][^interview-2026-07-16-wolfgang-krause]

# Use at Ferrostahl

The [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) uses flat files:

- [SAP ERP (LogiCore)](../systems/sap-erp.md) writes a new flat file with sequence data every 15 seconds.
- [SEQ-Master](../systems/seq-master.md) actively polls for new files, then reads and parses them. It does not receive push notifications.

Replacing the method with a [REST](rest.md) based integration has been proposed (see [SEQ-Master Modernization](../requirements/seq-master-modernization.md)).

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
