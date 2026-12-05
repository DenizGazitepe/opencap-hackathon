# Source map: Ferrostahl RfP FS-IT-2026-117

**3C internal.** Maps each claim in the bid presentation (A) and the internal bid note (B) to its requirement and its evidence. Concept IDs are the canonical IDs returned by the Proposal Intelligence MCP server for Delphine Achterberg's session. All of them were opened with `read_concept` and logged as allowed in that session's access log. Types: **Fact** = documented in a concept, **RfP** = stated by the customer, **Rec.** = our recommendation, **Assump.** = our assumption, **Gap** = no evidence found.

## Claims in the bid presentation (A)

| Claim | Requirement | Where in A | Type | Evidence |
|---|---|---|---|---|
| C01 | Lot A, Lot C | Summary | Fact | portfolio/sap/items/rise-path (differentiators: standardized packages, >180 S/4HANA transformations since 2019) |
| C02 | R1, R9 | Summary, Commitment, Lot A | Fact | portfolio/sap/items/clean-core (custom code analysis with usage data; >1.2 million objects analysed) |
| C03 | R2 | Commitment, Compliance | Fact | portfolio/sap/items/rise-path (scope: automated testing, cut-over rehearsals) |
| C04 | Lot C | Summary, Lot C, Commercial | Fact | portfolio/sap/items/rise-path (readiness assessment, path recommendation) |
| C05 | R1, R6 | Summary, Commitment, Commercial | Fact | portfolio/commercial-models/items/fixed-scope (milestone payments, >300 contracts with standard templates) |
| C06 | R6 | Commitment, Commercial | Fact | portfolio/commercial-models/items/fixed-scope (8–15% risk contingency from historical data) |
| C07 | R7 | Commitment, Commercial | Fact | portfolio/commercial-models/items/outcome-share (15–30% of fees at risk, capped malus, independent verification) |
| C08 | Lot B | Summary, Lot B, Commercial | Fact | portfolio/operations/items/app-run (SAP AMS scope; >450 applications under management) |
| C09 | Lot B, R10 | Summary, Lot B | Fact | portfolio/operations/overview/delivery-network (follow-the-sun handovers 06/14/22 UTC; Kraków major incident hub) |
| C10 | R10 | Lot B, Compliance, Deviations | Fact | portfolio/operations/items/app-run-service-levels (P1 15 min / 4 h, 24/7 for P1, 99.9%) |
| C11 | R10 | Lot B, Commercial, Deviations | Fact | portfolio/commercial-models/references/outcome-share-utilities-availability-pilot |
| C12 | Lot C | Summary, Lot C | Fact | portfolio/sap/items/rise-path (Bluefield, Brownfield, Greenfield) |
| C13 | R5, Lot B | Team, References | Fact | portfolio/operations/references/app-run-chemicals-sap-ams (knowledge base, P1 −58%, tickets −34%) |
| C14 | R8, R9 | Team, Compliance | Fact | portfolio/ai/items/trust-layer (release gates; sign-off by named, accountable people) |
| C15 | R1, R9 | Lot A, Lot C, References | Fact | portfolio/sap/references/clean-core-chemicals-custom-code-reduction (62% retired; regression 14 → 5 weeks) |
| C16 | R3 | Deviations, References | Fact | portfolio/sap/items/rise-path ("weekend-length downtime"); portfolio/sap/references/rise-path-automotive-global-template (<40 h per wave) |
| C17 | R3, R9 | Compliance, References | Fact | portfolio/sap/references/rise-path-pharma-validated-conversion (three dress rehearsals; validation effort −30%; 1,900 → 640 objects) |
| C18 | R4 | Compliance | Rec. | Our recommendation, built on the mitigation ideas in account/ferrostahl/risks/interface-change-coordination. The customer-facing wording does not quote the concept. |
| C19 | R6 | Compliance, References | Fact | portfolio/commercial-models/references/fixed-scope-automotive-erp-migration (cost within 1.5%; change requests <5%) |

### Customer statements used in A (from the RfP, not from bundles)

| Statement in A | RfP section |
|---|---|
| Documentation describes the intended, not a verified, state | §1 |
| 40 CDS views, R1–R11 targets, Lots A–C, out of scope | §2, §3 |
| Payment terms and indexation per the framework agreement; day rates and location mix requested | §4 |
| Group template discussion from 2028 | §2 Lot C |

### Recommendations, assumptions and gaps in A

| Item in A | Type | Note |
|---|---|---|
| Dates (kick-off 1 Feb, cut-over 19–20 Jun, decision paper 15 Dec 2027) | Assump. | Depend on award in January 2027 |
| Milestone payment split 15/20/20/30/15 | Rec. | Within FixedScope mechanics; Deal Desk to confirm |
| ±15% re-baselining corridor; 25% at risk split 5/10/10 | Rec. | Within FixedScope and OutcomeShare bands; Legal and Finance sign-off needed |
| 35/35/30 location mix | Assump. | See B §3 |
| 2 h P1 restore for runbook classes; 99.95% after six months | Rec. | Not standard; Operations approval needed (B §4) |
| R8 TISAX evidence | Gap | No 3C TISAX status in the selected bundles |
| Prices | Withheld | Not disclosed until Deal Desk approval |

