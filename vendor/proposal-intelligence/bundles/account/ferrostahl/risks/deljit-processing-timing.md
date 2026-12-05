---
type: Risk
title: DELJIT Processing Timing
description: Risk record on the timing of DELJIT message processing.
tags: [ferrostahl, deljit, sap, batch-processing]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
aliases: [risks/timing_problem_deljit.md, risks/deljit-timing-problem.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description
A timing mismatch between the DELJIT processing and the SAP nightly batch run can cause messages to arrive out of order. The issue is known. At present it is addressed only by a manual daily check performed by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md); no automated safeguard exists and the control relies entirely on manual inspection.[^interview-2026-07-15-hans-juergen-vogel]

# Impact
Messages may be processed or delivered out of their intended sequence.

# Context
The manual check is described in [Manual DELJIT Sequence Check](../processes/manual-deljit-sequence-check.md). Because the check is performed by a single person, the risk also relates to [PI/PO Mapping Knowledge](pi-po-mapping-knowledge.md).

# Related
* [DELJIT Channel](../processes/deljit-channel.md)
* [Batch Job Chain](../processes/batch-job-chain.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
