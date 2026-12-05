# Source Map: Ferrostahl FS-IT-2026-117 (Entwurf 2026-12-05)

Session: Delphine Achterberg, Bid Managerin, Team `ferrostahl`. Alle unten zitierten Konzepte waren laut Access-Policy lesbar. Es gab keine Ablehnungen, und kein AluTech-Inhalt wurde verwendet.

Typen: **Fakt** = aus dem Bundle belegt · **RfP** = direkt aus der RfP · **Empf.** = unsere Empfehlung · **Annahme** = noch zu verifizieren · **Lücke** = keine Evidenz vorhanden

## Behauptungen über 3C

| Claim | Aussage                                                                                                                              | Req.            | Wo im Angebot    | Typ  | Quelle(n)                                                                                 |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------- | ---------------- | ---- | ----------------------------------------------------------------------------------------- |
| C01   | 3C betreut Ferrostahl seit dem Re-Tender 2026 (SAP-Transition und Betrieb)                                                           | R5, R11         | A §1             | Fakt | `account/ferrostahl/relationship/relationship-history`                                    |
| C02   | Festpreis mit Meilensteinen, Standard-Templates aus über 300 Verträgen, Änderungsanträge in 5 Arbeitstagen                           | R6              | A §1, §4, §7     | Fakt | `portfolio/commercial-models/items/fixed-scope`                                           |
| C03   | Automotive-ERP zum Festpreis: alle 8 Cut-overs im Zeitfenster, Endkosten innerhalb 1,5 % des Festpreises, Änderungsanträge unter 5 % | R6, Refs        | A §1, §6         | Fakt | `portfolio/commercial-models/references/fixed-scope-automotive-erp-migration`             |
| C04   | Pharma-Konversion: validierte Testautomatisierung, 3 volle Generalproben, keine Befunde, Validierung −30 %, 1.900 → 640 Objekte      | R2, R3, Refs    | A §1, §2, §4, §6 | Fakt | `portfolio/sap/references/rise-path-pharma-validated-conversion`                          |
| C05   | Chemie, CleanCore: 62 % der Custom-Objekte stillgelegt, Regressionszyklus 14 → 5 Wochen                                              | R1, R9, Refs    | A §1, §4, §6     | Fakt | `portfolio/sap/references/clean-core-chemicals-custom-code-reduction`                     |
| C06   | Nutzungsbasierte Klassifikation retire/keep/remediate/move, über 1,2 Mio. Objekte analysiert                                         | R1, Lot C       | A §3, §4         | Fakt | `portfolio/sap/items/clean-core`                                                          |
| C07   | RISEPath: Tricentis Tosca, geprobte Cut-over-Methode, Readiness Check, Pfadempfehlung                                                | R2, Lot C       | A §3, §4         | Fakt | `portfolio/sap/items/rise-path`                                                           |
| C08   | AppRun: P1-Reaktion in 15 min, Restore in 4 h, 24/7 für P1, Verfügbarkeit 99,9 %, Hypercare-Exit-Kriterien                           | R10, Lot B      | A §3, §4, §7     | Fakt | `portfolio/operations/items/app-run`, `.../app-run-service-levels`                        |
| C09   | SAP-AMS Chemie, 30 Werke: P1 −58 %, Tickets −34 %, Wissensbasis und Onboarding-Playbook                                              | R5, Lot B, Refs | A §3, §5, §6     | Fakt | `portfolio/operations/references/app-run-chemicals-sap-ams`                               |
| C10   | KnowledgeCore: Antworten mit Quellenangabe, berechtigungsbewusst                                                                     | R5              | A §1, §4, §5     | Fakt | `portfolio/ai/items/knowledge-core`                                                       |
| C11   | TrustLayer: Freigaben durch benannte, verantwortliche Personen                                                                       | R9              | A §4, §5         | Fakt | `portfolio/ai/items/trust-layer`                                                          |
| C12   | OutcomeShare: gedeckelter Malus, quartalsweise Abrechnung, 6 Monate Stabilisierung, gemeinsames Board                                | R7, R10         | A §2, §4, §7     | Fakt | `portfolio/commercial-models/items/outcome-share`, `.../outcome-share-contract-mechanics` |
| C13   | Europäische Zentren Kraków und Lisbon, souveräner Scope nur mit EU-ansässigem Personal                                               | R8, Lot B       | A §3, §4         | Fakt | `portfolio/operations/overview/delivery-network`                                          |
| C14   | Globales S/4-Template, Automotive-Zulieferer: Cut-over unter 40 h pro Welle                                                          | Lot C, Refs     | A §3, §6         | Fakt | `portfolio/sap/references/rise-path-automotive-global-template`                           |

