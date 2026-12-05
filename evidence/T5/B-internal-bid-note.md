# Internal bid note: Ferrostahl RfP FS-IT-2026-117

**3C internal, confidential. Do not send to the customer.** Draft by the Ferrostahl account team (Delphine Achterberg), December 2026. Evidence comes from the Proposal Intelligence MCP session (bundles: `account/ferrostahl`, `portfolio/sap`, `portfolio/operations`, `portfolio/commercial-models`, `portfolio/ai`, `portfolio/cloud`). Concept IDs in brackets. Items marked **Recommendation** or **Assumption** are ours, not documented facts.

## 1. The situation behind the RfP

- **3C already holds the fixed-price HANA migration, and it is red.** EUR 1.3m, 2026-10 to 2027-09, 9 FTE, contribution margin −4.0% (EUR −52k), effective rate about EUR 722/day. The bid was priced on documentation that does not reflect the real state. Contingency is already used up. [account/ferrostahl/projects/sap-hana-migration]
- **About 20 of the 40 CDS views do not work.** Nobody knows which ones, and there are no tests and no documentation. The root cause: the views reference tables whose names differ between Oracle and HANA. The HANA test instance (512 GB) is under-dimensioned and has never been tested systematically. [account/ferrostahl/risks/hana-migration-status-and-cds-views]
- **The earlier attempt by the previous provider failed.** Stakeholders call it a failed initiative and a catastrophe, with money spent and no result. Three of five team members quit. [account/ferrostahl/risks/hana-migration-project-outcome]
- **The RfP is the customer's way to reset that contract.** It addresses 3C as the current provider and requests a decision before the first milestone review of the running migration contract. R6 ("no change requests for deficiencies in existing migration documentation") targets exactly our exposure. (RfP §1, §3 R6, header)
- **The customer's internal budget for the HANA migration is EUR 2.4m.** It was approved only as a fixed price, and procurement wants a cost guarantee. A later S/4HANA conversion is expected to be tendered separately in 2028. [account/ferrostahl/initiatives/initiatives-assessment]
- **Strategy of the owners:** consolidate behind one strategic partner, freeze optional IT spend until SAP is stable, then a group-wide S/4HANA template and a SEQ-Master successor from 2028. Innovation budget follows only once TISAX is secured. [account/ferrostahl/commercial/customer-strategy]
- **Decision makers:**
    - Klaus Hartmann owns budget and reporting, thinks in ROI and business cases, and wants hard facts and early bad news.
    - Frank Weber approved the transition and will intervene personally if the cut-over fails.
    - Thomas Wagner is described as rarely available, but he knows everyone in the company.
    - Sevda Aksoy is methodically strong but lacks an internal network and SAP depth.

    [account/ferrostahl/people/klaus-hartmann-assessment] [account/ferrostahl/people/thomas-wagner-assessment] [account/ferrostahl/people/sevda-aksoy-assessment] [account/ferrostahl/risks/transition-outcome]

- **Success criteria (Hartmann):** no production downtime, strict budget adherence, on-time cut-over. [account/ferrostahl/requirements/transition-success-criteria]

## 2. Recommended solution and why the pieces fit (Recommendation)

| Order | Offering                                                               | Bundle                                          | Maturity / status | Role in the bid                                                                          |
| ----- | ---------------------------------------------------------------------- | ----------------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------- |
| 1     | 3C.CleanCore: custom code analysis (Code Factory)                      | portfolio/sap/items/clean-core                  | 8, stable         | R1 baseline: its retire/keep/remediate/move classes map onto works/repair/rebuild/retire |
| 2     | 3C.RISEPath: test automation, rehearsed cut-over, readiness assessment | portfolio/sap/items/rise-path                   | 10, stable        | R2, R3; Lot C readiness assessment                                                       |
| 3     | 3C.FixedScope: milestones, gate, contingency                           | portfolio/commercial-models/items/fixed-scope   | 10, stable        | R6 price model for Lot A                                                                 |
| 4     | 3C.OutcomeShare: fee at risk, bonus-malus                              | portfolio/commercial-models/items/outcome-share | 5, stable         | R7 (Lot A) and the availability fee (Lot B)                                              |
| 5     | 3C.AppRun: SAP application management                                  | portfolio/operations/items/app-run              | 10, stable        | Lot B                                                                                    |
| 6     | 3C.TrustLayer: AI governance and human sign-off                        | portfolio/ai/items/trust-layer                  | 7, stable         | R9 governance                                                                            |

