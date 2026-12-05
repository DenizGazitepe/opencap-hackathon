---
type: System
title: IDoc Interface
description: The SAP interface through which IDocs are provided for EDI communication with external partners.
tags: [ferrostahl, idoc, edi, interface, sap]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

The IDoc interface is the SAP interface used for EDI (electronic data interchange) communication with external partners. [IDocs](../glossary/idoc.md) are generated in the [SAP ERP system](sap-erp.md) and handed over via the ALE layer to the [PI/PO middleware](pi-po-middleware.md).[^interview-2026-07-15-arjun-mehta]

# Characteristics

- The interface has to remain stable so that existing EDI communication flows keep working; see [Stable IDoc Interface](../requirements/stable-idoc-interface.md).
- Complex mapping logic exists on the SAP side of the interface. 3C will need to learn these mappings when it takes over.
- The structure of the exchanged documents is described in [IDoc Structure](idoc-structure.md).

# Related

- [EDI Connection](edi-connection.md)
- [EDI to SAP Interface](../integrations/edi-to-sap.md)
- [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md)

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
