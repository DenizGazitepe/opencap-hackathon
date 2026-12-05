---
type: Glossary Term
title: OEM Customers
description: Original equipment manufacturer customers of Ferrostahl that require electronic data interchange in various formats and with specific certificates.
tags: [ferrostahl, oem, edi, customers]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

OEM (original equipment manufacturer) customers are the manufacturers that Ferrostahl supplies. They form a key customer segment for the company.[^interview-2026-07-15-arjun-mehta][^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-15-hans-juergen-vogel]

# Use at Ferrostahl

- **EDI requirements**: OEM customers demand electronic data interchange (EDI) in several formats. Different OEMs require different message formats, for example [DELFOR](delfor.md) versions 3 and 4, [DELJIT](deljit.md) and [INVOIC](invoic.md). See [OEM Message Formats](../requirements/oem-message-formats.md).
- **Certificates**: Each OEM requires specific certificate configurations for secure communication (see [OEM Certificate Configuration](../requirements/oem-certificate-configuration.md)).
- **Architecture**: The diversity of the OEM customers' systems was the main reason for building the middleware architecture ([PI/PO middleware](../systems/pi-po-middleware.md)). Messages reach the customers through the [PI/PO to OEM Systems Interface](../integrations/pi-po-to-oem-systems.md).
- **TISAX**: Maintaining the [TISAX](tisax.md) label is tied to the business relationship with this customer group.

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
