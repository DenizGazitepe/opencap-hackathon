---
type: Risk
title: Interface Change Coordination
description: Risk record on the coordination of interface and PI/PO configuration changes.
tags: [ferrostahl, risk, transition, idoc, pi-po, edi]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
aliases: [risks/communication_breakdown_due_to_uncoordinated_changes.md, decisions/transition_to_new_service_provider.md, risks/uncoordinated-interface-changes.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The transition of SAP operations to 3C carries the risk of communication breakdowns. [Arjun Mehta](../people/arjun-mehta.md), the contact at the EDI provider, pointed out that if 3C changes the [IDoc interface](../systems/idoc-interface.md) or the [PI/PO configuration](../systems/pi-po-middleware.md) without informing the EDI provider, critical data flows could be disrupted.[^interview-2026-07-15-arjun-mehta]

# Impact

- Communication with [OEM customers](../glossary/oem-customers.md) could break.
- Data exchange and dependent business processes would be disrupted.

# Context

The move from ITSC Süd to 3C was being prepared at the time of the interviews. The EDI provider is connected to Ferrostahl through the [EDI connection](../systems/edi-connection.md), so changes to the integration components can affect it.

# Mitigation Ideas

- Establish a formal change management process that requires 3C to notify the EDI provider before changing integration interfaces or middleware configuration.
- Implement joint testing procedures between 3C and the EDI provider for all interface changes.

# Related

- [IT Service Provider Transition](../processes/it-service-provider-transition.md)
- [Stable IDoc Interface](../requirements/stable-idoc-interface.md)
- [IDoc Interface](../systems/idoc-interface.md)
- [PI/PO Middleware](../systems/pi-po-middleware.md)
- [EDI Connection](../systems/edi-connection.md)
- [Change Process](../processes/change-process.md)
- [Arjun Mehta](../people/arjun-mehta.md)

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
