---
type: Process
title: INVOIC Cancellation Special Case
description: Special case in invoice processing for one customer, where the invoice number is adjusted manually when an invoice is cancelled.
tags: [ferrostahl, invoic, edi, invoicing]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Purpose

The INVOIC cancellation special case is an exception in the processing of [INVOIC](../glossary/invoic.md) invoice messages. It applies to a single customer. It was described by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md).[^interview-2026-07-15-hans-juergen-vogel]

# Description

- **Trigger:** an invoice for this customer is cancelled.
- **Action:** the invoice number is adjusted manually.

# Roles and Systems

- **Contact:** [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)
- **Systems:** [PI/PO Middleware](../systems/pi-po-middleware.md) for message processing.

# Related

- [Invoice Verification](invoice-verification.md)
- [OEM Message Formats](../requirements/oem-message-formats.md)

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
