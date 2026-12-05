---
type: Stakeholder Assessment
title: 'Stakeholder notes: Dieter Grossmann'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Dieter Grossmann
organization: incumbent-provider
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-klaus-hartmann
    resource: /interviews/2026-07-15-klaus-hartmann.md
    title: 'Transition Interview: Klaus Hartmann'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-bernd-fischer
    resource: /interviews/2026-07-15-bernd-fischer.md
    title: 'Transition Interview: Bernd Fischer'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Dieter Grossmann (SAP Basis Administrator at ITSC Süd, the incumbent IT service provider), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-dieter-grossmann][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-klaus-hartmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-bernd-fischer][^interview-2026-07-15-melek-yilmaz][^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-sabine-lehmann][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-ralf-zimmermann]

# Assessment

- **Attitude toward 3C:** Resistant to the transition: he reportedly feels sidelined and rejects the technically inexperienced Transition Manager Sevda Aksoy, for whom collaboration is impossible because she has no SAP knowledge despite her process-oriented approach (ITIL, milestone plans). He says that only specific, technically deep questions (for example about rdisp/wp_no_vb) would demonstrate competence and trigger his willingness to share knowledge.
- **Influence on decisions:** Considered a critical path for the transition and a central knowledge holder; his premature departure is seen as the greatest risk (Thomas Wagner). Sevda Aksoy is considering escalating to IT leader Thomas Wagner, who has known him for years, to exert hierarchical influence. Klaus Hartmann's view is that knowledge transfer is part of the tender.
- **Observed behavior:** Makes changes directly on the production system without change management and without the documented test; this is known to Bernd Fischer, who covers for him, and to Thomas Wagner, who does not intervene. The practice is tolerated because he is considered irreplaceable. He refuses to share his knowledge and deflects requests with comments such as "it's in the SAP handbook". He blocks the adoption of new technologies such as cloud and HANA and told Cemile Arslan to abandon the broken CDS views rather than fix them.

# Concerns and Personal Context

- He holds de facto SAP_ALL rights on the production system, which Ralf Zimmermann has documented as an open audit finding; it has not been remedied because the system is perceived to depend on his access.
- He expresses frustration with management's lack of technical understanding and with the failure to facilitate proper knowledge transfer; ITSC Süd has not responded to his requests to train a successor.
- He is expected to retire in approximately two years; he states that his expertise is not documented and will be lost when he retires.
- He describes the external consultant of the HANA migration as a total failure and says the younger team around Cemile Arslan wants to move everything to the cloud but lacks an understanding of basics such as lock entries.
- According to Thomas Wagner, Klaus Hartmann does not concern himself with Dieter Grossmann's personal situation.

# Knowledge and Dependencies

- Extensive undocumented knowledge of custom configurations, historical problems, workarounds, custom scripts, parameter tuning and historical bug fixes; it exists only in his head.
- Together with Melek Yılmaz he is one of the two people who know the transaction used for the manual release of stuck payment items.
- He cites a two-hour production outage as an example of his knowledge: a batch run hung because a user-exit in a 12-year-old Z-program failed to release a lock entry on a table that no longer exists.
- He has more than 22 years of experience with the Ferrostahl SAP landscape and is regarded as the central technical contact for it.
- He considers the batch job chain the heart of the system and the first thing 3C should examine.

# Working Practices

- He manually increased the Oracle undo tablespace (120 GB instead of the standard 30 GB) to prevent ORA-01555 errors.
- He configures RFC connections manually as "unicode" or "non-unicode" depending on requirements.
- Together with Melek Yılmaz he developed an informal procedure for manually releasing stuck intercompany payment items (see [Manual Release of Stuck Payment Items](../processes/manual-release-of-stuck-payment-items.md)).

See also [Dieter Grossmann](dieter-grossmann.md).

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-klaus-hartmann]: Transition Interview: Klaus Hartmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-bernd-fischer]: Transition Interview: Bernd Fischer
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
