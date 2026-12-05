---
type: Decision
title: CDS Views Development
description: Decision record on the CDS views development in the HANA migration.
tags: [ferrostahl, cds-views, hana, development]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-cemile-arslan
    resource: /interviews/2026-07-15-cemile-arslan.md
    title: 'Transition Interview: Cemile Arslan'
aliases: [decisions/decision_to_abandon_cds_views.md, decisions/2026-07-15-abandon-cds-views.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Decision

[Dieter Grossmann](../people/dieter-grossmann.md) decided that the broken [CDS views](../systems/cds-views.md) were not needed and told [Cemile Arslan](../people/cemile-arslan.md) to abandon them.[^interview-2026-07-15-cemile-arslan]

# Context

Cemile Arslan was working on CDS views in the context of the HANA migration (see [HANA Migration](../processes/hana-migration.md)). Part of these views were not working. The instruction to stop came from Dieter Grossmann. The interviews do not give the date of the decision.

# Consequences

- The half-finished work on the CDS views was left dormant and incomplete.
- Which views are functional and what remains to be done is not formally documented (see [Complete and Accurate Documentation](../requirements/complete-and-accurate-documentation.md) and [HANA Migration Technical Status](../risks/hana-migration-status-and-cds-views.md)).

# Parties

- **Decision maker:** Dieter Grossmann
- **Affected:** Cemile Arslan, who was instructed to abandon the work

[^interview-2026-07-15-cemile-arslan]: Transition Interview: Cemile Arslan
