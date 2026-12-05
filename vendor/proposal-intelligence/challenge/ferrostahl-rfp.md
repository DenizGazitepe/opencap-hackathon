# Request for Proposal FS-IT-2026-117

## SAP Core Completion: One Database, One Truth, One Cut-over

| | |
|---|---|
| Issuer | Ferrostahl Group, Procurement (Klaus Hartmann, Head of Procurement) with IT (Thomas Wagner, IT Leader) and the Transition Office (Sevda Aksoy, Transition Manager) |
| Addressed to | Ferrostahl's current IT service provider (3C) and one further invited bidder |
| Issue date | 2026-11-17 |
| Questions until | 2026-12-04 |
| Response due | 2026-12-18, 12:00 CET |
| Planned decision | Before the first milestone review of the running migration contract (Q1 2027) |
| Language / currency | English / EUR, net, excluding VAT |

> This document is the *customer's* request. It is the example RfP for the hackathon (demos in T2, T3 and T5). It contains only what a customer would put into an RfP; the supplier is expected to know more about Ferrostahl than what is written here.

---

## 1. Why we are writing this RfP

Ferrostahl runs its core logistics, sales, production planning and finance processes on one SAP ERP system (internally called LogiCore) that has been in production since 2001. The system is operated on an Oracle database. A first attempt to move it to SAP HANA did not deliver the intended result. The documentation we have describes the *intended* state of that work, not a verified one.

At the same time we are changing our IT service provider. The cut-over from the previous provider to 3C is planned for early 2027. Our plants produce around the clock for automotive OEMs, and our customers audit us under TISAX.

We have spent enough on effort and too little on results. With this RfP we want to buy **a finished SAP HANA migration and a provable state of our SAP core**, not hours. We expect bidders to take a clear position and to put their own money behind it.

## 2. Scope

| Lot | Content | Type |
|---|---|---|
| **A. HANA Completion** | Complete the migration of LogiCore from Oracle to SAP HANA: verified analysis of the existing migration work (including the Core Data Services views), target landscape (development, quality, production), custom code and interfaces, Fiori applications for key users, cut-over, hypercare | Mandatory |
| **B. Run on HANA** | Operation of the HANA-based LogiCore from go-live: incident, problem, change and release management, SAP Basis, monitoring. Price model is part of the proposal | Mandatory |
| **C. Path beyond HANA** | Decision basis for the planned S/4HANA conversion and the group-wide template discussion from 2028: recommended path, effort and risk corridor, handling of custom code | Optional, will be scored |

Out of scope: the group consolidation system, IT of other Ferrostahl segments, the production sequencing system (SEQ-Master) *as an object of change*. SEQ-Master and the OEM integration are, however, **dependencies** that must not be disturbed (see R4).

## 3. Requirements

We deliberately set demanding targets. A bidder may not accept a target, but must then say so and explain why.

| ID | Requirement | Measurable target |
|---|---|---|
| **R1** | **Verified baseline.** Every existing migration artefact in scope (all 40 CDS views, relevant custom programs and tables, interfaces) is classified as *works / repair / rebuild / retire* with reproducible, automated evidence | Within 15 working days of kick-off; 100% of the 40 CDS views; at least 95% of in-scope custom objects |
| **R2** | **No silent regressions.** Automated regression tests for the business-critical processes (order processing, picking, shipping, MRP, invoice verification, payment run) run before every release into quality and before cut-over | At least 90% of critical process variants covered; results visible to Ferrostahl at all times |
| **R3** | **Cut-over.** Production runs on HANA with a short, planned window and a tested way back | Production-relevant downtime of at most 4 hours; fallback to Oracle within 2 hours; at least 3 full dress rehearsals |
| **R4** | **Do not touch what works.** The interface to SEQ-Master and the IDoc flows through the integration middleware to our OEM customers stay stable | 0 lost or duplicated IDocs and 0 interface-caused line stops in rehearsals and in the cut-over |
| **R5** | **Knowledge continuity.** No single point of knowledge. All findings, mappings and decisions are captured in a searchable knowledge base that Ferrostahl keeps after the contract | Each critical area known by at least 2 named people at the bidder by month 3; knowledge base handed over at exit |
| **R6** | **Price certainty.** Binding fixed price for Lot A with milestones tied to evidence. Re-baselining is allowed once, at a single, evidence-based gate | Total cap per lot; re-baselining corridor stated up front; no change requests for deficiencies in existing migration documentation |
| **R7** | **Skin in the game.** A share of the fee depends on measured results | At least 20% of the Lot A fee at risk on R1, R3 and R4 |
| **R8** | **Security and data protection.** Data protection agreement signed before any data access; access to production data only in line with our TISAX requirements; no production data in public AI services | Evidence of controls before first data access |
| **R9** | **Smart delivery, safe delivery.** Bidders state where AI and automation are used in analysis, testing and documentation. No experiments on production. Humans sign off every result that is used for decisions | Expected productivity gain stated and evidenced; governance of AI use described |
| **R10** | **Run quality (Lot B).** Round-the-clock coverage with strong service levels | P1 response within 15 minutes, restore within 2 hours; availability of at least 99.95% per month |
| **R11** | **Timeline.** HANA in production without colliding with the provider cut-over in early 2027 | Production on HANA by 2027-06-30; hypercare until 2027-09-30 |

## 4. Commercial requirements

- Indicate price per lot, split by phase and milestone. State the day rates and the location mix behind the price.
- State the contract model you propose for each lot and why it fits. Combinations are welcome.
- Payment terms and indexation as in the existing framework agreement.
- Any deviation from R1–R11 must be listed in a deviation table with justification and the price effect.

## 5. What we want to see in the response

1. **One-page executive summary** with your central promise.
2. **A "Bold Commitment"**: the one commitment you are willing to back financially, and how we can verify it.
3. **Approach per lot** with phases, milestones, acceptance criteria and dependencies.
4. **Compliance matrix** for R1–R11 (met / partly met / not met, with evidence).
5. **Team and knowledge concept**, including how you avoid dependence on individuals.
6. **At least three verifiable references** of comparable scope. Anonymised references are acceptable.
7. **Commercial proposal** and deviation table.
8. **Risk register** with the five risks you consider most critical for us and your mitigation.

The response may be delivered as a presentation. Every statement about your own capabilities, references and numbers must be traceable.

## 6. Evaluation criteria

| Criterion | Weight |
|---|---|
| Delivery certainty (R1–R4, R11, risk handling) | 30% |
| Commercial attractiveness and risk sharing (R6, R7, Lot B model) | 25% |
| Approach and use of innovation (R2, R9, Lot C) | 20% |
| Knowledge continuity and fit to Ferrostahl's situation (R5, R8) | 15% |
| References and credibility | 10% |

Ferrostahl rewards bold, specific and verifiable positions. Generic text, unsupported superlatives and promises that are not backed by the bidder's own capabilities will be scored down.
