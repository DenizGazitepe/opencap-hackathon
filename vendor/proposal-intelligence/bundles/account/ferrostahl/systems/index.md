# Systems

* [Backup Infrastructure](backup-infrastructure.md) - The daily LTO-8 tape backup and storage snapshots used for data protection.
* [Btrieve Database](btrieve-database.md) - The legacy Btrieve (Pervasive SQL) database technology used by SEQ-Master as its data store.
* [CDS Views](cds-views.md) - Core Data Services views developed for the SAP HANA migration, as the data model foundation for Fiori applications.
* [Delphi](delphi.md) - The legacy programming technology in which the SEQ-Master application is implemented.
* [EDI Connection](edi-connection.md) - The electronic data interchange connection to external partners, using the OFTP2 and AS2 protocols.
* [EDI Converter](edi-converter.md) - A classic converter that serves as an output channel from the PI/PO middleware to OEM customers.
* [Enqueue Server](enqueue-server.md) - The SAP component that manages lock entries within the system landscape.
* [Fiori](fiori.md) - SAP Fiori as the modern user interface technology planned for process-streamlining applications built on CDS views.
* [HANA Test Instance](hana-test-instance.md) - A separate test instance of the SAP HANA database with 512 GB of RAM.
* [IDoc Interface](idoc-interface.md) - The SAP interface through which IDocs are provided for EDI communication with external partners.
* [IDoc Structure](idoc-structure.md) - The standard SAP IDoc data structure and its customization with a custom Z-segment for two customers.
* [Integration Builder](integration-builder.md) - The PI/PO component in which mapping programs are executed and the technical mapping specifications are held.
* [MPLS Network](mpls-network.md) - The MPLS wide-area network that connects the three plant locations.
* [Oracle Database](oracle-database.md) - The Oracle database underlying the SAP system, including its size, primary and standby servers and undo configuration.
* [PI/PO Middleware](pi-po-middleware.md) - The SAP Process Integration/Process Orchestration middleware that transfers IDocs from SAP to OEM customer systems.
* [PLC System](plc-system.md) - The programmable logic controllers on the production line that receive control commands from SEQ-Master.
* [Quality Assurance Environment](quality-assurance-environment.md) - The quality assurance environment in which documented tests are required for every change to a quality-relevant system.
* [SAN Storage](san-storage.md) - The central storage area network with 40 TB of capacity.
* [SAP Blade Servers](sap-blade-servers.md) - The six blade servers on which the SAP workloads run, configured with automatic failover.
* [SAP ERP (LogiCore)](sap-erp.md) - The SAP ERP system at Ferrostahl, called LogiCore, covering its three-tier landscape, functional scope, users and interfaces.
* [SAP GUI](sap-gui.md) - The SAP graphical user interface through which users access the SAP system.
* [SAP HANA](sap-hana.md) - SAP HANA as the target database platform of the migration from the Oracle-based SAP system.
* [SAP SD](sap-sd.md) - The SAP Sales and Distribution module used to view customer orders and monitor delivery schedules.
* [SEQ-Master Server](seq-master-server.md) - The physical server in the Stuttgart data center that hosts SEQ-Master and controls production sequencing.
* [SEQ-Master](seq-master.md) - Custom-built system for real-time sequencing on the production line (the sequencer), including its technology stack, interfaces and operating environment.
* [Ticket System](ticket-system.md) - The ticketing system used by the support team to manage and track support requests.
* [VMware vSphere Cluster](vmware-vsphere-cluster.md) - The virtualization platform of three hosts that runs various systems but not the SEQ-Master server.
* [Webservice Adapter](webservice-adapter.md) - A proprietary adapter used as an alternative output channel from the PI/PO middleware to certain OEM customers.
* [Z Programs and User Exits](z-programs-and-user-exits.md) - Custom ABAP extensions (Z programs and user exits) of the SAP system, including a past incident caused by an old user exit.
* [Z Tables](z-tables.md) - Custom SAP tables that contain personal data and for which deletion concepts are required.