## Behauptungen über den Kunden

| Claim | Aussage                                                                                     | Req.        | Wo im Angebot | Typ                                                                 | Quelle(n)                                              |
| ----- | ------------------------------------------------------------------------------------------- | ----------- | ------------- | ------------------------------------------------------------------- | ------------------------------------------------------ |
| K01   | Oracle-Datenbank mit 3,8 TB, Primary/Standby nach Chemnitz                                  | R3          | A §2, §4, §8  | Fakt (sensitivity internal; Freigabe für das Kundendokument prüfen) | `account/ferrostahl/systems/oracle-database`           |
| K02   | SAP → SEQ-Master: Flatfile alle 15 s, ohne Quittung und ohne Retry                          | R4          | A §4, §8      | Fakt (internal)                                                     | `account/ferrostahl/integrations/sap-to-seq-master`    |
| K03   | PI/PO → OEM über EDI-Konverter und Webservice-Adapter, OEM-spezifische Zertifikate          | R4          | A §4, §8      | Fakt (internal)                                                     | `account/ferrostahl/integrations/pi-po-to-oem-systems` |
| K04   | 40 CDS-Views, Doku beschreibt den Soll-Zustand, Provider-Cut-over Anfang 2027, TISAX-Audits | R1, R8, R11 | A durchgehend | RfP §1, §3                                                          | `challenge/ferrostahl-rfp.md`                          |

## Empfehlungen, Annahmen und Lücken

| ID  | Aussage                                                              | Typ           | Anmerkung                                                                                                                         |
| --- | -------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| E01 | 25 % des Honorars at risk, aufgeteilt in R1 5 %, R3 10 %, R4 10 %    | Empf.         | Im OutcomeShare-Band von 15–30 % (`outcome-share`). Freigabe durch Legal und Finance nötig.                                       |
| E02 | Preise A/B/C, ca. 1.700 PT, Ø EUR 889, 12 % Contingency              | Empf.         | Raten aus `account/ferrostahl/commercial/commercial-terms`. Bänder und Contingency aus `commercial-principles` und `fixed-scope`. |
| E03 | Downtime-optimiertes Verfahren erreicht ≤4 h bei 3,8 TB              | **Lücke**     | Keine Referenz und kein Portfolio-Beleg. Muss vom SAP-Portfolio bestätigt werden.                                                 |
| E04 | Produktivitätsgewinn von 20–25 % durch Automatisierung               | Annahme       | Nur indirekt gestützt durch C04 und C05                                                                                           |
| E05 | Termine (Kick-off 2027-01-11, Go-live 2027-06-12/13)                 | Annahme       | Datum des Provider-Cut-overs nicht im Bundle                                                                                      |
| E06 | Restore in 2 h und 99,95 % erst als Outcome-Ziel nach Stabilisierung | Empf.         | Standard-SLA siehe C08                                                                                                            |
| E07 | Ersatz des laufenden Vertrags über EUR 1,3 Mio. mit Anrechnung       | Empf., intern | `account/ferrostahl/projects/sap-hana-migration`, `.../commercial/commercial-terms`                                               |

## Nur in der internen Bid Note verwendet (vertraulich)

`account/ferrostahl/commercial/commercial-terms`, `.../commercial/competitors`, `.../commercial/customer-strategy`, `.../commercial/risks`, `.../risks/hana-migration-status-and-cds-views`, `.../risks/knowledge-holder-availability`, `.../risks/seq-master-server-availability`, `.../risks/tisax-label-status`, `.../risks/transition-outcome`, `.../projects/sap-hana-migration`, `.../projects/sap-service-transition`, `.../projects/knowledge-transfer-programme`, `.../projects/seq-master-stabilisation`, `.../projects/pi-po-integration-takeover`, `.../initiatives/initiatives-assessment`, `.../decisions/2026-07-15-risk-based-data-protection-approach`, `.../people/frank-weber`, `.../relationship/account-team`, `.../processes/transition-plan`
