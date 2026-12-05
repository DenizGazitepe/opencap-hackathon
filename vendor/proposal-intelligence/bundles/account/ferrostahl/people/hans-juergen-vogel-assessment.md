---
type: Stakeholder Assessment
title: 'Stakeholder notes: Hans-Jürgen Vogel'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Hans-Jürgen Vogel
organization: pi-po-partner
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
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Hans-Jürgen Vogel (Senior PI/PO Consultant at Integron Consulting, the PI/PO support partner), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-priya-sharma][^interview-2026-07-15-hans-juergen-vogel][^interview-2026-07-15-arjun-mehta]

# Assessment

- **Attitude toward 3C:** Cooperative toward 3C: he offers his own availability, under renegotiated terms, and advises 3C to map the landscape thoroughly and connect with the business departments.
- **Influence on decisions:** Very high technical influence on the middleware: he is the only person who understands the complex special cases. He suggests that the interviewer asks Thomas Wagner about his potential replacement.
- **Observed behavior:** Kept the knowledge to himself: he did not create separate documentation for the mapping logic and error-handling routines because he considered the logic self-explanatory within the tool. According to Priya Sharma he is reluctant to share knowledge with junior colleagues and often dismisses her questions. He performs critical manual checks even while on vacation. When he was on a three-week vacation an OEM mapping failed and Priya Sharma could not resolve it due to incomplete documentation and had to wait for his return.

# Concerns and Personal Context

- He admits that no one else, including Priya Sharma, fully understands the complexities.
- He describes Priya Sharma as diligent, but lacking the in-depth knowledge needed to handle the complex special cases.

# Knowledge and Dependencies

- Deep, undocumented knowledge of the system customizations, the Z-segments, the 10-15 hidden error-handling routines and the DELJIT timing issue between the SAP nightly batch and the DELJIT processing.
- His absence could lead to undetected failures; he is the single person who knows the location of all hidden error-handling routines.
- He has worked with Arjun Mehta of the EDI provider for years.

# Working Practices

- After the SAP nightly batch run he performs a manual daily check of the DELJIT message sequence with a report program and corrects the sequence if necessary (informal procedure, not documented).
- He handles a manual invoice number adjustment for an INVOIC cancellation case of one customer.
- Over the years he added an estimated 10-15 error-handling routines to mapping programs; they catch errors such as empty mandatory fields and log them, and they are not documented.

See also [Hans-Jürgen Vogel](hans-juergen-vogel.md).

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
