---
type: Interview Recap
title: 'Transition Interview: Ralf Zimmermann'
description: Recap of the transition interview with Ralf Zimmermann in July 2026.
tags: [ferrostahl, interview, transition, information-security, tisax]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_ralf_zimmermann.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Ralf Zimmermann, held on 2026-07-15. Ralf is the Information Security Officer at Ferrostahl. He discusses the current state of information security, highlighting several unresolved audit findings. The most critical issue is insufficient network segmentation between office IT and production IT, which poses a direct risk to production control and threatens the company's TISAX certification. Other open findings include a lack of password rotation for the SEQ-Master administrator account and excessive user privileges.

Zimmermann emphasizes that a proposed solution for network segmentation was rejected due to cost, and he is concerned that 3C may not prioritize closing these findings before the TISAX re-audit in 18 months. He also notes the absence of an identity and access management (IAM) system and a single point of failure regarding administrative access. His primary expectation is that 3C takes his documentation seriously and treats information security as a continuous process.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Ralf Zimmermann](../people/ralf-zimmermann.md) - Information Security Officer at Ferrostahl. He has documented multiple open security findings, escalated them without success, and is concerned that 3C will not prioritize security. (T2)
* [Markus Schneider](../people/markus-schneider.md) - The infrastructure manager who proposed a network segmentation solution that was rejected as too expensive. (T6)
* [Dieter Grossmann](../people/dieter-grossmann.md) - A user who has SAP_ALL-like privileges, which is an open audit finding. (T2)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Holds an unshared admin access to the SEQ-Master system, creating a single point of failure. (T10)
* [Ferrostahl](../profile/company-profile.md) - The company where Ralf Zimmermann works. Its office and production IT networks are insufficiently segmented. (T1)
* [SEQ-Master](../systems/seq-master.md) - A system with missing password rotation for its administrator access and no IAM, where a single admin holds exclusive access. The absence of an IAM system also contributes to access control issues. (T2, T10)
* [PLC System](../systems/plc-system.md) - Programmable logic controllers on the production line that are directly accessible from office notebooks due to poor network segmentation. (T4)
* [TISAX Re-Audit](../processes/tisax-re-audit.md) - A re-audit for the TISAX label scheduled in 18 months. Failure to close critical findings such as network segmentation would result in losing the label and OEM customers. (T4)
* [Network Segmentation](../requirements/network-segmentation.md) - Covers the proposed solution with VLANs and firewalls to separate office and production IT (T6), and the critical audit finding 14b, which requires separation between office IT and production IT to meet TISAX level "Very High" (T2).
* [Network Segmentation Proposal](../decisions/2026-07-15-network-segmentation-proposal.md) - The network segmentation proposal by Markus Schneider was rejected because it was considered too expensive. (T6)
* [Password Rotation](../requirements/password-rotation.md) - Open audit finding 17a: a missing process for rotating the SEQ-Master administrator password. (T2)
* [Privileged Access Review](../requirements/privileged-access-review.md) - Open audit finding 23c regarding excessive, SAP_ALL-like privileges held by Dieter Grossmann that need to be addressed. (T2)
* [TISAX Label Status](../risks/tisax-label-status.md) - If the critical network segmentation finding is not closed by the re-audit in 18 months, Ferrostahl would lose its TISAX label and its OEM customers (T4). There is also the risk that 3C postpones closing security findings, leading to a failed TISAX re-audit (T12).
* [SEQ-Master Knowledge and Access Arrangements](../risks/seq-master-knowledge-and-access.md) - Wolfgang Krause is the sole holder of the SEQ-Master admin access; if he is unavailable, no one can access the system. (T10)
* [TISAX](../glossary/tisax.md) - An information security standard for the automotive industry. Ferrostahl requires the label at level "Very High", which is endangered by the open findings. (T4)
* [OEM Customers](../glossary/oem-customers.md) - Original equipment manufacturer customers that Ferrostahl would lose if the TISAX label were revoked. (T4)
* [VLANs and Firewalls](../glossary/vlans-and-firewalls.md) - The technical components mentioned for implementing proper network segmentation. (T6)
* [Office IT to Production IT](../integrations/office-it-to-production-it.md) - A direct, unsegmented network path exists from office notebooks to the production line PLCs, representing a critical security vulnerability. (T4)
