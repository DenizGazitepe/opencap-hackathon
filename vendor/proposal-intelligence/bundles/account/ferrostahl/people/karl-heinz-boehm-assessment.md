---
type: Stakeholder Assessment
title: 'Stakeholder notes: Karl-Heinz Böhm'
description: Assessment notes on a stakeholder involved in the IT transition.
tags: [ferrostahl, stakeholder, assessment, transition]
sensitivity: confidential
account: ferrostahl
person: Karl-Heinz Böhm
organization: 3c
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
  - id: interview-2026-07-16-stefan-bauer
    resource: /interviews/2026-07-16-stefan-bauer.md
    title: 'Transition Interview: Stefan Bauer'
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Confidential assessment notes on Karl-Heinz Böhm (Transition Engineer for Production Systems at 3C, formerly at ITSC Süd), compiled from the transition interviews of July 2026. They collect opinions, perceptions and personal context that are deliberately kept out of the neutral stakeholder profile.[^interview-2026-07-15-karl-heinz-boehm][^interview-2026-07-16-stefan-bauer]

# Assessment

- **Attitude toward 3C:** Works for 3C and contrasts the disciplined 3C culture, where actions are documented, tested and approved, with the lax, habit-driven culture at ITSC Süd. He positions himself as a willing and knowledgeable bridge between the old and the new provider.
- **Influence on decisions:** Informal influence through his SEQ-Master knowledge and his contacts at ITSC Süd. Bernd Fischer knows that he works for 3C but will not disclose it.
- **Observed behavior:** Open and offers help; asks that Sevda Aksoy call him. He served as an unofficial backup for SEQ-Master without any official contract or recognition and was considered a skilled resource.

# Concerns and Personal Context

- He sees SEQ-Master as a major risk for the transition because of its fragile file interface (no error handling or retries), an outdated non-virtualized Windows Server 2008 R2 without failover and knowledge concentrated in one person; he states the server must be virtualized before the final cut-over and the file interface fix must be prioritized.
- The transition is, in his view, realistic for standard systems, but risky for SEQ-Master because of personnel dependencies.
- The success of the transition depends on the cooperation of Dieter Grossmann and Wolfgang Krause; if either refuses to cooperate it will fail or become significantly more expensive. He suggests engaging Wolfgang Krause as a freelancer to secure his cooperation.
- He attributes the failed HANA migration to an incompetent consultant who delivered non-functional CDS views and a misconfigured test environment, combined with a lack of accountability at ITSC Süd.
- He says Piotr Kowalski has warned for years about the outdated server without any action, and that Dieter Grossmann's direct production changes are known and covered by Bernd Fischer.
- He points to untapped talent: Cemile Arslan should be pulled into the transition to assess the CDS views; three of five team members have already left.

# Knowledge and Dependencies

- Deep, undocumented knowledge of SEQ-Master and its dependencies; standard SAP operations are, in his view, documented and transferable, but the SAP batch logic must be fully understood before any change.
- At ITSC Süd he acted as an informal backup for Wolfgang Krause on SEQ-Master; the arrangement was requested by Thomas Wagner, and Wolfgang Krause trained him.
- He offers to act as a link between the old and the new service provider.
- He outlined a transition plan covering key individuals and technical fixes.

# Informal Network

- He is not on any official list at Ferrostahl; Stefan Bauer is a possible contact to reach him.
- He wants Transition Manager Sevda Aksoy to call him directly and says he can save her a lot of trouble.

See also [Karl-Heinz Böhm](karl-heinz-boehm.md).

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
[^interview-2026-07-16-stefan-bauer]: Transition Interview: Stefan Bauer
