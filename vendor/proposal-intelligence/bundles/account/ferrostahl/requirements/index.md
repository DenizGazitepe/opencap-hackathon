# Requirements

* [24/7 Production Uptime](24-7-production-uptime.md) - Requirement that SEQ-Master stays operational around the clock because the production line runs continuously, so modernization must happen without shutdowns.
* [Complete and Accurate Documentation](complete-and-accurate-documentation.md) - Requirement that technical and process documentation fully and correctly reflects the actual state of the systems, including all CDS views and informal workflows.
* [Consulting Technical Staff During the Transition](consult-technical-staff.md) - Requirement that the transition manager talks directly to the technical staff who know the systems, in addition to decision-makers.
* [Knowledge Sharing by Key Experts](cooperation-from-key-experts.md) - Requirement that the system knowledge of the SEQ-Master maintainer and the SAP Basis administrator is transferred in a structured way during the transition.
* [Deletion Concepts for Personal Data in Z Tables](deletion-concepts-for-z-tables.md) - Requirement to develop and implement deletion concepts for personal data stored in the custom Z tables of the SAP system.
* [Key User Involvement](key-user-involvement.md) - Requirement that 3C involves key users and daily system operators in decisions that affect the systems and their operation.
* [Network Segmentation Between Office IT and Production IT](network-segmentation.md) - Requirement to separate the office IT network from the production IT network with VLANs and firewalls in line with TISAX.
* [OEM Certificate Configuration](oem-certificate-configuration.md) - Requirement that the systems support the certificate configurations expected by OEM customers so that connections to them remain stable.
* [OEM Labeling Requirements](oem-labeling-requirements.md) - Labeling and packaging rules set by OEM customers that must be followed for deliveries, with questions currently clarified through the logistics department.
* [OEM Message Formats](oem-message-formats.md) - Requirement to support OEM-specific versions and customer-specific deviations of the EDI message formats DELFOR, DELJIT and INVOIC, including sequence-dependent additional fields.
* [Rotation of the SEQ-Master Administrator Password](password-rotation.md) - Requirement for regular rotation of privileged passwords, including the SEQ-Master administrator access.
* [Review of Privileged Access on the Production SAP System](privileged-access-review.md) - Requirement for regular review of privileged access on the production SAP system.
* [Reliable Sequencer Support](reliable-sequencer-support.md) - Requirement that 3C ensures reliable operation of the sequencer and provides immediate support for issues, so that manual rework is no longer needed.
* [SEQ-Master Change Integration](seq-master-change-integration.md) - Requirement that 3C integrates SEQ-Master into the existing change process, which does not yet cover the system.
* [SEQ-Master Knowledge Continuity](seq-master-knowledge-continuity.md) - Requirement that SEQ-Master knowledge is transferred before the contract of Wolfgang Krause ends so that the system can be operated from the first day after cut-over.
* [SEQ-Master Modernization](seq-master-modernization.md) - Requirement to modernize the SEQ-Master architecture, starting with replacing the flat-file interface by a REST integration with API gateway, logging and monitoring.
* [SEQ-Master Stabilisation](seq-master-stabilisation.md) - Requirement to prioritize error handling and stabilisation of the SEQ-Master file interface as the top priority for the transition.
* [Virtualization of the SEQ-Master Server Before Cut-Over](seq-master-virtualization-before-cut-over.md) - Requirement to virtualize the SEQ-Master server before the final cut-over to 3C in order to reduce transition risk.
* [Service Level Agreement](service-level-agreement.md) - Service level agreement with 99.5 percent availability, a 30-minute P1 response time and penalty clauses, which forms part of the contractual basis of the transition.
* [Stable IT Foundation](stability-requirement.md) - Requirement for a stable IT foundation without experiments or unnecessary risk, stated by the managing director of Ferrostahl.
* [Stable and Audit-Proof Financial Processes](stable-audit-proof-financial-processes.md) - Requirement that financial processes such as payment runs and invoice verification stay stable and audit-proof during and after the transition, with advance notice of any change.
* [Stable IDoc Interface](stable-idoc-interface.md) - Requirement that the IDoc interface on the SAP side stays stable so that the EDI connection is not disrupted.
* [Strict Process Adherence](strict-process-adherence.md) - Requirement that 3C follows the documented processes exactly as written, without workarounds, shortcuts or legacy practices.
* [TISAX Compliance](tisax-compliance.md) - Requirement to meet the TISAX information security standard, including the separation of office IT and production IT.
* [Transition Success Criteria](transition-success-criteria.md) - Success criteria for the IT service provider transition, covering no production downtime, adherence to the budget, an on-time cut-over and satisfied customers.
