---
type: Stakeholder Assessment
title: 'Stakeholder notes: Ralf Zimmermann'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Ralf Zimmermann
organization: customer
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Ralf Zimmermann (Information Security Officer), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-ralf-zimmermann]

# Assessment

- **Attitude toward 3C:** Concerned about 3C: he fears that 3C will not prioritize security and will postpone closing the open findings, which could lead to a failed TISAX re-audit and the loss of OEM customers.
- **Influence on decisions:** Documents and escalates the findings but has not been able to achieve corrective action; he appears to face organizational resistance.
- **Observed behavior:** Has documented multiple open findings and escalated them without success. A network segmentation proposal from Markus Schneider (VLANs and firewalls) was rejected because it was considered too expensive.

# Concerns and Personal Context

- He has documented that Dieter Grossmann holds de facto SAP_ALL rights on the production system (finding 23c); the situation has not been changed.
- The network segmentation finding (14b) is critical: not closing it before the TISAX re-audit in 18 months would mean losing the TISAX label and OEM customers.
- Wolfgang Krause holds the only, unshared admin access to SEQ-Master, so no one else can access the system if he is unavailable.
- Expects 3C to treat information security as a continuous process and to take his documentation seriously.
- Open findings in detail: [Information Security Audit Status](../risks/security-audit-status.md).

See also [Ralf Zimmermann](ralf-zimmermann.md).

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
