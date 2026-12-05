/* oxlint-disable effect/noGlobals -- a dev-only mock host outside the platform, like a platform adapter */
/**
 * Local preview of the workspace view (`ChooseKnowledgeView.ts`) without a
 * deploy: a mock MCP Apps host that loads the view in a sandboxed iframe,
 * answers its JSON-RPC calls and plays a simulated agent run from sample
 * data. Nothing here talks to the platform or its database.
 *
 *     bun run preview:view   →   http://localhost:4319
 */
import { chooseKnowledgeView } from "../src/mcp/ChooseKnowledgeView.ts";
import { checkClaims, type MappedClaim, renderSourceMap } from "../src/proposal/SourceMap.ts";

const PORT = Number(process.env["PORT"]) || 4319;

const bundles = [
	{
		id: "account/ferrostahl",
		name: "Beispielkunde",
		kind: "account",
		concepts: 14,
		access: "full",
		picked: true,
		reason: "Kunde der Ausschreibung",
	},
	{
		id: "portfolio/sap",
		name: "SAP",
		kind: "portfolio",
		concepts: 22,
		access: "full",
		picked: true,
		reason: "Migration im Kern der Anforderungen",
	},
	{
		id: "portfolio/operations",
		name: "Operations",
		kind: "portfolio",
		concepts: 12,
		access: "full",
		picked: true,
		reason: "Betrieb und SLAs",
	},
	{
		id: "portfolio/commercial-models",
		name: "Commercial Models",
		kind: "portfolio",
		concepts: 8,
		access: "full",
		picked: true,
		reason: "Preis- und Vertragsmodell",
	},
	{
		id: "portfolio/cloud",
		name: "Cloud",
		kind: "portfolio",
		concepts: 10,
		access: "full",
		picked: false,
		reason: null,
	},
	{
		id: "account/alutech",
		name: "Anderer Kunde",
		kind: "account",
		concepts: 11,
		access: "none",
		picked: false,
		reason: null,
	},
];

const concepts = [
	[
		"portfolio/sap/sample-migration-factory",
		"portfolio/sap",
		"Migrationsfabrik (Beispiel)",
		"public",
	],
	[
		"portfolio/sap/sample-cutover-rehearsal",
		"portfolio/sap",
		"Cut-over-Generalprobe (Beispiel)",
		"internal",
	],
	[
		"portfolio/operations/sample-run-model",
		"portfolio/operations",
		"Betriebsmodell 24/7 (Beispiel)",
		"public",
	],
	[
		"portfolio/operations/sample-sla-catalogue",
		"portfolio/operations",
		"SLA-Katalog (Beispiel)",
		"internal",
	],
	[
		"portfolio/commercial-models/sample-milestones",
		"portfolio/commercial-models",
		"Meilensteinzahlung (Beispiel)",
		"internal",
	],
	[
		"account/ferrostahl/sample-context",
		"account/ferrostahl",
		"Kundenkontext (Beispiel)",
		"confidential",
	],
	[
		"account/ferrostahl/sample-stakeholders",
		"account/ferrostahl",
		"Entscheider (Beispiel)",
		"confidential",
	],
] as const;

const searches = [
	"migration approach downtime",
	"cut-over rehearsal fallback",
	"run model service desk",
	"sla availability restore",
	"milestone payment risk share",
	"customer context decision",
];

