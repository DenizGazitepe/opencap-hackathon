---
type: Risk
title: OEM Mapping Logic Documentation
description: Risk record on the documentation of OEM-specific mapping logic.
tags: [ferrostahl, risk, oem-mappings, documentation, knowledge-transfer]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-priya-sharma
    resource: /interviews/2026-07-15-priya-sharma.md
    title: 'Transition Interview: Priya Sharma'
  - id: interview-2026-07-15-hans-juergen-vogel
    resource: /interviews/2026-07-15-hans-juergen-vogel.md
    title: 'Transition Interview: Hans-Jürgen Vogel'
aliases: [risks/undocumented_customer_specific_mappings.md, risks/undokumentierte_mapping_logik.md, risks/undocumented-oem-mapping-logic.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

The OEM-specific mappings have grown over many years without proper documentation, and no one fully understands why they are built the way they are ([Priya Sharma](../people/priya-sharma.md)). [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md) added that critical custom logic, in particular [Z-segments](../glossary/z-segment.md) (customer-specific extensions in data structures) and hidden error handling, is not formally documented.[^interview-2026-07-15-priya-sharma][^interview-2026-07-15-hans-juergen-vogel]

# Impact

- 3C inherits critical configurations without understanding their purpose or construction logic, which is a major handover risk.
- Onboarding of 3C takes more time and effort than necessary.
- Higher likelihood of errors during maintenance or enhancement.
- Dependency on tacit knowledge held by current personnel.

# Context

The mappings are part of the integration between SAP, PI/PO and the OEM systems. The decision not to document the mapping logic is recorded separately.

# Mitigation Ideas

- Conduct a systematic review to identify and document all Z-segments and custom error-handling logic.
- Integrate the documentation into the project knowledge wiki.
- Validate completeness through peer review or walkthroughs with the current maintainers.

# Additional Interview Notes

- The official PI/PO documentation is outdated and incomplete; Priya Sharma has started keeping personal, unofficial notes to fill the gaps.[^interview-2026-07-15-priya-sharma]

# Related

- [OEM Mappings](../glossary/oem-mappings.md)
- [Z-Segment](../glossary/z-segment.md)
- [Hidden Error Handling](../processes/hidden-error-handling.md)
- [Documentation of Custom Mapping Logic](../decisions/2026-07-15-mapping-documentation.md)
- [PI/PO Mapping Knowledge](pi-po-mapping-knowledge.md)
- [Complete and Accurate Documentation](../requirements/complete-and-accurate-documentation.md)
- [Priya Sharma](../people/priya-sharma.md)
- [Hans-Jürgen Vogel](../people/hans-juergen-vogel.md)

[^interview-2026-07-15-priya-sharma]: Transition Interview: Priya Sharma
[^interview-2026-07-15-hans-juergen-vogel]: Transition Interview: Hans-Jürgen Vogel
