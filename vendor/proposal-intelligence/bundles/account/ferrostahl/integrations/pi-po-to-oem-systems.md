---
type: Integration
title: PI/PO to OEM Systems Interface
description: Integration point where processed messages are delivered from the PI/PO middleware to the systems of OEM customers.
tags: [ferrostahl, pi-po, oem, edi, certificates]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

This integration delivers processed messages from the [PI/PO middleware](../systems/pi-po-middleware.md) to the systems of the [OEM customers](../glossary/oem-customers.md). It is the outbound side of the communication with OEMs and enables data exchange between Ferrostahl's systems and external OEM platforms.[^interview-2026-07-15-arjun-mehta][^interview-2026-07-15-hans-juergen-vogel]

# Message Delivery

Depending on the requirements of the individual customer, messages are sent through one of two adapter types:

- **Classic EDI converter**: for customers that require traditional EDI-based message exchange (see [EDI Converter](../systems/edi-converter.md)).
- **Proprietary web service adapter**: for customers that require web-service-based integration (see [Web Service Adapter](../systems/webservice-adapter.md)).

# Dependencies

- **Certificates**: Communication relies on OEM-specific certificate configurations that have to be maintained (see [OEM Certificate Configuration](../requirements/oem-certificate-configuration.md) and [Certificate Renewal](../processes/certificate-renewal.md)).
- **Message formats**: Message exchange follows the formats each OEM defines, for example [DELFOR](../glossary/delfor.md) versions 3 and 4, [DELJIT](../glossary/deljit.md) and [INVOIC](../glossary/invoic.md) (see [OEM Message Formats](../requirements/oem-message-formats.md)).
- If certificate configurations or message formats are not maintained, communication with the affected OEM is disrupted. Arjun Mehta, contact at the EDI provider, described these dependencies.

# Related

- [SAP to PI/PO Interface](sap-to-pi-po.md)
- [EDI to SAP Interface](edi-to-sap.md)
- [OEM Mappings](../glossary/oem-mappings.md)

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
