---
type: Interview Recap
title: 'Transition Interview: Cemile Arslan'
description: Recap of the transition interview with Cemile Arslan in July 2026.
tags: [ferrostahl, interview, transition, hana, seq-master]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_cemile_arslan.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is a recap of the transition interview with Cemile Arslan, held on 2026-07-15. Arslan is a developer at ITSC Süd and expresses deep frustration with her current role. Officially hired for HANA development, she is instead relegated to ticket processing and minor support tasks. A previous HANA migration project failed after an external consultant delivered half-broken CDS views and then left; colleague Dieter Grossmann subsequently ordered the work to be abandoned.

Arslan describes a toxic environment in which Grossmann bypasses change processes with impunity, her attempts to raise concerns were shut down, and management ignores the technical staff. She holds critical, undocumented knowledge about which CDS views are functional and hopes that 3C will offer her a genuine development role, specifically mentioning the modernization of the outdated SEQ-Master interface. She feels invisible to transition manager Sevda Aksoy and is ready to leave for a real opportunity.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Cemile Arslan](../people/cemile-arslan.md) - Developer at ITSC Süd, officially responsible for HANA development but actually doing ticket processing and support. She is frustrated, holds critical knowledge about the state of the failed CDS views and is willing to leave for a genuine development role with 3C. (T2)
* [Dieter Grossmann](../people/dieter-grossmann.md) - Skilled technician at ITSC Süd who, according to Arslan, blocks new technologies such as cloud and HANA, makes unauthorized changes directly on production and told her to abandon the broken CDS views. He is considered irreplaceable, so his process violations are tolerated. (T8)
* [Thomas Wagner](../people/thomas-wagner.md) - Decision-maker at ITSC Süd who is aware of Dieter Grossmann's non-standard practices but does not intervene. Sevda Aksoy speaks with him. (T10)
* [Bernd Fischer](../people/bernd-fischer.md) - Another person at ITSC Süd who is aware of Dieter Grossmann's direct production changes but remains silent. (T10)
* [Sevda Aksoy](../people/sevda-aksoy.md) - Transition manager who has never spoken to Cemile Arslan and only communicates with decision-makers such as Thomas Wagner and Klaus Hartmann, ignoring the technical staff who do the actual work. (T16)
* [Klaus Hartmann](../people/klaus-hartmann.md) - Decision-maker with whom transition manager Sevda Aksoy communicates. (T16)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Defends the legacy SEQ-Master interface built with Delphi and Btrieve as "robust", blocking modernization efforts. (T20)
* [Sabine Lehmann](../people/sabine-lehmann.md) - Colleague of Cemile Arslan who works with the system daily and has practical knowledge that management ignores. (T18)
* [Mehmet Öztürk](../people/mehmet-oeztuerk.md) - Colleague of Cemile Arslan who works with the system daily and has practical knowledge that management ignores. (T18)
* [SAP HANA](../systems/sap-hana.md) - Database platform for which Cemile Arslan was hired to develop CDS views as part of a migration project. The migration failed, leaving half of the 40 developed views non-functional. (T2)
* [CDS Views](../systems/cds-views.md) - Core Data Services views, a data modeling layer used in SAP HANA, developed for the HANA migration. Of the 40 created by a consultant, about 20 are functional and 20 are broken, with no tests or documentation; Arslan knows exactly which are which. (T4, T6)
* [Fiori](../systems/fiori.md) - Modern UI technology with which Arslan's team was supposed to build apps that streamline processes as part of the HANA migration. (T4)
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md) - Described by Arslan as a "laughing stock": it uses flat files every 15 seconds without acknowledgment or error handling and is built with Delphi and Btrieve. She wants to modernize it to REST with an API gateway, logging and monitoring. (T20)
* [SEQ-Master](../systems/seq-master.md) - The interface at ITSC Süd that uses flat files every 15 seconds without acknowledgment or error handling, built with Delphi and Btrieve. (T20)
* [Delphi](../systems/delphi.md) - Legacy technology used in the SEQ-Master interface, which Wolfgang Krause considers robust. (T20)
* [Btrieve Database](../systems/btrieve-database.md) - Legacy database technology used in the SEQ-Master interface, which Wolfgang Krause considers robust. (T20)
* [HANA Migration](../processes/hana-migration.md) - A failed project in which a consultant delivered half-broken CDS views without tests or documentation and then left. Three of the five team members subsequently quit. The work was abandoned on Dieter Grossmann's instruction. (T4)
* [Production Change Control](../risks/production-change-control.md) - A non-standard practice by Dieter Grossmann, who makes changes directly on production without testing or release approval. Thomas Wagner and Bernd Fischer know about it, but it is tolerated because Grossmann is considered irreplaceable. (T8)
* [CDS Views Development](../decisions/2026-07-15-cds-views-development.md) - Dieter Grossmann decided that the broken CDS views were not needed and told Arslan to abandon them, which left the half-finished work dormant. (T6)
* [Handling of Production Changes](../decisions/2026-07-15-production-change-handling.md) - Management, including Thomas Wagner and Bernd Fischer, has decided not to address Dieter Grossmann's direct production changes because he is considered irreplaceable. When Arslan raised the issue, she was told "it's always been this way and it will stay this way." (T10)
* [Cemile Arslan: Desire for Genuine Development Work](../people/cemile-arslan.md) - Arslan needs a role that allows her to do actual development work, not just ticket processing. She wants to use her HANA and CDS expertise and would leave ITSC Süd for such an opportunity. (T12)
* [Consult Technical Staff](../requirements/consult-technical-staff.md) - Arslan advises that the transition manager should talk to the people who know the system (Cemile, Sabine, Mehmet) and not only to decision-makers, because they understand where the problems lie. (T18)
* [SEQ-Master Modernization](../requirements/seq-master-modernization.md) - Arslan identifies the SEQ-Master interface as the first thing to modernize, proposing a move from the current flat-file interface (Delphi/Btrieve) to a REST-based integration with an API gateway, logging and monitoring. (T20)
* [HANA Migration Team Staffing](../risks/hana-team-staffing.md) - Arslan holds unique knowledge about which CDS views are functional and what remains to be done for the HANA migration; if she leaves, this knowledge may be lost, as Dieter Grossmann is unlikely to share it (T14). Three of the five original HANA migration team members have already quit; Arslan is waiting for an offer from 3C and sees no future at ITSC Süd, which indicates a high risk of further loss of technical staff (T4).
* [Transition Management Communication](../risks/transition-management-communication.md) - Transition manager Sevda Aksoy only speaks with decision-makers and has never spoken to Arslan or other technical staff, risking a transition that overlooks critical operational knowledge. (T16)
* [Flat File](../glossary/flat-file.md) - File-based data exchange method used by the SEQ-Master interface, which Arslan considers outdated and wants to replace with REST. (T20)
* [REST](../glossary/rest.md) - Representational State Transfer, a modern API architectural style that Arslan proposes as a replacement for the flat-file-based SEQ-Master interface. (T20)
* [API Gateway](../glossary/api-gateway.md) - Component that Arslan wants to introduce as part of the modernization of the SEQ-Master interface to REST. (T20)