const claims: Array<MappedClaim> = [
	{
		id: "C01",
		requirement: "R1",
		statement: "Erprobte Migrationsfabrik",
		kind: "fact",
		draft: "bid-presentation",
		audience: "customer",
		concepts: [concepts[0][0]],
		cited: [
			{
				id: concepts[0][0],
				title: concepts[0][2],
				sensitivity: "public",
				evidence: "opened",
			},
		],
	},
	{
		id: "C02",
		requirement: "R3",
		statement: "Zwei Generalproben vor dem Cut-over",
		kind: "fact",
		draft: "bid-presentation",
		audience: "customer",
		concepts: [concepts[1][0]],
		cited: [
			{
				id: concepts[1][0],
				title: concepts[1][2],
				sensitivity: "internal",
				evidence: "opened",
			},
		],
	},
	{
		id: "C03",
		requirement: "R10",
		statement: "Wiederherstellung binnen 4 Stunden",
		kind: "recommendation",
		draft: "bid-presentation",
		audience: "customer",
		concepts: [],
		cited: [],
	},
	{
		id: "C04",
		requirement: "R12",
		statement: "Keine Referenz für die Archivanbindung",
		kind: "gap",
		draft: "bid-note",
		audience: "internal",
		concepts: [],
		cited: [],
	},
	{
		id: "C05",
		requirement: null,
		statement: "Entscheider bevorzugen Festpreis",
		kind: "fact",
		draft: "bid-note",
		audience: "internal",
		concepts: [concepts[6][0]],
		cited: [
			{
				id: concepts[6][0],
				title: concepts[6][2],
				sensitivity: "confidential",
				evidence: "opened",
			},
		],
	},
];

const drafts = {
	"bid-presentation": {
		name: "bid-presentation",
		title: "Angebotspräsentation (Beispiel)",
		format: "html",
		audience: "customer",
		claims: 3,
		content:
			'<!doctype html><html><body style="font:15px system-ui;margin:0;background:#f4f5f7">' +
			'<section style="background:#111;color:#fff;padding:48px"><h1 style="margin:0">Angebot (Beispiel)</h1><p>Vorschau mit Beispieldaten</p></section>' +
			'<section style="background:#fff;margin:16px;padding:24px;border-radius:12px"><h2>R1 · Migration</h2><p>Erfüllt. Erprobte Migrationsfabrik <sup>C01</sup></p></section>' +
			'<section style="background:#fff;margin:16px;padding:24px;border-radius:12px"><h2>R3 · Cut-over</h2><p>Bedingt erfüllt. Zwei Generalproben vor dem Cut-over <sup>C02</sup></p></section>' +
			'<section style="background:#fff;margin:16px;padding:24px;border-radius:12px"><h2>R10 · Wiederherstellung</h2><p>Vorschlag: 4 Stunden <sup>C03</sup></p></section></body></html>',
	},
	"bid-note": {
		name: "bid-note",
		title: "Interne Bid Note (Beispiel)",
		format: "markdown",
		audience: "internal",
		claims: 2,
		content:
			"# Interne Bid Note (Beispiel)\n\n**Vertraulich.** Vorschau mit Beispieldaten.\n\n## Empfehlung\n\n- Migration und Betrieb als ein Paket anbieten\n- Cut-over nur mit zwei Generalproben zusagen\n\n## Offene Punkte\n\n| Punkt | Status |\n|---|---|\n| Preisfreigabe | offen |\n| Archivanbindung (C04) | Lücke |\n",
	},
	"source-map": {
		name: "source-map",
		title: "Source Map",
		format: "markdown",
		audience: "internal",
		claims: 0,
		content: renderSourceMap({
			user: "Beispielnutzer (bid-manager)",
			sessionId: "preview",
			claims,
			totals: { searches: searches.length, opened: concepts.length, denied: 1 },
			generatedAt: new Date().toISOString(),
		}),
	},
} as const;

const fixtures = {
	task: "Angebot zur Ausschreibung (Vorschau)",
	user: "Beispielnutzer · bid-manager",
	bundles,
	concepts,
	searches,
	drafts,
	check: checkClaims(claims),
};

