---
type: Integration
title: EDI to SAP Interface
description: Interface that connects the EDI connection for electronic data interchange with the SAP system through IDocs.
tags: [ferrostahl, edi, sap, idoc, pi-po]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Overview

The EDI to SAP interface enables electronic data interchange (EDI) with the SAP system. The [EDI connection](../systems/edi-connection.md) runs as an independent connection and is not operated by the [incumbent IT service provider](../glossary/incumbent-it-service-provider.md) that runs SAP; it uses transport protocols such as [AS2](../glossary/as2.md) and [OFTP2](../glossary/oftp2.md).[^interview-2026-07-15-arjun-mehta]

# Dependencies

- **SAP IDoc interface**: The integration relies on a stable [IDoc](../glossary/idoc.md) interface on the SAP side. Changes to IDoc structures affect the EDI connection (see [IDoc Interface](../systems/idoc-interface.md) and [Stable IDoc Interface](../requirements/stable-idoc-interface.md)).
- **SAP PI/PO**: Changes to the [PI/PO middleware](../systems/pi-po-middleware.md) layer likewise affect this interface.

Changes to IDoc structures or to the PI/PO layer therefore have to be coordinated with the EDI provider side, whose contact for this topic is Arjun Mehta.

# Related

- [EDI Converter](../systems/edi-converter.md)
- [SAP to PI/PO Interface](sap-to-pi-po.md)
- [PI/PO to OEM Systems Interface](pi-po-to-oem-systems.md)
- [Incumbent IT Service Provider](../glossary/incumbent-it-service-provider.md)

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
