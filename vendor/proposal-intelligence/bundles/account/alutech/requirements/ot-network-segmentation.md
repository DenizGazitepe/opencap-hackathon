---
type: Requirement
title: OT Network Segmentation
description: Requirement for segmented and monitored plant networks.
tags: [alutech, requirements, security]
sensitivity: internal
account: alutech
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
stale_after: 2027-11-17T09:00:00Z
---

# Requirement

Plant control networks must be separated from corporate IT by defined zones, with controlled conduits, monitored traffic and managed remote access for engineers and vendors.

# Rationale

NIS2 obligations, customer audits and the group's own risk assessments require demonstrable protection of production systems.

# Acceptance Criteria

- Zone and conduit model documented for every plant
- No direct internet access from control networks
- Vendor access only through approved gateways with session logging
- Security events from lead plants visible in central monitoring

Related: [Plant Automation and SCADA Layer](../systems/plant-scada.md), [Security and Identity Stack](../systems/security-identity-stack.md).
