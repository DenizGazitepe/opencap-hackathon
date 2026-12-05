# Interne Bid Note: Ferrostahl FS-IT-2026-117

**Nur 3C-intern. Vertraulich. Nicht an den Kunden.** Entwurf vom 2026-12-05, Bid Managerin Delphine Achterberg. Abgabe am 2026-12-18 um 12:00 CET.

Bundles in dieser Session: `account/ferrostahl`, `portfolio/sap`, `portfolio/operations`, `portfolio/commercial-models`, `portfolio/ai`, `portfolio/cloud`. Bewusst weggelassen: `robotics` und `web`, weil die RfP sie nicht berührt, sowie `account/alutech`, weil es für dieses Angebot irrelevant ist und Delphine dort nur öffentliche Inhalte lesen darf.

## 1. Was wir über die RfP hinaus wissen

- **Diese RfP ersetzt faktisch unseren laufenden Vertrag.** 3C hat die HANA-Migration bereits zum Festpreis von EUR 1,3 Mio. übernommen (2026-10 bis 2027-09). Der Status ist rot, die Marge liegt bei −4 %, und die Contingency ist aufgebraucht. Grund: Das Angebot stützte sich auf die Dokumentation, aber etwa 20 der 40 CDS-Views funktionieren nicht. Ferrostahl will vor dem ersten Milestone-Review entscheiden. (`account/ferrostahl/projects/sap-hana-migration`, `.../risks/hana-migration-status-and-cds-views`)
- **Technische Ursache:** Die Views referenzieren Tabellen, die auf Oracle anders heißen als auf HANA. Den Status jeder einzelnen View kennt nur Cemile Arslan, Entwicklerin beim Altdienstleister ITSC Süd. Es gibt weder Tests noch Doku. Die HANA-Testinstanz hat 512 GB RAM, gilt als unterdimensioniert und wurde nie systematisch getestet. (`.../risks/hana-migration-status-and-cds-views`)
- **Budgetrahmen des Kunden:** EUR 2,4 Mio. für die HANA-Migration. Freigegeben wurde nur zum Festpreis, und der Einkauf will eine Kostengarantie. Die S/4HANA-Konversion soll 2028 separat ausgeschrieben werden. (`.../initiatives/initiatives-assessment`)
- **Stakeholder-Lage:** Frank Weber (Geschäftsführer) greift persönlich ein, wenn die Transition scheitert. Klaus Hartmann (Einkauf) sagt, es gibt „keinen Plan B“, und akzeptiert keine Kostenüberschreitung. (`.../risks/transition-outcome`, `.../people/frank-weber`)
- **Kopfmonopole:** Dieter Grossmann (Basis/Oracle, ITSC Süd) kooperiert nur eingeschränkt. Wolfgang Krause (Freelancer) ist der einzige, der SEQ-Master kennt, und hat noch keinen Vertrag für die Zeit nach dem Cut-over. Die OEM-Mappings liegen bei Integron (3 Personen). (`.../risks/knowledge-holder-availability`, `.../commercial/competitors`, `.../projects/knowledge-transfer-programme`)
- **SEQ-Master:** Ein einzelner, nicht virtualisierter Windows-Server 2008 R2 ohne Ersatzteile. Der USB-Seriell-Adapter zur SPS ist mit Klebeband fixiert. Unser Stabilisierungsprojekt (amber) soll ihn bis 2027-06 virtualisieren. (`.../risks/seq-master-server-availability`, `.../projects/seq-master-stabilisation`)
- **TISAX:** Der kritische Befund zur Netzsegmentierung muss bis zum Re-Audit (ca. 18 Monate nach Juli 2026) geschlossen sein, sonst ist das Label weg und damit die Belieferung der OEMs. Die Umsetzung wird im 2. Halbjahr 2027 ausgeschrieben, und 3C will dort Preferred Bidder sein. (`.../risks/tisax-label-status`, `.../initiatives/initiatives-assessment`)
- **Datenschutz:** Jürgen Beck (DSB) verlangt, früh eingebunden zu werden, und die AVV-Unterschrift vor jedem Datenzugriff. (`.../decisions/2026-07-15-risk-based-data-protection-approach`, `.../initiatives/initiatives-assessment`)
- **Wettbewerb:** Orvanta Transformation Partners hat eine große S/4-Referenzbasis, macht aggressive Festpreise und war Zweiter im Re-Tender 2026. Das ist sehr wahrscheinlich der zweite eingeladene Bieter. (`.../commercial/competitors`)
- **Strategie des Kunden:** Er will die Lieferanten auf einen strategischen Partner konsolidieren. Nach einem erfolgreichen Cut-over folgen weitere Werke, ein S/4-Template und ein SEQ-Master-Nachfolger ab 2028. (`.../commercial/customer-strategy`)

