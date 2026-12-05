---
type: Requirement
title: OEM Message Formats
description: Requirement to support OEM-specific versions and customer-specific deviations of the EDI message formats DELFOR, DELJIT and INVOIC, including sequence-dependent additional fields.
tags: [ferrostahl, oem, edi, delfor, message-formats]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

The systems have to support the electronic data interchange (EDI) message formats of the [OEM customers](../glossary/oem-customers.md), including customer-specific deviations from the standard. The following formats are in use:[^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-arjun-mehta]

- [DELFOR](../glossary/delfor.md) (delivery forecast)
- [DELJIT](../glossary/deljit.md) (just-in-time delivery call-off)
- [INVOIC](../glossary/invoic.md) (invoice)

Different OEMs require different versions of a format, for example DELFOR version 3 or DELFOR version 4.

# Rationale

Each format can require customer-specific deviations. This was the original trigger for building a custom middleware instead of using off-the-shelf EDI software.

# Sequence-Dependent Additional Fields

Two customers need sequence-dependent additional fields in DELFOR messages. These fields are not provided for in the standard [IDoc](../glossary/idoc.md) format, so the IDoc processing has to be extended with a customer-specific adaptation (see [IDoc Structure](../systems/idoc-structure.md) and [Z Segment](../glossary/z-segment.md)). The two customers are not named in the interviews.

# Raised By

- [Arjun Mehta](../people/arjun-mehta.md), EDI provider contact, described the format versions in a technical interview on 2026-07-15.
- [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) described the customer-specific deviations and the sequence-dependent fields.

[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
