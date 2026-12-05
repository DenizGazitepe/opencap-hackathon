# Internal Bid Note: Ferrostahl RfP FS-IT-2026-117

**CONFIDENTIAL. 3C internal only. Never send to the customer.**

|                     |                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Prepared for        | Delphine Achterberg, bid manager, Team ferrostahl                                                                   |
| Prepared on         | 2026-12-05 (agent draft, for review)                                                                                |
| Response due        | 2026-12-18, 12:00 CET                                                                                               |
| Knowledge selection | account/ferrostahl, portfolio/sap, portfolio/operations, portfolio/commercial-models, portfolio/ai, portfolio/cloud |
| Access decisions    | all reads allowed in this session; no denials (see C-source-map, access log)                                        |

---

## 1. What the RfP does not say: context

- **We are bidding on our own red project.** 3C already runs the fixed-price SAP HANA migration: EUR 1.3m, 9 FTE, period 2026-10 to 2027-09, health **red**, contribution margin **−4% (EUR −52k)**. It runs at an effective rate of about EUR 722/day. The bid assumed reuse of existing work that does not exist. `account/ferrostahl/projects/sap-hana-migration`
- **The real CDS status:** 40 views were delivered and about 20 of them work. None have tests or documentation. The main cause is that the views reference Oracle table names that differ on HANA. Only Cemile Arslan, at the incumbent, knows which views work, and none of that is written down. Dieter Grossmann told her to abandon the broken views. `account/ferrostahl/risks/hana-migration-status-and-cds-views`, `account/ferrostahl/decisions/2026-07-15-cds-views-development`
- **The HANA test instance has only 512 GB RAM** and is considered under-sized. It has never been systematically tested. `account/ferrostahl/risks/hana-migration-status-and-cds-views`
- **Key persons:** transition success depends on Dieter Grossmann (SAP Basis, incumbent) and Wolfgang Krause (SEQ-Master, freelancer). Our knowledge transfer programme is **amber** because access to Grossmann is limited. A 6-month post-cut-over contract for Krause is still pending budget from Klaus Hartmann. `account/ferrostahl/risks/knowledge-holder-availability`, `account/ferrostahl/projects/knowledge-transfer-programme`, `account/ferrostahl/decisions/2026-07-15-post-cut-over-consulting-contract`
- **SEQ-Master is fragile:** it runs on one unvirtualised Windows 2008 R2 server with no spare parts, and the USB-serial adapter to the PLC is held together with tape. A failure stops the line. This is out of scope as a change object, but it is a real threat to R4 and to our at-risk fee. `account/ferrostahl/risks/seq-master-server-availability`
- **TISAX:** an open network-segmentation finding could cost Ferrostahl its TISAX label, and with it OEM supply. The CISO fears that 3C will deprioritise security findings. `account/ferrostahl/risks/tisax-label-status`
- **Politics:** Klaus Hartmann says there is "no Plan B". Frank Weber will intervene personally if the transition fails. Hartmann's success criteria: no production downtime, no hidden costs, on-time cut-over. `account/ferrostahl/risks/transition-outcome`, `account/ferrostahl/people/klaus-hartmann`
- **Competition:** Orvanta Transformation Partners was runner-up in the 2026 re-tender and is known for a large S/4HANA reference base and aggressive fixed prices. We _assume_ Orvanta is the "one further invited bidder", but this is not confirmed. `account/ferrostahl/commercial/competitors`
- **Owner strategy:** consolidate suppliers behind one strategic partner, freeze optional spend until the SAP transition is stable, then evaluate a group S/4HANA template and a SEQ-Master successor from 2028. `account/ferrostahl/commercial/customer-strategy`

## 2. Recommended strategy: why the pieces fit

1. **Turn our weakness into the offer.** R1 (verified baseline) plus R6 (one evidence-based re-baselining gate) is exactly the mechanism we lacked in the current contract. A bid that leads with _proof before promise_ is credible, because the customer already knows the documentation describes an intended state. It also lets us price the real scope transparently instead of absorbing the gap again.
2. **Accept the bold parts we control; deviate openly where we cannot prove them.** R1, R2, R4, R5, R7 and R11 are under our control and backed by portfolio evidence, so we accept them with fee at risk. We deviate on R3 (4 h for 3.8 TB is unproven) and R10 (our standard is 4 h restore and 99.9%). Ferrostahl scores down promises that are not backed. An honest deviation table beats Orvanta's likely blanket "yes".
3. **Combine Lot A and Lot B.** AppRun after hypercare is the documented successor of a RISEPath-style project (`portfolio/operations/items/app-run`). Winning Lot B unlocks the 6% onshore discount lever (`account/ferrostahl/commercial/commercial-terms`) and supports the owner's single-partner strategy.
4. **Use Lot C as a bridge to 2028.** A fixed-price assessment (RISEPath readiness plus CleanCore custom-code analysis) reuses the R1 baseline and positions 3C for the template discussion.
5. **Contain R4 risk outside our scope.** Our at-risk fee depends on SEQ-Master and the OEM flows. We must make SEQ-Master server stability (virtualisation, spare adapters) an explicit customer dependency. Our own SEQ-Master stabilisation engagement should do this before cut-over (`account/ferrostahl/requirements/seq-master-virtualization-before-cut-over`, title only, not opened). We already own PI/PO support, so IDoc reconciliation is in our hands: project green, 24% margin (`account/ferrostahl/projects/pi-po-integration-takeover`).

### Sequencing and dependencies

