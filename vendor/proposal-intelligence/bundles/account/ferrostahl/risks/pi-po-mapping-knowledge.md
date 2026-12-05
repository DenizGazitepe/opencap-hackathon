---
type: Risk
title: PI/PO Mapping Knowledge
description: Risk record on knowledge about OEM mappings and error handling in PI/PO.
tags: [ferrostahl, key-person, oem-mapping, knowledge-transfer]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-priya-sharma
    resource: /interviews/2026-07-15-priya-sharma.md
    title: 'Transition Interview: Priya Sharma'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
aliases: [processes/oem_mapping_failure_incident.md, risks/abhaengigkeit_von_hans_juergen_vogel.md, risks/knowledge_transfer_reluctance.md, risks/key-person-dependency-vogel.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description
[Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) holds unique, undocumented knowledge about the complex OEM mappings and special cases of the message processing. Specifically:[^interview-2026-07-15-priya-sharma][^interview-2026-07-15-hans-juergen-vogel]

* He is the only person who understands the complex special cases.
* He performs manual checks, even while on vacation.
* He alone knows where all hidden error-handling routines are located.
* According to [Priya Sharma](../people/priya-sharma.md), he is reluctant to share his deep knowledge of the complex mappings and often dismisses her questions.

No documented fallback or knowledge transfer mechanism is mentioned. The risk affects the transition to 3C.

# Impact
* If Hans-Jürgen Vogel is unavailable (illness, vacation, departure), system failures may go undetected.
* The undocumented state of the mappings makes failures hard to resolve without him.
* The reluctance to share knowledge creates a single point of failure and jeopardizes the transition to 3C.

# Context
An incident during Hans-Jürgen Vogel's three-week vacation illustrates the dependency. An OEM mapping failed in the production system. Priya Sharma tried to resolve it but could not, because the mappings are highly complex and undocumented and the knowledge was held exclusively by Vogel. A temporary workaround limited the immediate impact; the full resolution had to wait until he returned from vacation.

# Related
* [OEM Mapping Logic Documentation](oem-mapping-logic-documentation.md)
* [Hidden Error Handling](../processes/hidden-error-handling.md)
* [DELJIT Processing Timing](deljit-processing-timing.md)
* [Documentation of Custom Mapping Logic](../decisions/2026-07-15-mapping-documentation.md)
* [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
