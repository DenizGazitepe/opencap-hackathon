# Test proposal skills and bundles locally

The local server serves the Cloudflare Worker's proposal skills and bundle chooser MCP App. The chooser and evidence search use the same Markdown from a local directory or a private Cloudflare R2 bucket. The default sample bundles need Bun and the repo dependencies. You can smoke-test either source without a model account.

## Chat in Codex or ChatGPT Desktop

Select a local Codex chat inside the ChatGPT desktop app. The app launches this server as a local process, so there is no separate terminal to keep open.

To register it on another machine, run `bun install`, then run this from the repo root:

```sh
codex mcp add opencap-local -- "$(command -v bun)" "$PWD/apps/platform/src/local/stdio.ts"
```

In the desktop app, go to **Settings → MCP servers** and select **Restart** if the new connection does not appear. Open a local Codex chat and enter `/mcp` to check for `opencap-local`. Hosted ChatGPT chats connect through remote MCP plugins. [OpenAI desktop MCP setup](https://learn.chatgpt.com/docs/extend/mcp?surface=desktop)

If the installed Codex build lists `enable_mcp_apps` as disabled in `codex features list`, enable it with `codex features enable enable_mcp_apps`, then restart the desktop app and start a fresh chat. The proposal tools can complete the same workflow when the host only shows text. [Codex MCP App UI support](https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md#mcp-app-ui)

## Chat in Claude Desktop

Open **Settings → Developer → Edit Config**. Add this entry under `mcpServers` and preserve other entries. Replace the two paths with the output of `command -v bun` and the absolute path to the repo's `apps/platform/src/local/stdio.ts`. Quit and reopen Claude Desktop. [MCP guide for local desktop servers](https://modelcontextprotocol.io/docs/develop/connect-local-servers)

```json
{
	"mcpServers": {
		"opencap-local": {
			"command": "/absolute/path/to/bun",
			"args": ["/absolute/path/to/opencap-hackathon/apps/platform/src/local/stdio.ts"]
		}
	}
}
```

## Try a desktop chat

> Use the opencap-local MCP server. Read the recommend-bid-strategy skill with read_proposal_skill. Then use retrieve_proposal_evidence for the topics “recovery” and “pricing”. Recommend a short bid strategy and cite the concept IDs. Use the MCP tools for the skill and evidence.

In the chat's tool activity, look for a skill read followed by a retrieval call. The answer should cite `cloud-delivery/recovery` and `commercial/pricing`. The desktop tool returns the original SKILL.md so you can test whether the chat follows the workflow.

You can check the same stdio connection without either desktop app using `bun run test:mcp:local --stdio`.

## Test automatic selection and a quote

With `opencap-local` connected, open a fresh chat in Claude Desktop or a Codex session with MCP Apps enabled. Use this prompt with the default sample bundles:

> Erstelle ein Kundenangebot auf Deutsch für die Migration einer mittelständischen IT-Umgebung in die Cloud. Behandle Wiederherstellungstests, Discovery, Migration und den laufenden Support. Lade den Angebots-Skill über den verbundenen OpenCap-MCP. Ermittle selbst die passenden Wissenspakete und rufe `choose_knowledge` direkt als MCP-Tool auf, damit die Auswahl im Chat erscheint. Erstelle das Angebot im selben Schritt als separates Dokument, das sich in der Seitenleiste öffnen lässt. Verlinke das Dokument im Chat. Gliedere es in Leistungsumfang, Projektphasen, Preisstruktur und nächste Schritte. Setze für fehlende Beträge `[Betrag offen]` ein und ergänze eine separate interne Quellenliste mit Konzept-IDs.

The host should create a separate quote document without a bundle-selection question. Open it in the side preview, then check the separate internal source list for `cloud-delivery/recovery` and `commercial/pricing`. To test an optional change, remove **cloud delivery** in the chooser and select **Änderungen speichern**. Ask for the same recovery and pricing evidence. The tool should cite `commercial/pricing` and report recovery as uncovered. [ChatGPT file preview](https://learn.chatgpt.com/docs/artifacts-viewer?surface=app) · [Claude Artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)

## Use the quote skill in another harness

Load the [same quote skill](../apps/platform/skills/draft-rfp-response/SKILL.md) through the harness's Agent Skills support or OpenCap's `read_proposal_skill` tool. The skill uses whichever document, file, and preview tools the harness provides. A desktop harness may open the document in a side panel. A terminal-only harness can still create an HTML file and provide its path. The MCP chooser can be tested independently where the harness supports MCP Apps. [ChatGPT file preview by surface](https://learn.chatgpt.com/docs/artifacts-viewer?surface=app) · [VS Code integrated browser](https://code.visualstudio.com/docs/agents/agents-tutorial)

## Start the HTTP server for OpenCode

From the repository root, run `bun install` once, then:

```sh
bun run dev:mcp
```

Keep that terminal open. The MCP endpoint is `http://127.0.0.1:4718/mcp` and requires Streamable HTTP clients using MCP `2026-07-28`. Use the stdio entry point with MCP `2025-11-25` clients. Press Ctrl+C to stop the server.

In a second terminal at the repository root, run:

```sh
bun run test:mcp:local
```

The check fetches the chooser HTML through MCP, reads the three skills, compares the returned Markdown, and verifies that a confirmed selection limits subsequent retrieval.

## Try a proposal workflow in OpenCode

Use OpenCode v2.4.4 or newer with a configured model. Launch it in an empty directory with the [provided OpenCode config](../apps/platform/local-data/opencode.json). This keeps the checkout's skill files and bundles outside the OpenCode workspace so you can check what it loads through MCP. [OpenCode MCP setup](https://opencode.ai/docs/mcp-servers/) · [OpenCode v2.4.4 release notes](https://opencode.ai/changelog/v2.4.4)

Run this from the repository root with the server running:

```sh
local_mcp_workspace="$(mktemp -d)"
cp apps/platform/local-data/opencode.json "$local_mcp_workspace/opencode.json"
cd "$local_mcp_workspace"
opencode
```

In OpenCode, use `/mcps` to check that `opencap-local` is connected. Try this prompt:

> We are bidding on a cloud migration with backup recovery and a phased pricing model. Use the connected opencap-local:recommend-bid-strategy skill. Retrieve evidence for “recovery” and “pricing” and cite the concept IDs in a short internal recommendation.

In the tool activity, look for the loaded `recommend-bid-strategy` skill and a call to `retrieve_proposal_evidence`. Look for recovery exercise and restore measurement details from `cloud-delivery/recovery`, and fixed-fee discovery and separate support pricing from `commercial/pricing`. The two concepts should support the recommendation and appear as citations.

To try a bundle limit, ask OpenCode to look up “recovery” with bundle IDs limited to `commercial`. The tool should report that topic as uncovered. To try the drafting skill, provide a short RfP with numbered requirements and ask for an internal bid note and source map using `draft-rfp-response`.

## Use your own test bundles

The default server reads two synthetic sample bundles. To try other data, point it at a folder of shareable test bundles, with one subfolder per bundle and Markdown files beneath it:

```sh
LOCAL_MCP_BUNDLES=/absolute/path/to/test-bundles bun run dev:mcp
```

The server reads the files at startup. Restart it after editing them. Concept IDs use the bundle folder and the relative Markdown path without the `.md` extension. Each response includes the selected bundle IDs, up to three matching concepts per topic, and any topics without a match.

The local server is an unauthenticated test fixture. HTTP listens on loopback, and desktop connections launch their own local processes. The chooser holds one selection per server process. Restart the server to reset its selection. Use synthetic or shareable data. To use different bundles in a desktop app, set `LOCAL_MCP_BUNDLES` in that server's environment settings and restart the connection. Production ranking, identity, and per-account authorization are outside this fixture.

Set `LOCAL_MCP_PORT` when you need a different port. Set the same value for the smoke check and update the URL in the OpenCode config.

## Use a private Cloudflare R2 bucket

Use the stdio entry point for private R2 data so the corpus is available through the desktop client's child process. Create an untracked `.env.r2.local` file with permissions `0600`. Use a Cloudflare API bearer token with R2 read access. The server lists and reads Markdown at startup, so restart it after the bucket contents change. The local MCP process can return the Markdown available to its token, so configure it only for bundles the tester can read. [Cloudflare R2 object API](https://developers.cloudflare.com/api/resources/r2/subresources/buckets/subresources/objects/)

```dotenv
CLOUDFLARE_ACCOUNT_ID=<account ID>
CLOUDFLARE_API_TOKEN=<read-only API token>
LOCAL_MCP_R2_BUCKET=<bucket name>
# Optional path before account/ or portfolio/ in each object key.
LOCAL_MCP_R2_PREFIX=<prefix>
```

Omit `LOCAL_MCP_R2_PREFIX` when the bundles are at the bucket root. Set `LOCAL_MCP_R2_JURISDICTION` for a jurisdiction-specific bucket. Leave `LOCAL_MCP_BUNDLES` unset. Objects follow the platform's `<account|portfolio>/<bundle-name>/<file-path>.md` layout. For example, `portfolio/cloud/recovery.md` has bundle ID `portfolio/cloud` and concept ID `portfolio/cloud/recovery`. The server skips OKF index files and the bundle-level log. Startup fails if it finds no matching concepts.

For desktop, add `--env-file=/absolute/path/to/.env.r2.local` before the `stdio.ts` argument in your MCP server configuration, then restart the connection.

To verify a known R2 document over the same stdio transport the desktop client uses, set a topic that matches the document, its concept ID, and the path to the Markdown you expect it to return:

```sh
MCP_SMOKE_TOPIC=recovery \
MCP_SMOKE_CONCEPT=portfolio/cloud/recovery \
MCP_SMOKE_MARKDOWN_FILE=/absolute/path/to/recovery.md \
  bun --env-file=.env.r2.local apps/platform/test/local-smoke.ts --stdio --r2
```

The check reads all three proposal skills, calls `retrieve_proposal_evidence`, and compares the returned Markdown to your expected file by SHA-256. For an empty test bucket, upload the included [recovery fixture](../apps/platform/local-data/bundles/cloud-delivery/recovery.md) and [pricing fixture](../apps/platform/local-data/bundles/commercial/pricing.md) at `portfolio/cloud-delivery/recovery.md` and `portfolio/commercial/pricing.md` under a test prefix. With that prefix configured, `--r2` without the three `MCP_SMOKE_*` values verifies both documents and the bundle filter.

## Use the hosted MCP

Use the platform URL from the deployed Alchemy stack with `/mcp` appended. The server requires an OpenCap agent session bearer token and Streamable HTTP over MCP `2026-07-28`. The Cloudflare API token is only for infrastructure or local R2 access. Start by calling `whoami`, `list_bundles`, and then `choose_knowledge` with an eligible bundle. That verifies identity, data access, and the App resource before testing a quote.

- **Claude Desktop.** Add a remote custom connector. Where Claude offers API-key sign-in with `Authorization: Bearer`, enter the OpenCap agent session token there. A Claude plugin can package the proposal skills alongside the remote connector for the desktop Chat tab. Test the connector's protocol negotiation and inline view before distributing it. [Claude remote connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) · [Claude plugins](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)
- **ChatGPT.** A plugin can package the same skills and remote MCP. The hosted connector's authentication options require OAuth for private data. OpenCap would need OAuth discovery and an authorization flow that maps the user to the existing agent permissions. Public submission also requires verifying the endpoint and adding the verified app domain to the UI resource metadata. [ChatGPT connector authentication](https://developers.openai.com/api/docs/guides/custom-mcp-server) · [OpenAI plugin submission](https://developers.openai.com/plugins/deploy/submission) · [UI resource metadata](https://developers.openai.com/plugins/reference)
