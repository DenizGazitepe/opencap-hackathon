---
type: Interview Recap
title: 'Transition Interview: Markus Schneider'
description: Recap of the transition interview with Markus Schneider in July 2026.
tags: [ferrostahl, interview, transition, infrastructure, network]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_markus_schneider.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with Markus Schneider, held on 2026-07-15. Schneider is responsible for network and infrastructure. The interview describes an IT landscape that has grown organically rather than by design.

The infrastructure spans two data centers (Stuttgart and Chemnitz) and three plants connected via MPLS at 100 Mbit/s each, and runs on a VMware vSphere cluster with a 40 TB SAN at 60% capacity. A critical single point of failure is the SEQ-Master server, a physical Windows Server 2008 R2 machine that controls production sequencing and has no support, no virtualization and no tested backup.

Network segmentation is absent, which allows direct access from office notebooks to shop-floor PLCs. A TISAX auditor flagged this finding, and Schneider sees a risk of losing the TISAX label and OEM business. The backup strategy (LTO-8 tapes and storage snapshots) is in place, but the SEQ-Master database backup is opaque, and the HANA test instance is under-resourced.

Drawing on his past experience in infrastructure sales, Schneider is deeply skeptical about 3C's ability to deliver on its promises, especially regarding SEQ-Master. He advises a thorough physical inventory, prioritizing network segmentation and server replacement, and talking directly to operational staff.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Markus Schneider](../people/markus-schneider.md) - Responsible for network and infrastructure; gives a candid assessment of the current state, highlights risks and expresses skepticism about the transition. (T2)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Developer of SEQ-Master; opposes virtualization of the server because of assumed performance impacts on the PLC connection, and manages its database backups independently. (T4)
* [Thomas Wagner](../people/thomas-wagner.md) - Schneider reported the network segmentation issue to him, but no action was taken. (T8)
* [Ralf Zimmermann](../people/ralf-zimmermann.md) - Schneider also reported the network segmentation issue to him, but no action was taken. (T8)
* [Mehmet Öztürk](../people/mehmet-oeztuerk.md) - Operational staff member who would call Wolfgang Krause if the SEQ-Master server fails; identified as someone who knows the pain points. (T14)
* [Piotr Kowalski](../people/piotr-kowalski.md) - Another operational staff member identified as knowing where the problems lie. (T14)
* [SEQ-Master Server](../systems/seq-master-server.md) - Physical server running Windows Server 2008 R2 that controls production sequencing; Schneider calls it a critical single point of failure with no support, no virtualization and an untested backup process. (T2)
* [VMware vSphere Cluster](../systems/vmware-vsphere-cluster.md) - Virtualization platform with three hosts, used for other infrastructure but not for the SEQ-Master server. (T2)
* [SAN Storage](../systems/san-storage.md) - 40 TB storage system, currently 60% utilized. (T2)
* [MPLS Network](../systems/mpls-network.md) - Wide-area network connecting three plants with 100 Mbit/s bandwidth each, which Schneider says is insufficient during concurrent batch jobs and data replication. (T2)
* [HANA Test Instance](../systems/hana-test-instance.md) - Test instance of the HANA database with only 512 GB RAM, which Schneider considers under-dimensioned for continued use. (T10)
* [Backup Infrastructure](../systems/backup-infrastructure.md) - LTO-8 tape backup as part of the daily backup strategy; its coverage of the SEQ-Master database is uncertain. (T10)
* [TISAX Compliance](../requirements/tisax-compliance.md) - Information security standard requiring strict separation between office IT and production IT; the missing network segmentation is a documented finding that puts the label and OEM business at risk. (T8)
* [Network Segmentation](../requirements/network-segmentation.md) - Critical missing control; the absence of VLANs and firewalls allows direct access from office notebooks to shop-floor PLCs, which conflicts with TISAX requirements. (T6)
* [SEQ-Master Server Availability](../risks/seq-master-server-availability.md) - If the server fails, production stops immediately with no failover, no replacement system and no plan, which Schneider describes as a massive operational risk. (T16)
* [TISAX Label Status](../risks/tisax-label-status.md) - Failure to remediate the network segmentation finding could lead to loss of the TISAX label, which would prevent supplying certain OEM customers and which Schneider calls existentially threatening. (T8)
* [Virtualization of the SEQ-Master Server](../decisions/2026-07-15-seq-master-server-virtualization.md) - Past decision, driven by Wolfgang Krause's claim of performance issues with the PLC connection, to keep the server physical; this was never tested, and a replacement request was denied because of budget. (T4)
* [SEQ-Master to PLC Connection](../integrations/seq-master-to-plc.md) - The connection between the SEQ-Master server and the PLC relies on a USB-to-serial adapter that is no longer commercially available, which complicates any migration or replacement. (T12)
* [Office IT to Production IT Access](../integrations/office-it-to-production-it.md) - The current network allows direct, unsegmented connectivity from office notebooks to production PLCs, including conveyor belt controls. (T8)