const host = String.raw`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>Workspace-View &#xb7; Vorschau</title>
<style>
	body { margin: 0; font: 13px system-ui, sans-serif; display: grid; grid-template-columns: minmax(0, 800px) 320px; gap: 20px; align-items: start; padding: 20px; background: #f1f2f4; color: #16181d; }
	body.dark { background: #0e0f11; color: #eee; }
	iframe { width: 100%; border: 0; height: 600px; background: transparent; }
	aside { position: sticky; top: 20px; align-self: start; display: grid; gap: 10px; }
	button { font: inherit; padding: 8px 12px; border-radius: 8px; border: 1px solid #ccc; background: #fff; cursor: pointer; }
	.dark button { background: #222; color: #eee; border-color: #444; }
	button.primary { background: #111; color: #fff; border-color: #111; }
	h3 { margin: 6px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: #888; }
	#log { font: 11.5px ui-monospace, monospace; max-height: 60vh; overflow: auto; display: grid; gap: 6px; }
	#log div { padding: 6px 8px; border-radius: 6px; background: rgba(127,127,127,0.12); white-space: pre-wrap; word-break: break-word; }
	#log .msg { background: #e6efff; color: #1d3f99; }
	.dark #log .msg { background: #1d2a4d; color: #b8cbff; }
	@media (max-width: 1100px) { body { grid-template-columns: 1fr; } aside { position: static; order: -1; grid-template-columns: repeat(3, auto); align-items: center; } aside strong, aside h3, #log { grid-column: 1 / -1; } #log { max-height: 160px; } }
</style></head>
<body>
<iframe id="view" sandbox="allow-scripts allow-same-origin" src="/view"></iframe>
<aside>
	<strong>Mock-Host (kein Server, Beispieldaten)</strong>
	<button class="primary" id="run">Agentenlauf simulieren</button>
	<button id="reset">Zur&#xfc;cksetzen</button>
	<button id="theme">Hell / Dunkel</button>
	<h3>Was die View an den Host schickt</h3>
	<div id="log"></div>
</aside>
<script>
var F = window.FIXTURES;
var frame = document.getElementById("view");
var theme = "light", timers = [], ws;
function fresh() { return { selection: F.bundles.filter(function (b) { return b.picked; }).map(function (b) { return b.id; }), steps: [], drafts: [], searches: [], opened: [], denied: 0, check: null }; }
ws = fresh();
function now() { return new Date().toISOString(); }
function log(text, cls) { var d = document.createElement("div"); if (cls) d.className = cls; d.textContent = text; var l = document.getElementById("log"); l.insertBefore(d, l.firstChild); }
function post(msg) { frame.contentWindow.postMessage(msg, "*"); }
function step(id, label, status, detail) {
	var s = ws.steps.filter(function (x) { return x.id === id; })[0];
	if (!s) { s = { id: id }; ws.steps.push(s); }
	s.label = label; s.status = status; s.detail = detail || null; s.updatedAt = now();
}
function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
function run() {
	timers.forEach(clearTimeout); timers = [];
	var keep = ws.selection; ws = fresh(); ws.selection = keep;
	later(200, function () { step("scope", "RfP gelesen", "done", "12 Anforderungen"); step("evidence", "Evidenz sammeln", "running", "6 Themen"); });
	F.searches.forEach(function (q, i) { later(700 + i * 250, function () { ws.searches.push({ query: q, hits: 2 + (i % 4), at: now() }); }); });
	F.concepts.forEach(function (c, i) {
		later(2300 + i * 300, function () {
			if (ws.selection.indexOf(c[1]) < 0) { ws.denied++; return; }
			ws.opened.push({ id: c[0], bundle: c[1], title: c[2], sensitivity: c[3], at: now() });
		});
	});
	later(4600, function () { step("evidence", "Evidenz sammeln", "done", ws.opened.length + " Konzepte ge\u00f6ffnet"); step("draft", "Pr\u00e4sentation und Bid Note schreiben", "running"); });
	later(7000, function () { addDraft("bid-presentation"); });
	later(8000, function () { addDraft("bid-note"); addDraft("source-map"); ws.check = F.check; step("draft", "Pr\u00e4sentation und Bid Note schreiben", "done"); step("check", "Quellen pr\u00fcfen", "running"); });
	later(9200, function () { step("check", "Quellen pr\u00fcfen", "done", "1 L\u00fccke offen"); });
}
function addDraft(name) {
	var d = F.drafts[name];
	ws.drafts = ws.drafts.filter(function (x) { return x.name !== name; });
	ws.drafts.push({ name: d.name, title: d.title, format: d.format, audience: d.audience, claims: d.claims, size: d.content.length, updatedAt: now() });
}
function activity() {
	var qs = {}; ws.searches.forEach(function (s) { qs[s.query] = 1; });
	return { selection: ws.selection, steps: ws.steps, drafts: ws.drafts, searches: ws.searches, opened: ws.opened,
		totals: { searches: Object.keys(qs).length, opened: ws.opened.length, denied: ws.denied }, check: ws.check };
}
function ok(id, structured) { post({ jsonrpc: "2.0", id: id, result: { content: [{ type: "text", text: JSON.stringify(structured) }], structuredContent: structured } }); }
window.addEventListener("message", function (e) {
	var m = e.data; if (!m || m.jsonrpc !== "2.0" || e.source !== frame.contentWindow) return;
	if (m.method === "ui/initialize") {
		post({ jsonrpc: "2.0", id: m.id, result: { protocolVersion: "2026-01-26", hostInfo: { name: "mock-host" }, hostContext: { theme: theme } } });
	} else if (m.method === "ui/notifications/initialized") {
		post({ jsonrpc: "2.0", method: "ui/notifications/tool-result", params: { structuredContent: { task: F.task, user: F.user, bundles: F.bundles } } });
	} else if (m.method === "ui/notifications/size-changed") {
		frame.style.height = Math.max(200, m.params.height + 8) + "px";
	} else if (m.method === "tools/call") {
		var name = m.params.name, args = m.params.arguments || {};
		if (name !== "session_activity") log("tools/call " + name + " " + JSON.stringify(args));
		if (name === "session_activity") ok(m.id, activity());
		else if (name === "confirm_knowledge") { ws.selection = args.bundles; ok(m.id, { selection: args.bundles }); }
		else if (name === "read_draft") {
			var d = F.drafts[args.name];
			if (d) ok(m.id, { name: d.name, title: d.title, format: d.format, audience: d.audience, content: d.content });
			else post({ jsonrpc: "2.0", id: m.id, result: { isError: true, content: [{ type: "text", text: "not found" }] } });
		} else post({ jsonrpc: "2.0", id: m.id, error: { code: -32601, message: "unknown tool" } });
	} else if (m.method === "ui/message") {
		var c = m.params.content, text = Array.isArray(c) ? c.map(function (x) { return x.text; }).join(" ") : c && c.text;
		log("Nachricht an den Agenten:\n" + text, "msg");
		post({ jsonrpc: "2.0", id: m.id, result: {} });
		if (/erstelle/i.test(text)) run();
	} else if (m.id !== undefined) {
		log(m.method + " " + JSON.stringify(m.params || {}));
		post({ jsonrpc: "2.0", id: m.id, result: {} });
	}
});
document.getElementById("run").onclick = run;
document.getElementById("reset").onclick = function () { timers.forEach(clearTimeout); timers = []; ws = fresh(); frame.src = "/view"; };
document.getElementById("theme").onclick = function () {
	theme = theme === "light" ? "dark" : "light";
	document.body.className = theme === "dark" ? "dark" : "";
	post({ jsonrpc: "2.0", method: "ui/notifications/host-context-changed", params: { theme: theme } });
};
</script>
</body></html>`;

Bun.serve({
	port: PORT,
	fetch(request) {
		const { pathname } = new URL(request.url);
		if (pathname === "/view") {
			return new Response(chooseKnowledgeView, { headers: { "content-type": "text/html" } });
		}
		const page = host.replace(
			"<script>",
			`<script>window.FIXTURES = ${JSON.stringify(fixtures)};</script><script>`,
		);
		return new Response(page, { headers: { "content-type": "text/html" } });
	},
});
console.log(`Workspace view preview on http://localhost:${PORT}`);