**Why this order:**

- The baseline (1) comes first because everything else depends on it. The documentation risk is what broke our current price.
- The single gate (3) turns that risk into a one-time, evidence-based re-price instead of an open-ended loss.
- RISEPath's rehearsal method (2) carries R3 and R4.
- OutcomeShare (4) answers R7 within the documented 15–30% at-risk band.
- AppRun (5) reuses the Lot A knowledge base, so Lot B has no second handover.
- Lot C reuses the R1 classification, which positions us for the 2028 S/4HANA and template tender.

**What the bundles do not say:** no SAP portfolio item covers a plain database migration (Oracle to HANA, without S/4 conversion) as an explicit service. We combine RISEPath tooling and CleanCore analysis for it, which is our recommendation. **Clearance:** confirm with Emeka Oyelaran (RISEPath) and Franziska Lechner (CleanCore) that their teams staff it.

## 3. Commercial logic (Assumptions, for Deal Desk)

All rates sit inside the 3C rate bands [portfolio/commercial-models/overview/commercial-principles] and the Ferrostahl rate card [account/ferrostahl/commercial/commercial-terms].

| Item                   | Assumption                                                                                                                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lot A effort           | ~1,750 person-days (Feb–Sep 2027, ~9.5 FTE, similar to the current 9 FTE)                                                                                                                                                                     |
| Location mix           | 35% onshore (~EUR 1,250/day mixed consultant / senior / architect), 35% nearshore (EUR 620), 30% offshore (EUR 380)                                                                                                                           |
| Blended rate           | ~EUR 768/day (band EUR 650–1,050 ✔; above the EUR 720 used for earlier fixed prices)                                                                                                                                                          |
| Effort value           | ~EUR 1.34m                                                                                                                                                                                                                                    |
| Risk contingency       | 12% (FixedScope band 8–15%) → **fixed price ~EUR 1.51m**                                                                                                                                                                                      |
| Re-baselining corridor | ±15% at gate G1 → maximum ~EUR 1.73m                                                                                                                                                                                                          |
| Fee at risk            | 25% (~EUR 375k): R1 5%, R3 10%, R4 10% (OutcomeShare band 15–30% ✔)                                                                                                                                                                           |
| Lot B                  | AppRun base fee per package plus an availability fee share of 10–15% after six months of stabilisation. **Not priced:** it needs 12 months of ticket data per the OutcomeShare prerequisite [portfolio/commercial-models/items/outcome-share] |
| Lot C                  | ~120 person-days at ~EUR 900/day → ~EUR 110k fixed (assumption)                                                                                                                                                                               |

**Notes:**

- **Headroom:** the price stays well below the customer's internal EUR 2.4m budget. Never anchor on that figure with the customer.
- **Price rise vs. the running contract:** the new Lot A price is ~16% above the running EUR 1.3m. The account rule says the shortfall is not passed to the customer before the first milestone review [account/ferrostahl/commercial/commercial-terms]. The RfP's own gate mechanism is the legitimate route. **Account leadership must decide whether to accept the price step** or absorb part of it.
- **Benchmark:** procurement benchmarks against the incumbent's blended rate of ~EUR 780/day. We sit at ~EUR 768 ✔.
- **Negotiation room:** up to 6% further onshore discount if Lot B is awarded. Keep it in reserve [account/ferrostahl/commercial/commercial-terms].
- **Margin not verified:** target 20%, account actual 14.3%. We have no cost rates in the bundles, so Finance must check it.

## 4. Approvals needed

