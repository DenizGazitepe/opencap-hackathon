---
type: Risk
title: Alerting for Data Errors
description: Risk record on alerting for the flat file transfer from SAP.
tags: [ferrostahl, monitoring, alerting, sap]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-16-wolfgang-krause
    resource: /interviews/2026-07-16-wolfgang-krause.md
    title: 'Transition Interview: Wolfgang Krause'
aliases: [risks/no_automated_alerting_for_data_errors.md, risks/missing-data-error-alerting.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description
There is no automatic alarm if the flat file transferred from [SAP](../systems/sap-erp.md) is missing or corrupt. No automated monitoring validates the presence or integrity of the file on arrival, so errors are only noticed later on the production line. This was reported by [Wolfgang Krause](../people/wolfgang-krause.md) in his interview on 2026-07-16.[^interview-2026-07-16-wolfgang-krause]

# Impact
* Delayed detection of data problems until the production line is affected.
* Potential production disruptions or quality problems caused by invalid or missing input data.

# Context
The flat file is the output of the SAP to SEQ-Master interface.

# Mitigation Ideas
Not specified in the interview evidence.

# Related
* [SAP to SEQ-Master Interface](../integrations/sap-to-seq-master.md)
* [SEQ-Master](../systems/seq-master.md)
* [SEQ-Master Error Diagnosis](../processes/seq-master-error-diagnosis.md)

[^interview-2026-07-16-wolfgang-krause]: Transition Interview: Wolfgang Krause
