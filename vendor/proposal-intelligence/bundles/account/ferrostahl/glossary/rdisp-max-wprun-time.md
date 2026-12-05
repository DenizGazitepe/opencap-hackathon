---
type: Glossary Term
title: rdisp/max_wprun_time
description: SAP profile parameter that sets the maximum runtime of a work process before it is terminated.
tags: [ferrostahl, sap, basis, profile-parameter]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

`rdisp/max_wprun_time` is an SAP profile parameter that controls the maximum runtime of a work process before the system terminates it automatically. It prevents individual processes from blocking resources indefinitely.[^interview-2026-07-15-dieter-grossmann]

# Use at Ferrostahl

On the SAP system ([SAP ERP (LogiCore)](../systems/sap-erp.md)), the value was increased beyond the standard value so that long-running background jobs can complete without being cut off. The change was made by Dieter Grossmann, the SAP Basis administrator. See [Batch Job Chain](../processes/batch-job-chain.md) and [rdisp/wp_no_vb](rdisp-wp-no-vb.md).

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