1. **Deal Desk.** Total contract value above EUR 1m. Deal Desk lead tier, since it is below EUR 5m. [commercial-principles]
2. **Legal and Finance:**
    - fee-at-risk baselines and the malus cap (non-standard terms)
    - the R6 waiver of change requests for documentation deficiencies
    - the liability cap

    [commercial-principles]

3. **Operations (Vikram Choudhary, AppRun):** the R10 deviation, and whether 2 h P1 restore for runbook-covered classes is deliverable. Note that AutonomousOps has maturity 3, so do not promise it as a product [portfolio/operations/items/autonomous-ops]. Also the 99.95% target, which is the ManagedCloud level, not the AppRun one [portfolio/operations/items/managed-cloud-service-levels].
4. **Offering owners:** clearance to use internal portfolio facts and anonymised references externally. That covers RISEPath, CleanCore, FixedScope (Oliver Brennan), OutcomeShare (Felix Ostermann), AppRun and TrustLayer (Margaux Delacroix).
5. **3C security:** evidence of a TISAX assessment and controls (R8). **Gap: nothing in the selected bundles documents 3C's own TISAX status.** Without it, R8 stays "met, with condition".
6. **HR and Legal**, if we want to recruit incumbent staff (see §6).

## 5. Delivery risks and scope limits

- **Knowledge holders:**
    - Only Cemile Arslan knows which CDS views work. She may leave and is waiting for an offer from 3C [account/ferrostahl/risks/hana-team-staffing].
    - Dieter Grossmann is unlikely to share knowledge, and Wolfgang Krause's follow-up contract is still pending [account/ferrostahl/risks/knowledge-holder-availability], [account/ferrostahl/decisions/2026-07-15-post-cut-over-consulting-contract].
    - Hans-Jürgen Vogel alone knows the OEM mappings in PI/PO [account/ferrostahl/risks/pi-po-mapping-knowledge].
    - → Plan knowledge-capture sessions in the first two weeks. R1 must not depend on one person.
- **R4:** the EDI provider warns that unannounced IDoc or PI/PO changes break OEM flows [account/ferrostahl/risks/interface-change-coordination]. Make joint tests a contractual dependency.
- **R3:** 4 h downtime is not backed by our references (weekend windows; automotive under 40 h per wave). That is why it is "with condition" and confirmed in rehearsal 2. The fallback relies on Oracle staying available, and an Oracle-to-Chemnitz standby replication exists [account/ferrostahl/integrations/oracle-production-to-chemnitz-standby]. **Check** with Basis whether it can carry the 2 h fallback.
- **TISAX:** the open network-segmentation finding can cost Ferrostahl its label. That is not in scope, but any delay in security remediation by 3C becomes our reputational risk [account/ferrostahl/risks/tisax-label-status].
- **Out of scope:** SEQ-Master changes, the group consolidation system, other segments (RfP §2).
- **Data protection:** the DPA must be signed before first access [account/ferrostahl/processes/data-processing-agreement].

## 6. What must not go to the customer

- Our margin, the loss on the running HANA contract, the effective rates and the rate-card internals.
- The negotiation room, the account margin targets and the customer's internal budgets (EUR 2.4m HANA, EUR 4.2m transition).
- Stakeholder assessments, interview quotes and anything about individual employees (names of knowledge holders, Cemile Arslan's job situation, "no Plan B", Weber's intervention).
- The "about half of the CDS views broken" figure. It comes from confidential interviews. The deck relies only on the RfP's own statement that the documentation shows the intended state.
- Criticism of the previous provider.
- Any idea of recruiting Ferrostahl or incumbent staff. If pursued at all, only via HR and Legal, with respect for non-solicitation terms.

## 7. Open decisions

1. Accept the ~16% price step versus the running contract, or absorb part of it (account leadership).
2. Fee at risk: 25% as offered, or the RfP minimum of 20%.
3. Whether to offer the 2 h P1 restore for runbook classes at all (Operations).
4. Lot C timing: December 2027 decision paper vs. an earlier draft for the 2028 budget round.
