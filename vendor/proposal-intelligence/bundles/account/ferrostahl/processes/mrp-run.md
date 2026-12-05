---
type: Process
title: MRP Run
description: Nightly material requirements planning run in SAP whose results production depends on each morning.
tags: [ferrostahl, mrp, planning, nightly-batch]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-andreas-richter
    resource: /interviews/2026-07-15-andreas-richter.md
    title: 'Transition Interview: Andreas Richter'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Purpose

The MRP (material requirements planning) run is executed every night. It determines which materials are needed and when, and production depends on its timely completion.[^interview-2026-07-15-andreas-richter]

# Description

* **Schedule:** runs nightly.
* **Typical completion:** usually finished by 6 AM.
* **Observed behavior:** the run sometimes finishes only around 8 AM, in which case production waits for the result.
* The material requirements planning activities in [production planning and control](production-planning-and-control.md) depend on the output of this run.

# Roles and Systems

* **Business contact:** [Andreas Richter](../people/andreas-richter.md), production control.
* **System:** [SAP ERP (LogiCore)](../systems/sap-erp.md).

# Related

* [Production Planning and Control](production-planning-and-control.md)
* [Batch Job Chain](batch-job-chain.md)

[^interview-2026-07-15-andreas-richter]: Transition Interview: Andreas Richter