## Claims in the internal bid note (B)

| Claim in B | Section | Type | Evidence |
|---|---|---|---|
| Running HANA contract: EUR 1.3m, red, −4.0% margin, ~EUR 722/day, priced on wrong docs | §1 | Fact | account/ferrostahl/projects/sap-hana-migration |
| ~20 of 40 CDS views broken, no tests or docs, table-name cause, 512 GB test instance | §1 | Fact | account/ferrostahl/risks/hana-migration-status-and-cds-views |
| Previous attempt failed; 3 of 5 team members quit | §1 | Fact | account/ferrostahl/risks/hana-migration-project-outcome |
| RfP targets the running contract | §1 | RfP + Rec. | RfP header, §3 R6; our reading |
| HANA budget EUR 2.4m; S/4 tender expected 2028; transition budget EUR 4.2m | §1, §6 | Fact | account/ferrostahl/initiatives/initiatives-assessment |
| Owners' strategy (one partner, spend freeze, 2028 template, SEQ-Master successor) | §1 | Fact | account/ferrostahl/commercial/customer-strategy |
| Stakeholder positions | §1 | Fact | account/ferrostahl/people/klaus-hartmann-assessment, account/ferrostahl/people/thomas-wagner-assessment, account/ferrostahl/people/sevda-aksoy-assessment, account/ferrostahl/risks/transition-outcome |
| Success criteria: no downtime, budget, on time | §1 | Fact | account/ferrostahl/requirements/transition-success-criteria |
| Offering maturity, status and owners | §2, §4 | Fact | portfolio/sap/items/clean-core, portfolio/sap/items/rise-path, portfolio/commercial-models/items/fixed-scope, portfolio/commercial-models/items/outcome-share, portfolio/operations/items/app-run, portfolio/ai/items/trust-layer, portfolio/sap/overview/portfolio-team |
| No explicit DB-migration-only offering | §2 | Gap | No such item found in portfolio/sap |
| Rate bands, Deal Desk tiers, Legal and Finance sign-off | §3, §4 | Fact | portfolio/commercial-models/overview/commercial-principles |
| Ferrostahl rate card, EUR 720 fixed-price basis, EUR 780 incumbent benchmark, 6% room, 20% / 14.3% margins, no pass-through rule | §3, §6 | Fact | account/ferrostahl/commercial/commercial-terms |
| Price, effort and mix figures | §3 | Assump. | Our calculation |
| OutcomeShare prerequisite: 12 months of ticket data; six-month stabilisation | §3 | Fact | portfolio/commercial-models/items/outcome-share, portfolio/commercial-models/items/outcome-share-contract-mechanics |
| AutonomousOps maturity 3 | §4 | Fact | portfolio/operations/items/autonomous-ops |
| ManagedCloud availability 99.95% | §4 | Fact | portfolio/operations/items/managed-cloud-service-levels |
| 3C TISAX status | §4 | Gap | Not documented in the selected bundles |
| Knowledge holders (Arslan, Grossmann, Krause, Vogel) | §5 | Fact | account/ferrostahl/risks/hana-team-staffing, account/ferrostahl/risks/knowledge-holder-availability, account/ferrostahl/decisions/2026-07-15-post-cut-over-consulting-contract, account/ferrostahl/risks/pi-po-mapping-knowledge |
| EDI provider warning on interface changes | §5 | Fact | account/ferrostahl/risks/interface-change-coordination |
| Oracle standby replication to Chemnitz | §5 | Fact | account/ferrostahl/integrations/oracle-production-to-chemnitz-standby |
| TISAX label risk from network segmentation | §5 | Fact | account/ferrostahl/risks/tisax-label-status |
| DPA before first access | §5 | Fact | account/ferrostahl/processes/data-processing-agreement |
| Account risks overview | §5 | Fact | account/ferrostahl/commercial/risks |

## Access decisions in this session

- **Principal:** Delphine Achterberg, bid manager, team `ferrostahl`. Effective scope: the six bundles above.
- **Allowed:** every concept listed in this map (rule "The Ferrostahl account team owns the Ferrostahl bundle." for `account/ferrostahl`; "Portfolios … open to every 3C employee." for portfolios).
- **Denied:** one test read of a confidential `account/alutech` concept (competitor wall). Nothing from it is used. `account/alutech`, `portfolio/robotics` and `portfolio/web` were not selected, and nothing from them is used.
- The full per-call log is available to admins via `GET /api/admin/access-log?sessionId=…`.
