---
type: Risk
title: Privileged Access on the Production SAP System
description: Risk record on privileged access rights on the production SAP system.
tags: [ferrostahl, risk, security, sap, authorization]
sensitivity: confidential
account: ferrostahl
sources:
  - id: interview-2026-07-15-dieter-grossmann
    resource: /interviews/2026-07-15-dieter-grossmann.md
    title: 'Transition Interview: Dieter Grossmann'
aliases: [risks/sap_all_rights_on_production.md, risks/sap-all-rights-on-production.md]
stale_after: 2027-05-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Description

[Dieter Grossmann](../people/dieter-grossmann.md) holds de facto `SAP_ALL` authorization, meaning unrestricted administrative privileges, on the production SAP system ([SAP ERP (LogiCore)](../systems/sap-erp.md)). The situation is known and has been documented as a security risk, but it has not been remediated.[^interview-2026-07-15-dieter-grossmann]

# Impact

- Unrestricted access on a production system is a serious segregation-of-duties violation.
- It increases the potential for unauthorized or accidental changes, data exposure and audit non-compliance.

# Context

- **Identified:** yes, documented as a security risk.
- **Remediated:** no.
- **Reason for non-remediation:** the production system is perceived to depend on Dieter Grossmann's access.

The audit finding itself, described without reference to an individual, is covered in the requirement on privileged access review.

# Related

- [Privileged Access Review](../requirements/privileged-access-review.md)
- [SAP Basis Knowledge Continuity](sap-basis-knowledge-continuity.md)
- [Production Change Control](production-change-control.md)
- [Dieter Grossmann](../people/dieter-grossmann.md)

[^interview-2026-07-15-dieter-grossmann]: Transition Interview: Dieter Grossmann
