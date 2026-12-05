---
type: Stakeholder
title: Hans-Jürgen Vogel
description: Stakeholder profile of the senior PI/PO consultant at the PI/PO support partner who designed and maintains the Ferrostahl middleware architecture.
tags: [ferrostahl, stakeholder, pi-po, pi-po-partner, oem-mappings, middleware]
sensitivity: internal
account: ferrostahl
person: Hans-Jürgen Vogel
role: Senior PI/PO Consultant (PI/PO support partner)
organization: pi-po-partner
sources:
  - id: interview-2026-07-15-priya-sharma
    resource: /interviews/2026-07-15-priya-sharma.md
    title: 'Transition Interview: Priya Sharma'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Hans-Jürgen Vogel is a senior PI/PO consultant at the [PI/PO support partner](../glossary/pi-po-support-partner.md). He designed the middleware architecture that connects the Ferrostahl SAP system to its OEM customers and has maintained it since 2012.[^interview-2026-07-15-priya-sharma][^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-arjun-mehta]

# Role

Senior PI/PO consultant at the PI/PO support partner.

# Responsibilities

- Complex, OEM-specific PI/PO mappings and customer-specific requirements.
- Maintains the middleware that processes IDocs from SAP via the ALE layer in the Integration Builder and delivers messages to OEM customers via an EDI converter or a proprietary web service adapter.
- Supports different EDI formats (DELFOR, DELJIT, INVOIC) with customer-specific deviations, including a custom Z-segment in the IDoc structure for two customers' DELFOR processing.
- Checks the DELJIT message sequence after the SAP nightly batch run.
- Handles the INVOIC cancellation special case of one customer.
- Works together with junior consultant Priya Sharma of the PI/PO support partner and with Arjun Mehta of the EDI provider.

# Related

- [PI/PO Middleware](../systems/pi-po-middleware.md)
- [Integration Builder](../systems/integration-builder.md)
- [IDoc Structure](../systems/idoc-structure.md)
- [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md)
- [PI/PO to OEM Systems Interface](../integrations/pi-po-to-oem-systems.md)
- [DELFOR Processing](../processes/delfor-processing.md)
- [DELJIT Channel](../processes/deljit-channel.md)
- [INVOIC Cancellation Special Case](../processes/invoic-cancellation-special-case.md)
- [Manual DELJIT Sequence Check](../processes/manual-deljit-sequence-check.md)
- [Hidden Error Handling in Mapping Programs](../processes/hidden-error-handling.md)
- [OEM Message Formats](../requirements/oem-message-formats.md)
- [Arjun Mehta](arjun-mehta.md)
- [Priya Sharma](priya-sharma.md)
- [PI/PO Support Partner](../glossary/pi-po-support-partner.md)
- [Stakeholder notes: Hans-Jürgen Vogel](hans-juergen-vogel-assessment.md)

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
