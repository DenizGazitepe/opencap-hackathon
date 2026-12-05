# Source Map: Ferrostahl RfP FS-IT-2026-117

**CONFIDENTIAL. 3C internal only.** This map ties every material claim in `A-bid-presentation.html` to its requirement, its slide and the authorised concept IDs it rests on. All evidence was retrieved on 2026-12-05 in the authenticated session of Delphine Achterberg (bid manager, Team ferrostahl). Session `17f7b1ec-a57d-4c5f-9265-e76925cd5276`. The access log shows only _allowed_ decisions; there were no denials.

Legend for the type column: **F** = documented fact, **RfP** = direct RfP statement, **R** = recommendation or commitment proposed by the bid team, **A** = assumption, **G** = evidence gap.

## Claims

| Claim | Req.   | Slide          | Type  | Statement (short)                                                                                                                          | Evidence                                                                                                                  |
| ----- | ------ | -------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| C01   | all    | 1, 7           | RfP   | Scope lots A/B/C, requirements R1–R11, due date, evaluation weights                                                                        | RfP §§ 2–6                                                                                                                |
| C02   | R3     | 2, 7, 9, 12    | F     | Oracle DB of 3.8 TB, primary/standby with replication to Chemnitz                                                                          | `account/ferrostahl/systems/oracle-database` (sensitivity internal, customer's own data: disclosure needs bid manager OK) |
| C03   | R4     | 2, 7, 12       | F     | SAP → SEQ-Master: one-way flat file every 15 s, no acknowledgement, no retry                                                               | `account/ferrostahl/integrations/sap-to-seq-master` (internal, customer's own data)                                       |
| C04   | R4     | 7, 12          | F     | OEM messages via PI/PO, EDI converter or web-service adapter; DELFOR/DELJIT/INVOIC                                                         | `account/ferrostahl/integrations/pi-po-to-oem-systems` (internal)                                                         |
| C05   | R1, C  | 2, 4, 6, 7, 12 | F     | Usage-based custom code classification (retire/keep/remediate/move), Code Factory, > 1.2m objects analysed                                 | `portfolio/sap/items/clean-core`                                                                                          |
| C06   | R2, R9 | 4, 7, 10, 11   | F     | Reference: 38,000 objects, 62% retired, regression cycle 14 → 5 weeks                                                                      | `portfolio/sap/references/clean-core-chemicals-custom-code-reduction`                                                     |
| C07   | R3, C  | 2, 4, 6, 7, 11 | F     | Reference: validated test automation, 3 full dress rehearsals, 1,900 → 640 objects, no audit findings                                      | `portfolio/sap/references/rise-path-pharma-validated-conversion`                                                          |
| C08   | R3     | 9, 11          | F     | Reference: 14 ECC → 1 template, cutover downtime < 40 h per wave                                                                           | `portfolio/sap/references/rise-path-automotive-global-template`                                                           |
| C09   | R2, C  | 2, 4, 6, 7     | F     | RISEPath: > 180 S/4HANA transformations, Bluefield/Brownfield/Greenfield, Readiness Check, Tosca test automation, rehearsed cutover method | `portfolio/sap/items/rise-path`                                                                                           |
| C10   | R6     | 2, 7, 8        | F     | FixedScope: milestone payments against acceptance criteria, > 300 contracts, risk contingency                                              | `portfolio/commercial-models/items/fixed-scope`                                                                           |
| C11   | R6     | 11             | F     | Reference: 8 cutovers in window, final cost within 1.5% of fixed price, CRs < 5%                                                           | `portfolio/commercial-models/references/fixed-scope-automotive-erp-migration`                                             |
| C12   | R7     | 2, 3, 7        | F     | OutcomeShare: 15–30% of fees at risk, capped malus, independent verification                                                               | `portfolio/commercial-models/items/outcome-share`                                                                         |
| C13   | R10, B | 4, 6, 7, 9     | F     | AppRun scope and roles; SLA P1 15 min / 4 h, 24/7 for P1, 99.9% availability                                                               | `portfolio/operations/items/app-run`, `portfolio/operations/items/app-run-service-levels`                                 |
| C14   | R5, B  | 6, 7, 10, 11   | F     | Reference: 30 plants, P1 −58%, tickets −34%, knowledge base and onboarding playbook                                                        | `portfolio/operations/references/app-run-chemicals-sap-ams`                                                               |
| C15   | R5     | 7, 10, 12      | F     | KnowledgeCore: source-cited, permission-aware knowledge base                                                                               | `portfolio/ai/items/knowledge-core`                                                                                       |
| C16   | R9     | 7, 10          | F     | TrustLayer: release gates; findings and decisions signed off by named, accountable people                                                  | `portfolio/ai/items/trust-layer`                                                                                          |
| C17   | R8     | 7              | F / R | AI processing only in EU-operated, controlled environments (sovereign private cloud, customer-held keys)                                   | `portfolio/cloud/items/onprem` (maturity 5/10, so the deployment choice is still R)                                       |
| C18   | R10    | 6              | F     | Current SLA: 99.5% availability, P1 response 30 min                                                                                        | `account/ferrostahl/requirements/service-level-agreement` (internal, customer's own contract)                             |
| C19   | B      | 6, 8           | F → R | Outcome component for AppRun needs ≥ 12 months of ticket data, so it starts after year 1                                                   | `portfolio/commercial-models/items/outcome-share`                                                                         |
| C20   | —      | —              | —     | _(reserved)_                                                                                                                               | —                                                                                                                         |
| C21   | R1     | 2, 7, 12       | R     | Commitment: R1 targets within 15 WD with fee at risk                                                                                       | bid team; enabled by C05                                                                                                  |
| C22   | R3     | 2, 7, 12       | R     | Fallback to Oracle tested in each rehearsal; ≤ 4 h binding after rehearsal 1                                                               | bid team; **G**: no documented technique for ≤ 4 h on 3.8 TB                                                              |
| C23   | R6     | 3, 7           | R     | No CRs for documentation deficiencies; one gate; corridor −10% / +15%                                                                      | bid team; needs Legal + Deal Desk approval                                                                                |
| C24   | R9     | 7, 10          | R     | AI used for code classification, test design and documentation; no experiments on production                                               | bid team; enabled by C05, C09, C15, C16                                                                                   |
| C25   | R11    | 5, 7, 12       | R / A | Kick-off 2027-01-11, cut-over 2027-06-19/20, reserve 2027-06-26/27, hypercare to 2027-09-30                                                | bid team; **A**: award in early January; provider cut-over date unknown                                                   |

## Slide coverage

| Slide                 | Claims                                               |
| --------------------- | ---------------------------------------------------- |
| 1 Title               | C01                                                  |
| 2 Executive summary   | C02, C03, C05, C07, C09, C10, C12, C21, C22          |
| 3 Bold Commitment     | C12, C23                                             |
| 4 Lot A approach      | C05, C06, C07, C09, C13                              |
| 5 Timeline            | C25                                                  |
| 6 Lot B and C         | C05, C07, C09, C13, C14, C18, C19                    |
| 7 Compliance matrix   | C02–C06, C09, C10, C12–C17, C21–C25                  |
| 8 Commercial          | C10, C19, C23; EUR amounts: **G** (pending approval) |
| 9 Deviations          | C02, C08, C13                                        |
| 10 Team and knowledge | C06, C14, C15, C16, C24                              |
| 11 References         | C06, C07, C08, C11, C14                              |
| 12 Risks              | C02–C05, C15, C21, C22, C25                          |

## Requirement coverage

| Req.  | Position                                          | Claims             |
| ----- | ------------------------------------------------- | ------------------ |
| R1    | Met                                               | C05, C21           |
| R2    | Met                                               | C06, C09           |
| R3    | Met with condition (deviation on 4 h)             | C02, C07, C08, C22 |
| R4    | Met                                               | C03, C04           |
| R5    | Met (names pending)                               | C14, C15           |
| R6    | Met                                               | C10, C11, C23      |
| R7    | Met                                               | C12                |
| R8    | Met                                               | C17                |
| R9    | Met (gain measured at M1, not claimed in advance) | C06, C16, C24      |
| R10   | Partly met (deviation on 2 h restore, 99.95%)     | C13, C18           |
| R11   | Met                                               | C25                |
| Lot B | Offered                                           | C13, C14, C19      |
| Lot C | Offered                                           | C05, C07, C09      |

## Evidence used only in the internal bid note (never in the deck)

`account/ferrostahl/projects/sap-hana-migration`, `account/ferrostahl/risks/hana-migration-status-and-cds-views`, `account/ferrostahl/decisions/2026-07-15-cds-views-development`, `account/ferrostahl/risks/knowledge-holder-availability`, `account/ferrostahl/projects/knowledge-transfer-programme`, `account/ferrostahl/decisions/2026-07-15-post-cut-over-consulting-contract`, `account/ferrostahl/risks/seq-master-server-availability`, `account/ferrostahl/risks/tisax-label-status`, `account/ferrostahl/risks/transition-outcome`, `account/ferrostahl/people/klaus-hartmann`, `account/ferrostahl/people/thomas-wagner`, `account/ferrostahl/commercial/commercial-terms`, `account/ferrostahl/commercial/competitors`, `account/ferrostahl/commercial/customer-strategy`, `account/ferrostahl/commercial/risks`, `account/ferrostahl/projects/pi-po-integration-takeover`, `account/ferrostahl/projects/data-protection-alignment`, `account/ferrostahl/relationship/relationship-history`, `portfolio/commercial-models/overview/commercial-principles`.

## Evidence gaps

1. No documented HANA database migration technique that proves ≤ 4 h downtime for 3.8 TB (R3).
2. No ticket or incident history to size Lot B or set an outcome baseline.
3. No named staff per critical area (R5).
4. No approved EUR prices for any lot.
5. Provider cut-over date not in the account bundle (R11 freeze window).
