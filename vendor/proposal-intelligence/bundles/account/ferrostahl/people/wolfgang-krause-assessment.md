---
type: Stakeholder Assessment
title: 'Stakeholder notes: Wolfgang Krause'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Wolfgang Krause
organization: freelancer
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
  - id: interview-2026-07-15-mehmet-oeztuerk
    resource: /interviews/2026-07-15-mehmet-oeztuerk.md
    title: 'Transition Interview: Mehmet Öztürk'
  - id: interview-2026-07-16-stefan-bauer
    resource: /interviews/2026-07-16-stefan-bauer.md
    title: 'Transition Interview: Stefan Bauer'
  - id: interview-2026-07-15-piotr-kowalski
    resource: /interviews/2026-07-15-piotr-kowalski.md
    title: 'Transition Interview: Piotr Kowalski'
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-klaus-hartmann
    resource: /interviews/2026-07-15-klaus-hartmann.md
    title: 'Transition Interview: Klaus Hartmann'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-bernd-fischer
    resource: /interviews/2026-07-15-bernd-fischer.md
    title: 'Transition Interview: Bernd Fischer'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Wolfgang Krause (SEQ-Master Developer and Maintainer (External Freelancer)), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-cemile-arslan][^interview-2026-07-15-mehmet-oeztuerk][^interview-2026-07-16-stefan-bauer][^interview-2026-07-15-piotr-kowalski][^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-klaus-hartmann][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-bernd-fischer][^interview-2026-07-15-aylin-demir][^interview-2026-07-15-sabine-lehmann][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-ralf-zimmermann]

# Assessment

- **Attitude toward 3C:** Wants to continue as a freelance consultant for SEQ-Master to ensure the survival of the system. He outlines immediate steps for 3C: secure and version the source code, set up a virtualized test environment and document the system.
- **Influence on decisions:** Very high: he is regarded as the sole expert on SEQ-Master and considered invaluable. Karl-Heinz Böhm suggests engaging him as a freelancer to secure his cooperation; Klaus Hartmann says he has to be contractually bound separately, with costs planned in the budget. Sevda Aksoy is considering a temporary six-month contract. His potential contract loss is seen as a risk, as the system could be left without support.
- **Observed behavior:** Friendly but vague about details, likely because he wishes to secure a freelance contract and fears becoming redundant if he shares everything (Sevda Aksoy). He thinks commercially. He claims that the PLC connection cannot be virtualized, although this has never been tested, and opposes virtualizing the server because of perceived performance impacts. Cemile Arslan reports that he defends the legacy interface (Delphi and Btrieve) as "robust" and thereby blocks modernization.

# Concerns and Personal Context

- There is no formal support arrangement: Aylin Demir calls him ad hoc when problems arise, and he is not always available.
- He does not maintain a test environment; all changes are made directly on the production system, which contributes to non-compliance with the QM processes (Sabine Lehmann).
- The source code resides only on the production server without version control.
- He sees several risks himself: no automated alerting for missing or corrupt files, a single non-virtualized Windows Server 2008 R2 server with no failover, and a failing USB-serial adapter.

# Knowledge and Dependencies

- Deep, undocumented knowledge of SEQ-Master operation and diagnostics; knowledge about which source files are current exists only in his head.
- Holds an unshared admin access to SEQ-Master, so that no one else can access the system if he is unavailable (Ralf Zimmermann).
- Single point of failure: his absence or unavailability poses a significant operational risk.
- One interview recap (Karl-Heinz Böhm) describes him as the sole SEQ-Master expert at ITSC Süd; this is incorrect – he is an external freelancer.
- He has no formal relationship with ITSC Süd.

# Working Practices

- He backs up the SEQ-Master database personally and manages these backups independently; the hardware operator has no oversight of them.
- Aylin Demir and Mehmet Öztürk call him directly when problems occur, and Stefan Bauer forwards sequencer-related issues to him; he helps via remote maintenance.
- He sees the architecture needing a fundamental redesign to become future-proof: replacing Delphi, migrating Btrieve to a SQL database and switching communication to REST. Because the production line runs continuously, SEQ-Master cannot be shut down for a rebuild, so any modernization has to happen while the system is live.

See also [Wolfgang Krause](wolfgang-krause.md).

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
[^interview-2026-07-15-mehmet-oeztuerk]: Transition Interview: Mehmet Öztürk
[^interview-2026-07-16-stefan-bauer]: Transition Interview: Stefan Bauer
[^interview-2026-07-15-piotr-kowalski]: Transition Interview: Piotr Kowalski
[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-klaus-hartmann]: Transition Interview: Klaus Hartmann
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-bernd-fischer]: Transition Interview: Bernd Fischer
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
