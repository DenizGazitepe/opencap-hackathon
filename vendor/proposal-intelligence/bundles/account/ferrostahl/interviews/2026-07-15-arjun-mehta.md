---
type: Interview Recap
title: 'Transition Interview: Arjun Mehta'
description: Recap of the transition interview with Arjun Mehta in July 2026.
tags: [ferrostahl, interview, transition, edi, oem-communication]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_arjun_mehta.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is a recap of the transition interview with Arjun Mehta, held on 2026-07-15. Mehta is the EDI provider contact; the interview covers the structure and stability of the EDI connection at Ferrostahl. He explains that the EDI connection uses standard protocols (OFTP2, AS2) and runs independently of the SAP service provider, relying on a stable IDoc interface. He warns that the main transition risk arises if 3C changes the IDoc interface or the PI/PO configuration without coordination, which could break communication with OEMs because of their specific certificate requirements.

Mehta highlights his long-standing collaboration with PI/PO specialist Hans-Jürgen Vogel and notes the complexity of the customer-specific mappings and OEM requirements that 3C will have to learn. He advises 3C not to worry about the EDI part, but to make sure that the PI/PO middleware and the IDoc structures are not changed without consultation, and to read the documentation provided. Finally, he shares experience-based knowledge about the varying OEM message format requirements (e.g. DELFOR versions) and the critical need to renew certificates in time to avoid communication outages.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Arjun Mehta](../people/arjun-mehta.md) - EDI provider contact who describes the EDI connection setup, the transition risks and the collaboration with Hans-Jürgen Vogel. (T1)
* [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) - Experienced PI/PO specialist from Integron Consulting who has worked with Arjun Mehta for years and understands customer-specific mappings and OEM requirements. (T6)
* [EDI Connection](../systems/edi-connection.md) - Uses the standard protocols OFTP2 and AS2, runs independently of the SAP service provider and is fully documented. (T2)
* [ITSC Süd](../glossary/incumbent-it-service-provider.md) - The SAP service provider responsible for the SAP side; the EDI connection operates independently of it, but changes to the IDoc interface by the successor provider could cause issues. (T2)
* [PI/PO Middleware](../systems/pi-po-middleware.md) - SAP middleware that handles IDoc mappings; changes to its configuration without coordination could break communication with OEMs. (T4)
* [IDoc Interface](../systems/idoc-interface.md) - The SAP interface that must remain stable for EDI communication; complex mappings exist on the SAP side that 3C must learn. (T2)
* [OEM Customers](../glossary/oem-customers.md) - Have specific certificate configurations and varying message format requirements (e.g. DELFOR versions 3 and 4). (T4)
* [Certificate Renewal](../processes/certificate-renewal.md) - Must be planned in good time; an expired certificate can paralyze all communication. (T10)
* [Interface Change Coordination](../risks/interface-change-coordination.md) - The transition to 3C carries the risk of communication breakdowns if the IDoc interface or the PI/PO configuration is changed without informing the EDI provider; communication with OEMs could break. (T4)
* [Stable IDoc Interface](../requirements/stable-idoc-interface.md) - The IDoc interface on the SAP side must remain stable to avoid problems with the EDI connection. (T2)
* [OEM Certificate Configuration](../requirements/oem-certificate-configuration.md) - OEMs expect specific certificate configurations; not adhering to them can cause connection dropouts. (T4)
* [OEM Message Formats](../requirements/oem-message-formats.md) - Different OEMs require different message format versions, such as DELFOR version 3 or version 4. (T10)
* [OEM Communication Certificates](../risks/oem-certificate-expiry.md) - An expired certificate can paralyze the entire communication, which is why renewals need to be planned in time. (T10)
* [OFTP2](../glossary/oftp2.md) - Standard protocol used in the EDI connection at Ferrostahl. (T2)
* [AS2](../glossary/as2.md) - Standard protocol used in the EDI connection at Ferrostahl. (T2)
* [DELFOR](../glossary/delfor.md) - Message format used by OEMs; different OEMs require different versions (3 and 4). (T10)
* [IDoc](../glossary/idoc.md) - SAP document format for data exchange; the IDoc interface and its mappings are critical for EDI communication. (T2)
* [EDI to SAP Integration](../integrations/edi-to-sap.md) - The EDI connection runs independently but relies on a stable IDoc interface on the SAP side; changes to PI/PO or IDoc structures can disrupt this integration. (T2)
* [PI/PO to OEM Systems Integration](../integrations/pi-po-to-oem-systems.md) - Communication with OEMs depends on specific certificate configurations and message formats; disruptions occur if these are not maintained. (T4)
