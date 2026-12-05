---
type: Interview Recap
title: 'Transition Interview: Sabine Lehmann'
description: Recap of the transition interview with Sabine Lehmann in July 2026.
tags: [ferrostahl, interview, transition, quality-management, change-process]
sensitivity: confidential
account: ferrostahl
aliases: [interviews/2026-07-15_sabine_lehmann.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Summary

This is the recap of the transition interview with quality management (QM) specialist Sabine Lehmann, held on 2026-07-15. It reveals a significant gap between the documented quality management processes (QM handbook v4.2) and the actual practices in the IT landscape. She details systematic non-compliance, including changes made directly on production by Dieter Grossmann and a lack of test environments for systems such as SEQ-Master.

Lehmann has documented numerous findings, deviations and risks, but feels her concerns are ignored by management. Her primary expectation for 3C is strict adherence to the defined processes and the closure of existing compliance gaps, particularly integrating SEQ-Master into the change process. She expresses frustration that her deep knowledge of the documentation and the deviations is not being consulted during the transition.

# Mentioned Entities

Section markers such as (T2) refer to sections of the original interview transcript, which is not included in this bundle.

* [Sabine Lehmann](../people/sabine-lehmann.md) - Quality management specialist who has systematically documented deviations from the QM handbook and feels her expertise is ignored during the transition. (T2)
* [Dieter Grossmann](../people/dieter-grossmann.md) - Makes changes directly on the production system, bypassing the documented testing requirement. (T2)
* [Wolfgang Krause](../people/wolfgang-krause.md) - Does not have a test environment, which contributes to the non-compliance with QM processes. (T2)
* [SEQ-Master](../systems/seq-master.md) - Described as a "compliance disaster" with no change process, no test environment and no documentation. Its integration into the change process is non-negotiable. (T4)
* [HANA Test Instance](../systems/hana-test-instance.md) - A HANA test instance that has never been systematically tested. (T4)
* [CDS Views](../systems/cds-views.md) - Described as incomplete and undocumented. (T4)
* [Quality Assurance Environment](../systems/quality-assurance-environment.md) - The quality assurance environment in which documented tests are mandated for every change to a quality-relevant system. (T2)
* [QM Handbook](../processes/qm-handbook.md) - The quality management handbook, version 4.2, specifically section 3.1, which mandates a documented test in the QA environment for every change to a quality-relevant system. This rule is widely ignored. (T2)
* [Change Process](../processes/change-process.md) - A documented change process that is not followed for systems such as SEQ-Master. Integrating SEQ-Master into this process is a non-negotiable requirement for 3C. (T4)
* [Production Change Control](../risks/production-change-control.md) - The practice of Dieter Grossmann of making changes directly on the production system, violating the QM handbook. (T2)
* [Strict Process Adherence](../requirements/strict-process-adherence.md) - 3C must adhere to the documented processes with no exceptions, workarounds or legacy practices. (T6)
* [SEQ-Master Change Integration](../requirements/seq-master-change-integration.md) - 3C must close the gap and integrate SEQ-Master into the change process; this is non-negotiable. (T6)
* [Documentation of Systems and Processes](../risks/systems-and-processes-documentation.md) - Multiple systems (SEQ-Master, CDS views) lack documentation and testing, representing a significant compliance and operational risk. The current attitude is "it works", which ignores the underlying fragility. (T4)
* [Use of Quality Management Documentation](../risks/quality-documentation-use.md) - Sabine Lehmann's systematic documentation of deviations and risks is being ignored by management, so critical knowledge is not being used in the transition. (T8)
