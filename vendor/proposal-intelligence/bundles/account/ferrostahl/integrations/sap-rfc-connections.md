---
type: Integration
title: SAP RFC Connections
description: Remote Function Call connections within the SAP landscape that are configured individually as Unicode or non-Unicode.
tags: [ferrostahl, sap, rfc, basis, configuration]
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

RFC (Remote Function Call) connections are integration links used within the SAP system landscape at Ferrostahl. They connect SAP systems and components so that functions can be called remotely.[^interview-2026-07-15-dieter-grossmann]

# Configuration

- Each connection is set explicitly to one of two character encoding types: `unicode` or `non-unicode`.
- The setting is configured manually, according to the requirements of the individual connection.
- The configuration is handled by Dieter Grossmann, the SAP Basis administrator, who determines the appropriate encoding for each connection.

# Related

- [SAP ERP (LogiCore)](../systems/sap-erp.md)
- [SAP Basis Knowledge Transfer](../processes/sap-basis-knowledge-transfer.md)
- [Dieter Grossmann](../people/dieter-grossmann.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
