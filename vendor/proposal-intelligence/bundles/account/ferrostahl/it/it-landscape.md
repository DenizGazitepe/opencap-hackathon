---
type: IT Landscape
title: Ferrostahl IT Landscape
description: Core systems of the German production network and the group consolidation system, their business purpose and interfaces.
tags: [ferrostahl, it-landscape, systems]
sensitivity: internal
account: ferrostahl
section: it-landscape
stale_after: 2027-11-17T09:00:00Z
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T22:00:00Z }
---

# Systems

Scope: core systems of the Ferrostahl Components plants in Germany and the group-level financial consolidation system (as of 2026-11). The IT of the other segments is run by group IT and is not part of the current 3C mandate.

- **[SAP ERP (LogiCore)](../systems/sap-erp.md)** – Area: Logistics, sales, production planning and finance; Business goal: Run order-to-cash, procurement, production control and accounting end to end; In use since: 2001 (25 years); Interfaces: Oracle Database, SAP PI/PO Middleware, SEQ-Master
- **[Oracle Database](../systems/oracle-database.md)** – Area: Data platform; Business goal: Store the production data of the SAP ERP with standby replication to a second site; In use since: 2001 (25 years); Interfaces: SAP ERP (LogiCore), Backup Infrastructure
- **[SAP PI/PO Middleware](../systems/pi-po-middleware.md)** – Area: Integration and EDI; Business goal: Convert and route IDoc messages to the OEM customers in their individual formats; In use since: 2012 (14 years); Interfaces: SAP ERP (LogiCore), EDI Connection
- **[EDI Connection](../systems/edi-connection.md)** – Area: Customer integration; Business goal: Exchange delivery schedules and invoices with OEM customers via OFTP2 and AS2; In use since: 2014 (12 years); Interfaces: SAP PI/PO Middleware
- **[SEQ-Master](../systems/seq-master.md)** – Area: Production line; Business goal: Control the real-time sequencing of components on the production line; In use since: 2003 (23 years); Interfaces: SAP ERP (LogiCore), PLC System
- **[SAP HANA](../systems/sap-hana.md)** – Area: Data platform; Business goal: Become the successor database platform of the SAP ERP; In use since: 2025 (1 year, test instance only); Interfaces: SAP ERP (LogiCore), Oracle Database
- **[SAP Blade Servers](../systems/sap-blade-servers.md)** – Area: Infrastructure; Business goal: Host the SAP application servers with redundancy; In use since: 2016 (10 years); Interfaces: Oracle Database, Backup Infrastructure
- **[Backup Infrastructure](../systems/backup-infrastructure.md)** – Area: Infrastructure; Business goal: Provide daily tape backups and storage snapshots of production data; In use since: 2019 (7 years); Interfaces: Oracle Database, SAP Blade Servers
- **[MPLS Network](../systems/mpls-network.md)** – Area: Network; Business goal: Connect the three plants with a shared wide-area network; In use since: 2012 (14 years); Interfaces: SAP ERP (LogiCore), Oracle Database
- **Group Consolidation System (SAP BPC)** – Area: Group finance; Business goal: Consolidate the financial statements and reporting of all segments and entities; In use since: 2015 (11 years); Interfaces: SAP ERP (LogiCore)
