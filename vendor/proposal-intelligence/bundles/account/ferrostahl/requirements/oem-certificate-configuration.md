---
type: Requirement
title: OEM Certificate Configuration
description: Requirement that the systems support the certificate configurations expected by OEM customers so that connections to them remain stable.
tags: [ferrostahl, oem, certificates, edi]
sensitivity: internal
account: ferrostahl
sources:
  - id: interview-2026-07-15-arjun-mehta
    resource: /interviews/2026-07-15-arjun-mehta.md
    title: 'Transition Interview: Arjun Mehta'
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Requirement

[OEM customers](../glossary/oem-customers.md) expect specific certificate configurations for the connections to Ferrostahl. The systems have to support these configurations. If a configuration does not match the OEM's expectations, connections can drop out.[^interview-2026-07-15-arjun-mehta]

# Raised By

[Arjun Mehta](../people/arjun-mehta.md), EDI provider contact, in the interview on 2026-07-15.

# Acceptance Idea

- Connections to OEMs stay stable with the certificate configuration the OEM expects.
- Deviations from the expected configuration are noticed and handled in the certificate process (see [Certificate Renewal](../processes/certificate-renewal.md)).

[^interview-2026-07-15-arjun-mehta]: Transition Interview: Arjun Mehta
