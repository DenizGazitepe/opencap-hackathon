---
type: Portfolio Item
title: "3C.CleanCore – Clean Core & BTP Extensions"
description: Custom code reduction and side-by-side extensions on SAP BTP, governed by a clean-core framework that keeps SAP landscapes upgradeable.
tags: [sap, clean-core, btp, custom-code, extensibility]
sensitivity: internal
portfolio: sap
brand: 3C.CleanCore
maturity: 8
owner: Franziska Lechner
delivery_models: [fixed-price, subscription]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:flechner, at: 2026-11-17T14:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.CleanCore reduces custom code in SAP landscapes and moves required extensions to side-by-side applications on SAP BTP, governed by a clean-core framework that keeps the digital core upgradeable. Part of the [3C.SAP portfolio](../overview/portfolio-overview.md).

# Business Value

Cuts upgrade effort and technical debt in the ERP system, so SAP release updates complete in weeks instead of quarters and new SAP capabilities can be adopted faster.

# Customer Needs

- Thousands of custom objects make every upgrade slow and risky.
- Nobody knows which custom code is still used or needed.
- Business requests keep adding modifications to the ERP system.
- No governance decides where new extensions should live.
- SAP innovations arrive faster than regression cycles allow.

# Scope of Services

- Custom code analysis with usage data, classifying objects to retire, keep, remediate or move.
- Automated remediation and decommissioning with the 3C.CleanCore Code Factory accelerators.
- Side-by-side extension design and build on SAP BTP using CAP, ABAP Cloud and SAP Build.
- Key-user and developer extensibility based on released APIs and in-app extension points.
- Clean-core governance: architecture guardrails, ATC checks in pipelines and an extension decision board.
- CI/CD pipelines, transport management and test automation for BTP and ABAP Cloud.

# Target Customers

- Enterprises with heavily modified SAP ECC or S/4HANA systems
- SAP centers of excellence and enterprise architecture teams
- Organizations preparing or completing an S/4HANA transformation
- Companies with many business-unit-specific extensions
- IT leaders reducing technical debt before release upgrades

# Typical Use Cases

**Custom code decommissioning.** A manufacturer with 38,000 custom objects uses usage data and automated analysis to retire unused code before its upgrade. Remaining objects are remediated in bulk by the Code Factory, and regression scope shrinks as a result.

**Side-by-side extension portfolio.** Business-unit modifications are rebuilt as BTP applications using released APIs and events. Each extension follows a standard pattern with pipeline checks, so the ERP system stays upgradeable while business units keep their differentiating processes.

# Differentiators

- Code Factory removes thousands of custom objects with automated remediation
- Usage-based decision model instead of manual code reviews
- Reusable BTP extension patterns and component library
- Clean-core scorecard tracked continuously on client dashboards
- Over 1.2 million custom objects analyzed to date

# Technologies and Platforms

- SAP BTP with ABAP Cloud and RAP
- SAP Cloud Application Programming Model (CAP)
- SAP Build and SAP Build Code
- SAP Integration Suite and SAP Advanced Event Mesh
- SAP Custom Code Migration app and ABAP Test Cockpit
- SAP Cloud ALM and Cloud Transport Management
- GitHub Actions for extension pipelines

# Delivery Model

Fixed Price for code clean-up packages and extension builds; Subscription for continuous clean-core governance and scorecard reporting.

# References

- [Reference: Custom code reduction for a specialty chemicals group](../references/clean-core-chemicals-custom-code-reduction.md) - chemicals, 55 3C staff
- [Reference: BTP extension portfolio for an electronics manufacturer](../references/clean-core-electronics-btp-extensions.md) - electronics, 70 3C staff
- [Reference: Clean-core governance for a global logistics provider](../references/clean-core-logistics-governance.md) - logistics, 45 3C staff

# Maturity

**8/10** – Delivered repeatedly for large landscapes with a standardized method; extension patterns are reused across clients and industries.

# Owner

- Franziska Lechner, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/sap/clean-core/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/sap/clean-core/pitch-deck)
- [Playbook](https://intranet.3c.example/portfolio/sap/clean-core/playbook)
- [Architecture Poster](https://intranet.3c.example/portfolio/sap/clean-core/architecture-poster)
