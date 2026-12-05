---
type: System
title: Enqueue Server
description: The SAP component that manages lock entries within the system landscape.
tags: [ferrostahl, sap, enqueue-server, locks]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

The enqueue server is the SAP component that manages lock entries. Processes request locks on data objects from it so that concurrent changes do not conflict.[^interview-2026-07-15-dieter-grossmann]

# Known Incident

A production outage occurred when a batch run hung because a user exit in an old Z program did not release a lock entry; other processes then could not acquire the locks they needed. Details are in [Z Programs and User Exits](z-programs-and-user-exits.md).

# Related

- [SAP ERP (LogiCore)](sap-erp.md)
- [Batch Job Chain](../processes/batch-job-chain.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
