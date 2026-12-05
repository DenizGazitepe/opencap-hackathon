---
type: System
title: VMware vSphere Cluster
description: The virtualization platform of three hosts that runs various systems but not the SEQ-Master server.
tags: [ferrostahl, vmware, vsphere, virtualization, infrastructure]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-markus-schneider
    resource: /interviews/2026-07-15-markus-schneider.md
    title: 'Transition Interview: Markus Schneider'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Overview

The VMware vSphere cluster is a virtualization platform made up of three physical hosts. It provides the infrastructure for various systems.[^interview-2026-07-15-markus-schneider]

# Facts

- **Hosts:** 3
- **Not hosted here:** the [SEQ-Master server](seq-master-server.md) does not run on this cluster.

# Related

- [SEQ-Master Virtualization Before Cut-Over](../requirements/seq-master-virtualization-before-cut-over.md)
- Information provided by [Markus Schneider](../people/markus-schneider.md)

[^interview-2026-07-15-markus-schneider]: Transition Interview: Markus Schneider
