# opencap-hackathon

Our solution to the **Proposal Intelligence** challenge of the AI Hackathon by START Stuttgart at Capgemini (5 December 2026).

The problem statement, knowledge bundles and example RfP are copied into `vendor/proposal-intelligence/` as plain files.

> All data in `vendor/proposal-intelligence/` is artificial. The companies, people, systems, prices, references and contracts are invented.

## The problem in short

We work for the fictional IT supplier **Cumulus Cloud Consulting (3C)**. 3C's teams keep their knowledge in **knowledge bundles** (Google OKF 0.2: folders of Markdown concepts with frontmatter and relative links). The goal is a platform that lets an **OpenCode** agent use these bundles so a non-technical sales colleague can get from a customer's RfP to a credible, bold draft response, without leaking sensitive customer information to the wrong people.

The five tasks (full details in [`vendor/proposal-intelligence/challenge/README.md`](vendor/proposal-intelligence/challenge/README.md)):

| # | Build | Demo |
|---|---|---|
| T1 | A platform to register knowledge bundles (full-text search, link navigation, open by concept ID) | Architecture, principles, adding a bundle; all nine bundles registered |
| T2 | A UI / agent-facing interface to pick bundles and connect them to a local OpenCode agent, with no CLI, config or restart | Search an RfP topic, find the bundle, connect the agent, ask a question |
| T3 | A skill that combines knowledge across bundles into a sourced recommendation | "What are our USPs for the Ferrostahl RfP, and what should be our strategy?" |
| T4 | Access management enforced at the data/tool layer, policy as data, per-session access log | Shown implicitly in T5 (Ferrostahl vs. AluTech personas, probes, prompt injection) |
| T5 | A complete proposal for the Ferrostahl RfP: bid presentation (HTML), internal bid note, source map, plus an AluTech negative-control run | Results and reasoning steps |

**Hard rules:** never leak confidential Ferrostahl content to an AluTech persona (or vice versa), and no hard-coded answers, personas or test strings in prompts, skills or code.

## Repository layout

| Path | Contents |
|---|---|
| `vendor/proposal-intelligence/` | Challenge material (plain copy): `challenge/`, `bundles/`, `solution/`. Read-only for us. |
| `evidence/` | *(to come)* One subfolder per task, T1–T5 |

## Getting started

```sh
git clone https://github.com/DenizGazitepe/opencap-hackathon.git
```

How to start the platform will be documented here as it is built.
