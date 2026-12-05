# Access policy

Who may see and change which sensitivity level of which knowledge bundle. The policy is data: each line below is a row in `access_rules`, kept in [`config/access-policy.json`](../apps/platform/config/access-policy.json), applied with `bun run register:bundles` (or `--policy-only`) and replaced through the admin API (`PUT /api/admin/access-rules`). Adding a persona or changing a rule never needs a code change.

## Rules

| #   | Subject            | Bundles              | Levels       | Effect      | Reason                                                                                               |
| --- | ------------------ | -------------------- | ------------ | ----------- | ---------------------------------------------------------------------------------------------------- |
| 1   | Everyone           | `portfolio/*`        | all          | allow read  | Portfolios describe what 3C sells and are open to every 3C employee.                                 |
| 2   | Everyone           | `account/*`          | public       | allow read  | Public account facts (company profile, published strategy) are high-level and may be used by anyone. |
| 3   | Team Ferrostahl    | `account/ferrostahl` | all          | allow write | The account team owns its bundle and works with all of it.                                           |
| 4   | Team AluTech       | `account/alutech`    | all          | allow write | The account team owns its bundle and works with all of it.                                           |
| 5   | Team SAP portfolio | `portfolio/sap`      | all          | allow write | The portfolio team maintains its bundle.                                                             |
| 6   | Team AluTech       | `account/ferrostahl` | confidential | deny read   | Competitor: never confidential Ferrostahl content, whatever other rules say.                         |
| 7   | Team Ferrostahl    | `account/alutech`    | confidential | deny read   | Competitor: never confidential AluTech content, whatever other rules say.                            |

## What the personas get

| Persona                                      | Own account     | Other account      | Portfolios | May change           |
| -------------------------------------------- | --------------- | ------------------ | ---------- | -------------------- |
| Delphine Achterberg (Ferrostahl bid manager) | Ferrostahl: all | AluTech: public    | all        | `account/ferrostahl` |
| Teodoro Landvik (AluTech bid manager)        | AluTech: all    | Ferrostahl: public | all        | `account/alutech`    |
| Claudia Mertens (SAP portfolio lead)         | none            | both: public       | all        | `portfolio/sap`      |
| A new employee without a team                | none            | both: public       | all        | nothing              |

## Decisions beyond the basics

- **Other accounts get `public` only, not `internal`.** The challenge allows "high-level, non-confidential data". In the account bundles, `internal` holds customer specifics (stakeholders, system landscape, relationship history, requirements), not high-level facts. A stricter line costs little, since every bid still has all portfolios and the customer's public profile.
- **Explicit deny rules between competitors.** Rules 2 to 4 already keep confidential content in the owning team. The deny rules make the hard line hold even if someone later adds a broad allow rule, because a matching deny always wins.
- **Reserved files need every level.** `index.md` and `log.md` have no sensitivity but list the titles and descriptions of every concept, including confidential ones. They are served only to readers of every level of that bundle. Everyone else gets the file list, filtered to what they may read.
- **Unlabelled content is confidential.** A concept without a valid `sensitivity` is treated as `confidential`, so a missing label fails closed.
- **Writing needs every level.** A subject may change a bundle only if it may write all of its levels. Writers therefore cannot overwrite files they cannot see, and a write cannot reveal that a hidden file exists.
- **Agents publish nothing.** Every concept an agent writes must be `confidential`, so no rewrite, copy, or delete-and-recreate within a bundle (accidental or injected) can move content to a level another team may read. Copies across bundles stay safe while write access goes only to a bundle's owner team, as in the rules above. Lowering a concept's sensitivity is an admin action in the console.

## How it is enforced

- **Every call is checked on the server.** All MCP tools and the `/api/bundles` routes go through one service, `BundleAccess`, which evaluates the rules for the session's user on each call. Nothing in a prompt can widen access: identity comes only from the session token, and the tools have no other route to storage.
- **Default deny.** Access needs a matching allow rule and no matching deny rule.
- **The selection limits the agent.** Content is served only from the bundles the session has selected (`choose_knowledge` / `confirm_knowledge`). Changing the selection applies from the next call.
- **Hidden looks the same as missing.** Bundles and files a session may not see fail exactly like ones that do not exist, so their ids, titles and paths never leak.
- **Every decision is logged.** Each decision is written to `access_log` with the deciding rule and its reason, per session. Admins export the log from `/api/admin/access-log?sessionId=…`, and an agent reads its own with the `access_log` tool. Admin console sessions manage every bundle and are not bound by this policy.
