---
type: System
title: PI/PO Middleware
description: The SAP Process Integration/Process Orchestration middleware that transfers IDocs from SAP to OEM customer systems.
tags: [ferrostahl, pi-po, middleware, idoc, oem]
sensitivity: internal
account: ferrostahl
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

# Overview

The PI/PO middleware (SAP Process Integration/Process Orchestration) is the central middleware for communication between SAP and the systems of [OEM customers](../glossary/oem-customers.md). It receives IDocs from SAP via the ALE layer, processes them with the [Integration Builder](integration-builder.md) and forwards them to the appropriate OEM systems. It was designed by [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md); support is provided by the [PI/PO support partner](../glossary/pi-po-support-partner.md).[^interview-2026-07-15-priya-sharma][^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-arjun-mehta]

# Responsibilities

- Receive IDocs from SAP through the ALE layer
- Execute IDoc mappings and transformations in the Integration Builder
- Route the processed messages to OEM systems via the [EDI converter](edi-converter.md) or the [webservice adapter](webservice-adapter.md)
- Hold the communication configuration for external partners

# Contents

The landscape contains standard mappings and complex, customer-specific mappings. Changes to the configuration or to the mappings affect communication with OEM systems.

# Related

- [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md)
- [PI/PO to OEM Systems Interface](../integrations/pi-po-to-oem-systems.md)
- [PI/PO Documentation](../processes/pi-po-documentation.md)
- [PI/PO Support Transition](../processes/pi-po-support-transition.md)
- [Stable IDoc Interface](../requirements/stable-idoc-interface.md)

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
