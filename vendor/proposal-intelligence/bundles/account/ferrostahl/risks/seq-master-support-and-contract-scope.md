---
type: Risk
title: SEQ-Master Support and Contract Scope
description: Risk record on SEQ-Master support, change control and contractual scope.
tags: [ferrostahl, risk, seq-master, support, change-management]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-15-lena-hofmann
    resource: /interviews/2026-07-15-lena-hofmann.md
    title: 'Transition Interview: Lena Hofmann'
  - id: interview-2026-07-15-sabine-lehmann
    resource: /interviews/2026-07-15-sabine-lehmann.md
    title: 'Transition Interview: Sabine Lehmann'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
  - id: interview-2026-07-15-thomas-wagner
    resource: /interviews/2026-07-15-thomas-wagner.md
    title: 'Transition Interview: Thomas Wagner'
  - id: interview-2026-07-15-sevda-aksoy
    resource: /interviews/2026-07-15-sevda-aksoy.md
    title: 'Transition Interview: Sevda Aksoy'
  - id: interview-2026-07-15-aylin-demir
    resource: /interviews/2026-07-15-aylin-demir.md
    title: 'Transition Interview: Aylin Demir'
  - id: interview-2026-07-15-melek-yilmaz
    resource: /interviews/2026-07-15-melek-yilmaz.md
    title: 'Transition Interview: Melek Yılmaz'
  - id: interview-2026-07-16-stefan-bauer
    resource: /interviews/2026-07-16-stefan-bauer.md
    title: 'Transition Interview: Stefan Bauer'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

[SEQ-Master](../systems/seq-master.md) is widely recognized in the interviews as a major risk because of its outdated technology, missing documentation and the concentration of knowledge in one external person. The following points are not covered in detail by the other risk articles:[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-15-lena-hofmann][^interview-2026-07-15-sabine-lehmann][^interview-2026-07-15-ralf-zimmermann][^interview-2026-07-16-wolfgang-krause][^interview-2026-07-15-thomas-wagner][^interview-2026-07-15-sevda-aksoy][^interview-2026-07-15-aylin-demir][^interview-2026-07-15-melek-yilmaz][^interview-2026-07-16-stefan-bauer]

- **Outage response:** an outage of SEQ-Master results in hours of downtime before anyone reacts, even though the service level agreement requires short response times.
- **Daily operations:** incorrect sequence order is the biggest daily operational problem.
- **Compliance and process gaps:** the system is described as a "compliance disaster": there is no change process, no test environment and no documentation. Its integration into a formal change process is regarded as non-negotiable.
- **Contractual scope:** the system is maintained by [Wolfgang Krause](../people/wolfgang-krause.md) under a separate contract and is considered to lie outside the contractual scope of [ITSC Süd](../glossary/incumbent-it-service-provider.md).
- **Access control:** a single administrator holds exclusive access, there is no password rotation and no IAM system in place.
- **Backup:** [Karl-Heinz Böhm](../people/karl-heinz-boehm.md) served as an unofficial backup for Wolfgang Krause's knowledge.

# Impact

- Incorrect feedback from SEQ-Master affects quantity settlement and inventory accuracy, leads to erroneous postings and raises possible [GoBD](../glossary/gobd.md) compliance concerns.
- During the transition, SEQ-Master is a known risk topic.

# Mitigation Ideas

- Bind Wolfgang Krause contractually; this is seen as a necessary step.
- Integrate SEQ-Master into the formal change process.
- [Lena Hofmann](../people/lena-hofmann.md) wants to modernize the system, for example by building a cloud solution or virtualizing the existing server.

# Related

- [SEQ-Master Knowledge and Access Arrangements](seq-master-knowledge-and-access.md)
- [SEQ-Master Server Availability](seq-master-server-availability.md)
- [SEQ-Master Change Integration](../requirements/seq-master-change-integration.md)
- [Password Rotation](../requirements/password-rotation.md)
- [SEQ-Master Modernization](../requirements/seq-master-modernization.md)

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-15-lena-hofmann]: Transition Interview: Lena Hofmann
[^interview-2026-07-15-sabine-lehmann]: Transition Interview: Sabine Lehmann
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
[^interview-2026-07-15-thomas-wagner]: Transition Interview: Thomas Wagner
[^interview-2026-07-15-sevda-aksoy]: Transition Interview: Sevda Aksoy
[^interview-2026-07-15-aylin-demir]: Transition Interview: Aylin Demir
[^interview-2026-07-15-melek-yilmaz]: Transition Interview: Melek Yılmaz
[^interview-2026-07-16-stefan-bauer]: Transition Interview: Stefan Bauer
