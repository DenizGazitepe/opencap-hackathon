---
type: Process
title: Manual DELJIT Sequence Check
description: Daily manual check of the sequence of DELJIT messages after the nightly batch run, using a custom report program.
tags: [ferrostahl, deljit, sequence-check, daily-operations]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Purpose

After the nightly batch run, the sequence of the processed DELJIT messages (just-in-time delivery calls from OEM customers) is verified manually. The check confirms that the messages were processed in the correct order.[^interview-2026-07-15-hans-juergen-vogel]

# Steps

1. The nightly batch run completes.
2. [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) runs a custom report program that lists the order of the DELJIT messages processed during the batch run.
3. He compares the result with the expected sequence.
4. If the sequence is incorrect, he corrects it manually.

# Roles and Systems

* **Performed by:** [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md).
* **Schedule:** daily, after the nightly batch has finished.
* **Tooling:** a custom report program; an informal, undocumented procedure.

# Related

* [DELJIT Channel](deljit-channel.md)
* [Batch Job Chain](batch-job-chain.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
