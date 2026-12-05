---
type: Glossary Term
title: AS2
description: Applicability Statement 2, a standard protocol for secure electronic data interchange used in the EDI connection at Ferrostahl.
tags: [ferrostahl, edi, protocol, transport]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Definition

AS2 (Applicability Statement 2) is a standard protocol for the secure transmission of business documents over the internet in Electronic Data Interchange (EDI).[^interview-2026-07-15-arjun-mehta]

# Use at Ferrostahl

AS2 is used as a transport protocol in the [EDI connection](../systems/edi-connection.md), which relies on it for secure data transmission. Another protocol used in the same connection is [OFTP2](oftp2.md). The connection to SAP is described in [EDI to SAP Interface](../integrations/edi-to-sap.md).

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
