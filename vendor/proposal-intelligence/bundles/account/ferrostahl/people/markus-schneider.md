---
type: Stakeholder
title: Markus Schneider
description: Stakeholder profile of the infrastructure manager who is responsible for the network, data centers and infrastructure of Ferrostahl.
tags: [ferrostahl, stakeholder, infrastructure, network, data-center]
sensitivity: internal
account: ferrostahl
person: Markus Schneider
role: Infrastructure Manager
organization: customer
sources:
  - id: interview-2026-07-15-andreas-richter
    resource: /interviews/2026-07-15-andreas-richter.md
    title: 'Transition Interview: Andreas Richter'
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
  - id: interview-2026-07-15-ralf-zimmermann
    resource: /interviews/2026-07-15-ralf-zimmermann.md
    title: 'Transition Interview: Ralf Zimmermann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

Markus Schneider is the infrastructure manager at Ferrostahl. He is responsible for the network and the IT infrastructure.[^interview-2026-07-15-andreas-richter][^interview-2026-07-15-markus-schneider][^interview-2026-07-15-ralf-zimmermann]

# Role

Infrastructure manager responsible for network and infrastructure.

# Responsibilities

- Network and infrastructure across two data centers (Stuttgart and Chemnitz) and three plants connected via MPLS at 100 Mbit/s each.
- VMware vSphere cluster with three hosts and a 40 TB SAN (currently about 60% utilized).
- Backup strategy based on LTO-8 tapes and storage snapshots.
- HANA test instance with 512 GB RAM.
- Network design, including the separation of office IT and production IT with VLANs and firewalls.

# Related

- [MPLS Network](../systems/mpls-network.md)
- [VMware vSphere Cluster](../systems/vmware-vsphere-cluster.md)
- [SAN Storage](../systems/san-storage.md)
- [Backup Infrastructure](../systems/backup-infrastructure.md)
- [HANA Test Instance](../systems/hana-test-instance.md)
- [SEQ-Master Server](../systems/seq-master-server.md)
- [SEQ-Master to PLC Connection](../integrations/seq-master-to-plc.md)
- [Office IT to Production IT Connection](../integrations/office-it-to-production-it.md)
- [Network Segmentation Between Office IT and Production IT](../requirements/network-segmentation.md)
- [TISAX Compliance](../requirements/tisax-compliance.md)
- [Ralf Zimmermann](ralf-zimmermann.md)
- [Stakeholder notes: Markus Schneider](markus-schneider-assessment.md)

[^interview-2026-07-15-andreas-richter]: Transition Interview: Andreas Richter
[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
[^interview-2026-07-15-ralf-zimmermann]: Transition Interview: Ralf Zimmermann