## 2. Empfohlene Strategie und warum die Teile zusammenpassen

1. **Lot A als Reset mit Evidenz.** Zuerst das Baseline-Messen (R1), dann ein einziges Gate. Damit lösen wir genau das Problem, an dem unser laufender Festpreis gescheitert ist: Wir haben auf Basis der Doku statt auf Basis gemessener Fakten kalkuliert. Methode: CleanCore-Klassifikation retire/keep/remediate/move (`portfolio/sap/items/clean-core`), Kommerz über FixedScope (`portfolio/commercial-models/items/fixed-scope`).
2. **Bold Commitment auf R1, R3 und R4.** R1 haben wir vollständig selbst in der Hand. R4 ist durch „nichts anfassen“ plus Abgleich gut beherrschbar. **R3 ist das echte Risiko:** Für ≤4 h bei 3,8 TB haben wir keine Referenz. Deshalb gilt intern: Go nur, wenn die letzte Generalprobe im Ziel liegt.
3. **Lot B nahtlos auf AppRun** (`portfolio/operations/items/app-run`). SLA-Standard: P1-Restore in 4 h, Verfügbarkeit 99,9 %. Die RfP verlangt 2 h und 99,95 %. Wir weichen ehrlich ab und übersetzen den Rest in einen OutcomeShare-Bonus/Malus nach 6 Monaten Stabilisierung (`.../outcome-share`, `.../outcome-share-contract-mechanics`).
4. **Lot C** nutzt die M1-Baseline als Custom-Code-Inventar. Das ist günstig, glaubwürdig und unser Türöffner für die S/4-Ausschreibung 2028 (RISEPath, `portfolio/sap/items/rise-path`).
5. **R5 und R9** decken wir über KnowledgeCore (Wissensbasis mit Quellen, `portfolio/ai/items/knowledge-core`) und TrustLayer ab (benannte Freigaben durch Menschen, `portfolio/ai/items/trust-layer`).
6. **R8 und TISAX:** Produktivdaten nur durch EU-ansässiges Personal (Kraków und Lisbon, `portfolio/operations/overview/delivery-network`). Pune und Monterrey arbeiten nur mit maskierten Daten und Code.

**Reihenfolge und Abhängigkeiten:**

- Die AVV muss vor M1 unterschrieben sein.
- Die Virtualisierung von SEQ-Master (laufendes Projekt) sollte vor der Generalprobe 1 (2027-04-17) fertig sein, sonst gibt es einen Plan B mit Hardware-Fallback.
- Die PI/PO-Übernahme von Integron (bis 2027-02) muss abgeschlossen sein, bevor wir das IDoc-Abgleichs-Setup bauen.
- Der Provider-Cut-over Anfang 2027 bekommt ein Freeze-Fenster. Das genaue Datum fehlt im Bundle und muss mit Sevda Aksoy geklärt werden.

## 3. Kommerzielle Logik und Annahmen

| Lot | Angebot                                                       | Herleitung                                                                         |
| --- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| A   | EUR 1.690.000 fix, Korridor ±8 % bei G1 (Cap EUR 1.825.200)   | 1.700 PT × Ø EUR 889 = EUR 1.511.300, plus 12 % Contingency (Band 8–15 %)          |
| B   | EUR 80.000 pro Monat, 36 Monate, ±15 % Bonus/Malus ab Monat 7 | ca. 110 PT pro Monat, 25 % onshore à 1.050 und 75 % nearshore à 620 (Ø EUR 727,50) |
| C   | EUR 145.000 fix                                               | ca. 150 PT onshore-lastig, abzüglich Wiederverwendung der M1-Baseline              |

- **Raten** stammen aus der Rate Card des Accounts (`account/ferrostahl/commercial/commercial-terms`) und liegen alle in den 3C-Bändern (`portfolio/commercial-models/overview/commercial-principles`). Der Mischsatz von Lot A (889) liegt im Band 650–1.050.
- **Gesamtvolumen (TCV)** ca. EUR 4,7 Mio. Das liegt über EUR 1 Mio., also prüft der Deal Desk. Freigabe durch den Deal-Desk-Lead (bis EUR 5 Mio.). Outcome-Baselines und Malus brauchen zusätzlich die Freigabe von Legal und Finance.
- **Risiko-Anteil Lot A:** 25 % (EUR 422.500). Das liegt im OutcomeShare-Band von 15–30 %, aber über dem RfP-Minimum von 20 %. Das ist bewusst bold, muss aber von Finance gegen die Kosten gerechnet werden. Die Marge ist aus den Bundles nicht belastbar ableitbar.
- **Annahme zum Produktivitätsgewinn:** 20–25 % durch Automatisierung. Das ist unsere Empfehlung, nicht belegt. Die Referenzen zeigen nur verwandte Effekte: Regressionszyklus 14 → 5 Wochen und Validierungsaufwand −30 %.
- **Annahmen zu den Terminen:** Kick-off am 2027-01-11, Cut-over am 2027-06-12/13. Das Datum des Provider-Cut-overs ist nicht dokumentiert.

