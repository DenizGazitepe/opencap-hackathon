---
type: Decision
title: Delivery Monitoring Tools and Channels
description: Decision record on the tools and channels used to track delivery issues.
tags: [ferrostahl, delivery, excel, logistics, dennis-wolf]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-dennis-wolf
    resource: /interviews/2026-07-15-dennis-wolf.md
    title: 'Transition Interview: Dennis Wolf'
aliases: [decisions/decision_to_bypass_official_disposition_process.md, decisions/decision_to_use_personal_excel_over_sap.md, decisions/2026-07-15-informal-delivery-monitoring-practices.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

[Dennis Wolf](../people/dennis-wolf.md) made two decisions about how he handles delivery issues:[^interview-2026-07-15-dennis-wolf]

- **Direct contact instead of the official channel:** for urgent delivery issues he calls the warehouse or logistics directly and does not go through the official disposition channel.
- **Personal Excel spreadsheet instead of SAP:** he tracks delivery issues and their resolutions in his personal Excel spreadsheet and not in [SAP SD](../systems/sap-sd.md).

# Context

- The official disposition process was perceived as too slow for time-sensitive delivery issues. Direct contact was a faster way to resolve urgent matters, so speed was prioritized over procedural compliance.
- Dennis Wolf found working in Excel easier than entering data into SAP.
- Both practices are described in [Delivery Date Monitoring](../processes/delivery-date-monitoring.md) and [Delivery Issue Escalation](../processes/delivery-issue-escalation.md).

# Consequences

- **Knowledge silo:** operational information about delivery issues and their resolutions is held in a personal file that the broader team cannot access.
- **Business continuity:** this is a single point of failure. If Dennis Wolf is unavailable or the file is lost, the tracked knowledge is lost (see [Delivery Monitoring Knowledge](../risks/delivery-monitoring-knowledge.md)).

# Additional Interview Notes

- Dennis Wolf's assessment of delivery dates is based on his personal judgment (gut feeling); his Excel files are stored on his personal H: drive.[^interview-2026-07-15-dennis-wolf]

[^interview-2026-07-15-dennis-wolf]: Transition Interview: Dennis Wolf