| Step                | Depends on                                                                                     | Owner                                    |
| ------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------- |
| R1 baseline (15 WD) | Read access to LogiCore DEV/QA/PRD metadata; Cemile Arslan available for verification sessions | 3C + Ferrostahl IT                       |
| Gate                | R1 report; joint review with Thomas Wagner and Sevda Aksoy                                     | Joint                                    |
| Build               | Test landscape sizing decision (512 GB HANA test instance)                                     | Ferrostahl infra (Markus Schneider) + 3C |
| Freeze window       | Date of the provider cut-over from ITSC Süd                                                    | Transition Office                        |
| Dress rehearsals    | Production-like copy; SEQ-Master server stable                                                 | Ferrostahl + 3C                          |
| Cut-over            | Go/no-go with IT lead; Krause and Grossmann reachable                                          | Joint                                    |

## 3. Commercial assumptions (recommendation, NOT approved)

- **Rate basis:** the framework rate card has a blended account rate of EUR 860/day. Previous fixed prices were calculated at about EUR 720/day, and procurement benchmarks against the incumbent's blended rate of about EUR 780/day. `account/ferrostahl/commercial/commercial-terms`
- **Indicative Lot A calculation (assumption, to be validated by the delivery lead):**
    - Effort of about 1,650 person-days over 2027-01 to 2027-09. This is derived from today's 9 FTE average, with Fiori and regression automation added.
    - Location mix: 10% architect (1,620), 15% senior onshore (1,380), 15% consultant onshore (1,050), 25% nearshore (620), 35% offshore (380). That gives a blended rate of about **EUR 815/day**, inside the 3C blended band of 650–1,050 (`portfolio/commercial-models/overview/commercial-principles`).
    - Base effort ≈ EUR 1.345m. Adding a 12% risk contingency (FixedScope band 8–15%, `portfolio/commercial-models/items/fixed-scope`) gives an indicative **fixed price of ≈ EUR 1.51m**, of which 20% (≈ EUR 0.30m) is at risk.
    - Re-baselining corridor −10% / +15%, so the **indicative cap is ≈ EUR 1.73m**.
- **Tension to resolve:** commercial terms say the current shortfall must _not_ be passed on to the customer before the first milestone review. Ferrostahl's decision is planned _before_ that review. Pricing the new Lot A above today's EUR 1.3m must be justified only by new scope, meaning R2, R3 rehearsals, Fiori and at-risk mechanics, never by recovering past losses. **The Deal Desk lead and the account lead have to decide this.**
- **At-risk share:** 20% is inside the OutcomeShare band of 15–30%. The malus is capped at the at-risk amount. `portfolio/commercial-models/items/outcome-share`
- **Lot B:** fixed monthly fee with service credits. An outcome-linked component only after 12 months, because OutcomeShare on AppRun needs at least 12 months of ticket data, and none exists for LogiCore on HANA. **Evidence gap:** ticket volumes and incident history of the incumbent are needed to size Lot B. No price is proposed yet.
- **Lot C:** about 8 weeks and about 160 PD, onshore-heavy, ≈ EUR 160k fixed price. This is an assumption.
- **Discount lever:** up to a further 6% on onshore rates if Lot B is awarded. Keep it in reserve for the negotiation round; do not put it into the first offer.

## 4. Approvals still needed

| Item                                                                                           | Approver                                                                                 | Basis                                                                                                               |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Offer > EUR 1m TCV                                                                             | Deal Desk lead (≤ EUR 5m) or Commercial Board if Lot A + multi-year Lot B exceeds EUR 5m | `portfolio/commercial-models/overview/commercial-principles`                                                        |
| 20% fee at risk, outcome baseline, malus cap                                                   | Legal + Finance                                                                          | same                                                                                                                |
| No change requests for documentation deficiencies                                              | Legal + delivery lead                                                                    | RfP R6; our own risk                                                                                                |
| R3 position (4 h conditional on rehearsal 1)                                                   | SAP technical lead (HANA DB migration technique for 3.8 TB)                              | **Evidence gap:** no near-zero-downtime technique is documented in the bundles; the reference shows < 40 h per wave |
| R10 enhanced tier (2 h restore, 99.95%)                                                        | Operations offering owner (Vikram Choudhary)                                             | `portfolio/operations/items/app-run-service-levels`                                                                 |
| Release of anonymised references                                                               | Offering owners (RISEPath, CleanCore, FixedScope, AppRun)                                | references are marked `internal`                                                                                    |
| Disclosure of landscape facts in the deck (3.8 TB, 15 s flat file, current SLA 99.5% / 30 min) | Bid manager                                                                              | the customer's own data, marked `internal`                                                                          |
| Named staff per critical area (R5)                                                             | Resource management                                                                      | not in the bundles                                                                                                  |

## 5. Withhold from the customer

- All margins, effective rates, contribution margins and the health status of our projects
- The rate-card discount room (6%) and the procurement benchmark (EUR 780)
- The competitor assessment (Orvanta, Integron, Pelagrin, Rechenwerk, ITSC Süd)
- Stakeholder statements and assessments (Hartmann's "no Plan B", Weber intervening, judgements of the former consultant)
- Named individuals at the incumbent and freelancers (Arslan, Grossmann, Krause) as risk factors. In the deck they appear only as "knowledge sits with a few people".
- The CDS view count (about 20 of 40 working) and its cause. The deck states only that we will verify all 40.
- SEQ-Master hardware details and the TISAX finding

## 6. Open questions for the customer (clarification window has closed; raise them in the presentation or negotiation)

1. The exact date and freeze window of the provider cut-over.
2. Whether "production-relevant downtime" in R3 excludes the nightly batch window.
3. Whether Ferrostahl will secure the availability of today's knowledge holders through the cut-over.
4. Who owns hosting and database redundancy after go-live, because it decides whether 99.95% is reachable.