## 4. Was NICHT an den Kunden geht

- Unsere Margen: die −4 % im laufenden HANA-Projekt, die 14,3 % auf dem Account, das Ziel von 20 % und der Verhandlungsspielraum von bis zu 6 % auf die Onshore-Raten
- Dass bisherige Festpreise mit ca. EUR 720 pro Tag kalkuliert wurden, und der Benchmark des Einkaufs (Incumbent ca. EUR 780 pro Tag)
- Das Kundenbudget von EUR 2,4 Mio. und alle anderen Budgetzahlen aus der Initiative-Bewertung
- Namen und Einschätzungen einzelner Personen (Grossmann, Arslan, Krause, Weber, Hartmann), Interview-Zitate („kein Plan B“, „greift persönlich ein“)
- Wettbewerber-Einschätzungen (Orvanta, Pelagrin, Integron, Rechenwerk)
- Die Details zum Klebeband-Adapter und zum TISAX-Label-Risiko. Beides ist dem Kunden zwar bekannt, aber es ist vertrauliches Interviewwissen und gehört nicht in ein Angebot.
- Die Information, dass die Interna des laufenden Projekts (Contingency verbraucht) dem Kunden nicht vor dem Milestone-Review offengelegt werden

## 5. Entscheidungen und Freigaben vor Abgabe

1. **Client Partner (Ingolf Sartorius) und Deal Desk:** Wie positionieren wir EUR 1,69 Mio. gegenüber dem laufenden Vertrag über EUR 1,3 Mio.? Laut `commercial-terms` darf der Fehlbetrag vor dem ersten Milestone-Review nicht weitergegeben werden. **Empfehlung:** Den neuen Lot-A-Preis als Ersatz des laufenden Vertrags mit erweitertem Leistungsumfang anbieten (R2 ≥90 %, 3 Generalproben, 25 % des Honorars at risk, Wissensbasis) und bereits gezahlte Beträge anrechnen. Wie hoch die bereits fakturierten Beträge sind, steht nicht im Bundle.
2. **SAP-Portfolio (Offering Owner Emeka Oyelaran, RISEPath):** Machbarkeit von ≤4 h Downtime für eine 3,8-TB-Migration von Oracle auf HANA bestätigen und Methode benennen. _Lücke: Dazu gibt es keine Evidenz im Bundle._
3. **Operations (Vikram Choudhary, AppRun):** SLA-Abweichung und Bonus/Malus-Band für Lot B freigeben. Ebenso ein reines EU-Staffing für Produktivdaten mit Folgen für den Preis.
4. **Legal und Finance:** Malus-Mechanik Lot A (EUR 422.500, gedeckelt) und Outcome-Baseline Lot B
5. **Account-Team:** Exaktes Datum des Provider-Cut-overs (Sevda Aksoy). Lässt sich ein Vertrag für Wolfgang Krause nach dem Cut-over sichern? Die Freigabe von Hartmann steht aus.
6. **DSB Jürgen Beck** früh einbinden, AVV-Entwurf mitliefern

## 6. Lieferrisiken (intern, Top 5)

1. CDS-Views: Der Zustand ist schlechter als erwartet, und mehr als 20 Views müssen neu gebaut werden. Gegenmaßnahme: der Korridor bei G1. Darüber hinaus trägt 3C das Risiko.
2. Dieter Grossmann oder Cemile Arslan stehen in M1 nicht zur Verfügung. Gegenmaßnahme: Eskalation über Hartmann, Kooperation vertraglich über das Ausstiegsmanagement von ITSC Süd.
3. SEQ-Master-Server fällt vor oder bei einer Generalprobe aus. Gegenmaßnahme: zuerst virtualisieren, Ersatzadapter beschaffen.
4. ≤4 h werden nicht erreicht. Dann verfallen EUR 169.000 Malus, und Weber eskaliert. Gegenmaßnahme: harte Go/No-Go-Regel.
5. Orvanta unterbietet beim Preis. Unser Gegenargument: Evidenz statt Annahmen, das Wissen aus dem laufenden Betrieb und kein Bruch zwischen Lot A und Lot B.
