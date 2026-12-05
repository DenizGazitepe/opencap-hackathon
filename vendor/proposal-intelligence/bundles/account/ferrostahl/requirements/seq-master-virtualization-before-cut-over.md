---
type: Requirement
title: Virtualization of the SEQ-Master Server Before Cut-Over
description: Requirement to virtualize the SEQ-Master server before the final cut-over to 3C in order to reduce transition risk.
tags: [ferrostahl, seq-master, virtualization, cut-over, infrastructure]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-karl-heinz-boehm
    resource: /interviews/2026-07-15-karl-heinz-boehm.md
    title: 'Transition Interview: Karl-Heinz Böhm'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

The [SEQ-Master server](../systems/seq-master-server.md) has to be virtualized before the final [cut-over](../glossary/cut-over.md) of the transition to 3C, in order to reduce the operational risk of the cut-over.[^interview-2026-07-15-karl-heinz-boehm]

# Raised By

[Karl-Heinz Böhm](../people/karl-heinz-boehm.md), in the interview on 2026-07-15.

# Related

- [SEQ-Master](../systems/seq-master.md)
- [VMware vSphere Cluster](../systems/vmware-vsphere-cluster.md)
- [IT Service Provider Transition](../processes/it-service-provider-transition.md)

[^interview-2026-07-15-karl-heinz-boehm]: Transition Interview: Karl-Heinz Böhm
