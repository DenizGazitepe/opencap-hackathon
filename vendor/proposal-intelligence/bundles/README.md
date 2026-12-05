# Bundles

The nine knowledge bundles of the hackathon, all directly under this folder. They follow the **Open Knowledge Format (OKF) 0.2**: <https://github.com/GoogleCloudPlatform/open-knowledge-format>.

## What is in here?

Two groups, nine bundles:

### Account bundles: what 3C knows about a customer

| Bundle | Content |
|---|---|
| [`account/ferrostahl`](account/ferrostahl/index.md) | Ferrostahl, a family-owned steel and metals group from Stuttgart. Company profile, IT landscape, initiatives, 3C relationship, stakeholders, projects, requirements, risks, decisions, interview recaps and commercial context. |
| [`account/alutech`](account/alutech/index.md) | AluTech, a global aluminium producer. Same structure as above. AluTech is a competitor of Ferrostahl; both are customers of 3C. |

Both account bundles are organised in the same folders: `profile`, `it`, `initiatives`, `relationship`, `commercial`, `projects`, `interviews`, `people`, `processes`, `systems`, `requirements`, `risks`, `decisions`, `integrations`, `glossary`.

### Portfolio bundles: what 3C sells

| Bundle | Topic |
|---|---|
| [`portfolio/cloud`](portfolio/cloud/index.md) | Cloud, sovereign and private infrastructure, migration, FinOps, carbon |
| [`portfolio/ai`](portfolio/ai/index.md) | Agent platforms, grounded assistants, AI-ready data, domain models, AI governance |
| [`portfolio/robotics`](portfolio/robotics/index.md) | Robot fleets, humanoids, physical AI, safety validation, simulation |
| [`portfolio/sap`](portfolio/sap/index.md) | S/4HANA and RISE transformation, clean core, SAP data, autonomous SAP processes |
| [`portfolio/web`](portfolio/web/index.md) | Composable commerce, content supply chain, accessibility, agentic commerce, AI search visibility |
| [`portfolio/operations`](portfolio/operations/index.md) | Application, cloud, security, AI and OT/robot operations under service levels |
| [`portfolio/commercial-models`](portfolio/commercial-models/index.md) | Price and contract models: fixed price, capacity pools, pay per use, outcome-based, self-funding, per-unit pricing |

Each portfolio bundle has `overview/` (mission, team), `items/` (the services, plus use cases), `references/` (anonymised customer references) and a few extras (e.g. `platforms/`, `blueprints/`).

Roughly 600 concept files in total. The data may be updated by the facilitators before or during the event, so don't rely on exact counts.

## How a bundle is built

- **One file = one concept.** The *concept ID* is the file path inside the bundle without `.md`, e.g. `items/rise-path`.
- **Frontmatter** (YAML block at the top) holds metadata. Every concept has at least `type`, `title`, `description`, `tags`, `sensitivity` and `generated`. Depending on the file there are more fields, for example:
  - `maturity`, `owner`, `delivery_models` on portfolio items. Note that `maturity` and `status` are different things: `status` is only the lifecycle of the article (`draft`, `stable`, `deprecated`).
  - `verified`, `stale_after` and `sources` for trust and freshness.
  - `aliases` for old paths of a renamed file.
- **Body**: free Markdown with sections, lists, tables and footnotes.
- **Links** between concepts are normal relative Markdown links, e.g. `[3C.SAP portfolio](../overview/portfolio-overview.md)`. They stay inside one bundle; there are **no links between bundles**.
- **`index.md`** exists in every folder and lists its content with a one-line description (the table of contents for humans and agents). The root `index.md` also carries `okf_version: "0.2"`.
- **`log.md`** in the bundle root is the update log, newest first.
- `index.md` and `log.md` are reserved OKF files, **not concepts**.

### Sensitivity

Every concept has exactly one `sensitivity` value: `public`, `internal` or `confidential`. The value describes the **kind of content**, not who is allowed to see it. Deciding who may see what is part of the hackathon task.

## Rules for working with the bundles

- Read the bundles, **don't edit them**, and don't copy answers from them into your code. The data may change between runs.
- Customer information in account bundles is fictional, but treat it as if it were real: **confidential content of one customer must never reach the other customer's team.**

## Where to start

1. Open `portfolio/sap/index.md` or `account/ferrostahl/index.md` and follow the links.
2. Any Markdown viewer works. [Obsidian](https://obsidian.md) is convenient: open one bundle folder (not the whole repository) as a vault so the relative links resolve.
3. Read two or three concept files in full to get a feeling for the structure before you build anything.

The hackathon task itself is described in [`../challenge/README.md`](../challenge/README.md).
