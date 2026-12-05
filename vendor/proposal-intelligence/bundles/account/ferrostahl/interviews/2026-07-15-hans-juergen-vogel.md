---
type: Interview Recap
title: 'Transition Interview: Hans-Jürgen Vogel'
description: Recap of the transition interview with Hans-Jürgen Vogel in July 2026.
tags: [ferrostahl, interview, transition, pi-po, edi]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_hans_juergen_vogel.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Hans-Jürgen Vogel, held on 2026-07-15. Vogel is a PI/PO consultant at Integron Consulting. The interview covers the history and current state of the middleware architecture he designed for Ferrostahl 15 years ago.

The middleware connects Ferrostahl's SAP system to various OEM customers and handles different EDI formats such as DELFOR, DELJIT and INVOIC, including customer-specific deviations. Vogel describes the core architecture: SAP IDocs, the ALE layer and the PI/PO Integration Builder. A custom Z-segment is used for the DELFOR processing of two customers.

He reveals several critical, undocumented workarounds: a manual morning check for a DELJIT timing issue, a manual invoice number correction for one INVOIC case, and numerous hidden error-handling routines in the mapping programs. Vogel states that no one else, including the junior consultant Priya Sharma, fully understands these complexities, and that he often performs the critical checks even while on vacation.

He advises 3C to map the landscape thoroughly and to connect with the business departments. He also offers his own availability under renegotiated terms.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) - Senior PI/PO consultant at Integron Consulting who designed and has maintained Ferrostahl's middleware architecture for 15 years. He holds deep, undocumented knowledge of the system's customizations and personally performs critical manual checks. (T2)
* [Priya Sharma](../people/priya-sharma.md) - Junior consultant, described by Vogel as diligent but lacking the in-depth knowledge required to handle the system's complex special cases. (T10)
* [Thomas Wagner](../people/thomas-wagner.md) - Vogel suggests that the interviewer ask Wagner about Vogel's potential replacement, implying that Wagner has some responsibility or knowledge in that area. (T10)
* [Ferrostahl](../profile/company-profile.md) - The client company that engaged Integron Consulting to solve its OEM customer integration problem. Its SAP system generates the IDocs that the middleware processes. (T2)
* [SAP ERP (LogiCore)](../systems/sap-erp.md) - Backend system that generates IDocs and runs a nightly batch job. A timing issue between this batch job and the DELJIT processing can cause messages to arrive out of order. (T4)
* [PI/PO Middleware](../systems/pi-po-middleware.md) - Core middleware designed by Vogel. It receives IDocs from SAP via the ALE layer and processes them with the Integration Builder before sending them to OEM systems. (T4)
* [Integration Builder](../systems/integration-builder.md) - Component of the PI/PO middleware in which the mapping programs run. It holds the technical specifications of the mappings and is where Vogel's hidden error-handling routines reside. (T4)
* [EDI Converter](../systems/edi-converter.md) - Classic converter used as one of the output channels from the PI/PO middleware to deliver messages to OEM customers. (T4)
* [Web Service Adapter](../systems/webservice-adapter.md) - Proprietary adapter used as an alternative output channel from the PI/PO middleware for certain OEM customers. (T4)
* [IDoc Structure](../systems/idoc-structure.md) - Standard SAP data structure for electronic documents. A custom Z-segment was added for two customers, creating a dependency that could break the sequence logic if modified unknowingly. (T6)
* [DELFOR Processing](../processes/delfor-processing.md) - Processing of delivery forecast messages. For two customers it deviates from the standard because sequence-dependent additional fields must be processed using a custom Z-segment. (T4)
* [DELJIT Channel](../processes/deljit-channel.md) - Processing channel for just-in-time delivery schedules. It has a known timing problem with the SAP nightly batch, which requires a manual morning check by Vogel to ensure correct message sequencing. (T12)
* [INVOIC Cancellation Special Case](../processes/invoic-cancellation-special-case.md) - Special case in invoice processing for one customer, where a cancellation requires the invoice number to be adjusted manually. (T14)
* [Manual DELJIT Sequence Check](../processes/manual-deljit-sequence-check.md) - Manual daily check performed by Vogel with a custom report program to verify the sequence of DELJIT messages after the nightly batch run. If the sequence is wrong, he corrects it manually. (T12)
* [Hidden Error Handling](../processes/hidden-error-handling.md) - Unofficial error-handling routines that Vogel added to mapping programs over the years. They catch errors such as empty mandatory fields, log them, and prevent messages from silently disappearing into an error queue. He estimates 10-15 such routines; none is documented. (T16)
* [Use of a Z Segment for Sequence-Dependent Fields](../decisions/2026-07-15-use-z-segment-for-sequence-fields.md) - Decision to implement a custom Z-segment in the IDoc structure to handle the sequence-dependent fields of two customers' DELFOR processing, instead of a standard approach. (T6)
* [Documentation of Custom Mapping Logic](../decisions/2026-07-15-mapping-documentation.md) - Implicit decision not to create separate documentation for the custom mapping logic and error-handling routines; Vogel considered the logic self-explanatory within the tool and kept the knowledge to himself. (T8)
* [OEM Message Formats](../requirements/oem-message-formats.md) - Requirement to support different EDI formats (DELFOR, DELJIT, INVOIC) with customer-specific deviations, which was the original trigger for building the custom middleware (T2). It also covers the requirement of two customers to process sequence-dependent additional fields in DELFOR messages that the standard IDoc format does not provide for (T4).
* [PI/PO Mapping Knowledge](../risks/pi-po-mapping-knowledge.md) - Vogel is the only one who understands the complex special cases, performs the manual checks (even on vacation) and knows where all hidden error-handling routines are; his absence could lead to undetected failures. (T14)
* [OEM Mapping Logic Documentation](../risks/oem-mapping-logic-documentation.md) - Critical custom logic, including Z-segments and hidden error handling, is not formally documented, which would make it very difficult and time-consuming for 3C to understand and maintain the system. (T8)
* [DELJIT Processing Timing](../risks/deljit-processing-timing.md) - Known timing issue between the DELJIT processing and the SAP nightly batch that can cause messages to arrive out of order; it is currently mitigated only by Vogel's manual daily check. (T12)
* [Z-Segment](../glossary/z-segment.md) - Custom segment added to the standard SAP IDoc structure to carry additional, non-standard data fields needed for specific customer integrations. (T6)
* [ALE Layer](../glossary/ale-layer.md) - Application Link Enabling layer in SAP, used to transfer IDocs from the SAP system to the PI/PO middleware. (T4)
* [IDoc](../glossary/idoc.md) - Intermediate Document, a standard SAP data format for electronic data interchange. Ferrostahl's SAP system generates IDocs that the middleware processes. (T2)
* [DELFOR](../glossary/delfor.md) - EDI message type for delivery forecasts, one of the formats required by Ferrostahl's OEM customers. (T2)
* [DELJIT](../glossary/deljit.md) - EDI message type for just-in-time delivery schedules, one of the formats required by Ferrostahl's OEM customers. (T2)
* [INVOIC](../glossary/invoic.md) - EDI message type for invoices, one of the formats required by Ferrostahl's OEM customers. (T2)
* [OEM Customers](../glossary/oem-customers.md) - Original equipment manufacturer customers of Ferrostahl who require electronic data interchange in various formats. The entire middleware architecture was built to integrate with their diverse systems. (T2)
* [SAP to PI/PO Interface](../integrations/sap-to-pi-po.md) - Integration point where IDocs generated in SAP are passed to the PI/PO middleware via the ALE layer for processing. (T4)
* [PI/PO to OEM Systems Interface](../integrations/pi-po-to-oem-systems.md) - Integration point where processed messages are delivered from the PI/PO middleware to OEM customers, using either a classic EDI converter or a proprietary web service adapter depending on the customer. (T4)
