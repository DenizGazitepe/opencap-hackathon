/**
 * The MCP Apps view for `choose_knowledge`: the user's workspace for one
 * proposal task. Claude renders it in a sandboxed iframe and talks to it over
 * postMessage (JSON-RPC, MCP Apps 2026-01-26).
 *
 * It opens with the bundles the agent picked, then polls `session_activity`
 * and shows live what the agent does: the steps it reports, every search and
 * opened concept (denied requests only as a count), and the drafts it saves,
 * including the source map the platform builds. The user acts in it, and each
 * action has an effect: toggling a bundle changes the session's selection at
 * once (`confirm_knowledge`) and tells the agent; instructions and quick
 * actions go to the agent as a user message (`ui/message`).
 *
 * Styled after the Lio product demos (see the `reference-to-code` skill).
 * Light and dark follow the host theme.
 *
 * The page is a raw template: no `${}` and no backticks inside it.
 */
export const chooseKnowledgeView = String.raw`<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
	:root {
		--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
		color-scheme: light;
		--card: #ffffff; --panel: #ffffff; --line: #e7e9ee; --rule: #eef0f3; --hover: #f6f7f9; --sunk: #f7f8fa;
		--ink: #16181d; --ink-2: #4b5363; --ink-3: #8a909b;
		--accent: #3b6cf6; --blue: #3b6cf6; --blue-bg: #ebf0ff;
		--ok: #1a8754; --ok-bg: #e5f5ec; --wait: #a15c00; --wait-bg: #fdf1dc; --bad: #b42318; --bad-bg: #fde8e7;
		--primary: #111214; --on-primary: #ffffff;
		--icon-mix: 13%; --icon-ink: 0%;
		--shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 12px 32px -16px rgba(16, 24, 40, 0.14);
	}
	[data-theme="dark"] {
		color-scheme: dark;
		--card: #17171b; --panel: #17171b; --line: rgba(255, 255, 255, 0.16); --rule: rgba(255, 255, 255, 0.1); --hover: rgba(255, 255, 255, 0.05); --sunk: rgba(255, 255, 255, 0.04);
		--ink: rgba(255, 255, 255, 0.96); --ink-2: rgba(255, 255, 255, 0.74); --ink-3: rgba(255, 255, 255, 0.52);
		--accent: #4d84ff; --blue: #a3c0ff; --blue-bg: rgba(77, 132, 255, 0.22);
		--ok: #7ee2a4; --ok-bg: rgba(48, 209, 88, 0.18); --wait: #ffd27a; --wait-bg: rgba(255, 184, 64, 0.18); --bad: #ff9b93; --bad-bg: rgba(255, 90, 80, 0.18);
		--primary: #ffffff; --on-primary: #0e0f11;
		--icon-mix: 24%; --icon-ink: 45%;
		--shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 20px 50px -30px rgba(0, 0, 0, 0.6);
	}
	* { box-sizing: border-box; }
	html, body { margin: 0; background: transparent; }
	body {
		font: 13px/1.45 "Inter Variable", Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
		font-feature-settings: "ss01", "cv11"; letter-spacing: -0.005em; -webkit-font-smoothing: antialiased;
		color: var(--ink); padding: 4px 2px 6px;
	}
	button, input { font: inherit; color: inherit; }
	button { background: none; border: 0; padding: 0; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
	button:focus-visible, input:focus-visible { outline: none; box-shadow: 0 0 0 1.5px var(--accent), 0 0 0 4px color-mix(in srgb, var(--accent) 20%, transparent); }
	.r:focus-visible { box-shadow: inset 0 0 0 1.5px var(--accent); }
	svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; flex: none; }

	.card { max-width: 760px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; box-shadow: var(--shadow); padding: 20px 20px 16px; overflow: hidden; }
	.hd { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; margin-bottom: 14px; }
	.tt { font-size: 18px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; text-wrap: balance; }
	.st { color: var(--ink-3); font-size: 12.5px; margin-top: 3px; }
	.hd-r { display: flex; gap: 8px; align-items: center; flex: none; }
	.icon-btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; color: var(--ink-3); }
	.icon-btn:hover { background: var(--hover); color: var(--ink); }

	.pill { display: inline-flex; align-items: center; gap: 7px; height: 26px; padding: 0 11px; border-radius: 999px; font-size: 12px; font-weight: 500; white-space: nowrap; background: var(--blue-bg); color: var(--blue); font-variant-numeric: tabular-nums; }
	.pill i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
	.pill.run i { animation: pul 0.7s ease-in-out infinite alternate; }
	.pill.ok { background: var(--ok-bg); color: var(--ok); }
	.pill.wait { background: var(--wait-bg); color: var(--wait); }
	.pill svg { width: 12px; height: 12px; stroke-width: 2.2; }

	.steps { list-style: none; margin: 0 0 14px; padding: 12px 14px; border: 1px solid var(--line); border-radius: 14px; background: var(--sunk); display: grid; gap: 7px; }
	.steps li { display: flex; align-items: baseline; gap: 9px; }
	.steps .dot { width: 16px; height: 16px; border-radius: 50%; flex: none; display: grid; place-items: center; transform: translateY(3px); }
	.steps .dot svg { width: 10px; height: 10px; stroke-width: 2.6; }
	.steps .done .dot { background: var(--ok-bg); color: var(--ok); }
	.steps .running .dot { background: var(--blue-bg); color: var(--blue); }
	.steps .running .dot::after { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; animation: pul 0.7s ease-in-out infinite alternate; }
	.steps .failed .dot { background: var(--bad-bg); color: var(--bad); }
	.steps .skipped .dot { background: var(--rule); color: var(--ink-3); }
	.steps .lb { font-weight: 500; }
	.steps .skipped .lb { color: var(--ink-3); }
	.steps .dt { color: var(--ink-3); font-size: 12px; }
	.steps .empty { color: var(--ink-3); }

	.tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--rule); margin-bottom: 0; }
	.tab { position: relative; padding: 8px 10px 10px; color: var(--ink-3); font-weight: 500; display: inline-flex; gap: 6px; align-items: center; }
	.tab .n { font-size: 11px; padding: 1px 6px; border-radius: 999px; background: var(--rule); color: var(--ink-2); font-variant-numeric: tabular-nums; }
	.tab[aria-selected="true"] { color: var(--ink); }
	.tab[aria-selected="true"]::after { content: ""; position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px; border-radius: 2px; background: var(--ink); }
	.tab:hover { color: var(--ink); }
	.pane { padding-top: 10px; }

	.rows { position: relative; padding: 2px 0; }
	.rows::before { content: ""; position: absolute; left: 17px; top: 26px; bottom: 26px; width: 1px; background: var(--line); }
	.r { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 8px 0; border-radius: 10px; transition: background-color 0.2s ease, transform 0.15s var(--ease-out); }
	.r:active:not(:disabled) { transform: scale(0.99); }
	@media (hover: hover) and (pointer: fine) { button.r:hover:not(:disabled) { background: var(--hover); } }
	.r:disabled { cursor: default; }
	.ic { position: relative; z-index: 1; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; flex: none;
		background: color-mix(in srgb, var(--h) var(--icon-mix), var(--card)); color: color-mix(in srgb, var(--h), #fff var(--icon-ink)); transition: filter 0.25s ease, opacity 0.25s ease; }
	.ic.sm { width: 26px; height: 26px; }
	.ic.sm svg { width: 12px; height: 12px; }
	.tx { flex: 1; min-width: 0; }
	.nm { font-size: 14px; font-weight: 500; }
	.nm small { color: var(--ink-3); font-size: 12px; font-weight: 400; }
	.why { display: block; color: var(--ink-3); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.rs { font-size: 12.5px; white-space: nowrap; color: var(--ink-3); display: inline-flex; align-items: center; gap: 5px; padding-right: 6px; }
	.rs svg { width: 13px; height: 13px; }
	.r.on .rs { color: var(--ok); font-weight: 500; }
	.r.on:hover:not(:disabled) .rs .a { display: none; }
	.r.on:hover:not(:disabled) .rs .b { display: inline-flex; gap: 5px; color: var(--ink-2); }
	.rs .b { display: none; }
	.r.off .nm, .r.locked .nm { color: var(--ink-3); }
	.r.off .ic, .r.locked .ic { filter: grayscale(1); opacity: 0.55; }
	.r.off:hover .ic { filter: none; opacity: 1; }
	.r.off:hover .rs { color: var(--accent); }
	.tag { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 6px; font-size: 10.5px; font-weight: 500; background: var(--wait-bg); color: var(--wait); margin-left: 6px; vertical-align: 1px; white-space: nowrap; }
	.tag.blue { background: var(--blue-bg); color: var(--blue); }
	.tag.ok { background: var(--ok-bg); color: var(--ok); }
	.tag.bad { background: var(--bad-bg); color: var(--bad); }
	.tag.grey { background: var(--rule); color: var(--ink-2); }
	.sep { padding: 10px 0 4px 46px; font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-3); }
	.note { color: var(--ink-3); font-size: 12.5px; padding: 8px 0 2px; }

	.chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 10px; }
	.chip { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid var(--line); border-radius: 8px; font-size: 12px; color: var(--ink-2); font-variant-numeric: tabular-nums; }
	.chip svg { width: 13px; height: 13px; color: var(--ink-3); }
	.chip b { font-weight: 600; color: var(--ink); }
	.feed { display: grid; gap: 2px; max-height: 320px; overflow: auto; }
	.fi { display: flex; align-items: center; gap: 10px; padding: 6px 0; }
	.fi .t { flex: 1; min-width: 0; }
	.fi .t span { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.fi .t .sub { color: var(--ink-3); font-size: 12px; }
	.fi .t .tag { display: inline-flex; }
	.fi time { flex: none; padding-right: 10px; color: var(--ink-3); font-size: 11.5px; font-variant-numeric: tabular-nums; }
	.h4 { font-size: 11px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-3); margin: 10px 0 4px; }
	.fresh { animation: rise 0.35s var(--ease-out) backwards; }

	.drafts { display: grid; gap: 6px; }
	.dr { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; transition: background-color 0.2s ease; }
	.dr:hover { background: var(--hover); }
	.dr[aria-pressed="true"] { border-color: var(--accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 15%, transparent); }
	.viewer { margin-top: 10px; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
	.viewer .bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-bottom: 1px solid var(--rule); font-weight: 500; }
	.viewer .bar .sp { flex: 1; }
	.viewer iframe { display: block; width: 100%; height: 520px; border: 0; background: #fff; }
	.md { padding: 12px 16px; max-height: 520px; overflow: auto; font-size: 12.5px; }
	.md h1 { font-size: 17px; margin: 4px 0 8px; } .md h2 { font-size: 14.5px; margin: 14px 0 6px; } .md h3 { font-size: 13.5px; margin: 12px 0 4px; }
	.md p { margin: 0 0 8px; } .md ul { margin: 0 0 8px; padding-left: 18px; }
	.md table { border-collapse: collapse; width: 100%; margin: 4px 0 10px; font-size: 12px; }
	.md th, .md td { border-bottom: 1px solid var(--rule); padding: 5px 6px; text-align: left; vertical-align: top; }
	.md th { color: var(--ink-3); font-weight: 500; }
	.md code { font: 11.5px ui-monospace, SFMono-Regular, Menlo, monospace; background: var(--rule); padding: 1px 4px; border-radius: 4px; }
	.md td code { word-break: break-all; }
	.warn { margin-top: 8px; padding: 8px 12px; border-radius: 10px; background: var(--wait-bg); color: var(--wait); font-size: 12.5px; }
	.warn.ok { background: var(--ok-bg); color: var(--ok); }
	.warn.bad { background: var(--bad-bg); color: var(--bad); margin: 0 0 14px; }
	.pill.bad { background: var(--bad-bg); color: var(--bad); }

	.cmd { margin-top: 14px; border-top: 1px solid var(--rule); padding-top: 12px; }
	.quick { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
	.q { height: 28px; padding: 0 11px; border-radius: 999px; border: 1px solid var(--line); color: var(--ink-2); font-size: 12px; transition: background-color 0.15s ease, transform 0.15s var(--ease-out); }
	.q:hover { background: var(--hover); color: var(--ink); }
	.q:active { transform: scale(0.97); }
	.q.primary { background: var(--primary); color: var(--on-primary); border-color: transparent; }
	.q.primary:hover { opacity: 0.88; }
	form.ask { display: flex; gap: 8px; }
	form.ask input { flex: 1; min-width: 0; height: 34px; padding: 0 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--panel); }
	.go { height: 34px; padding: 0 14px; border-radius: 10px; background: var(--primary); color: var(--on-primary); font-weight: 500; white-space: nowrap; flex: none; }
	.go:disabled { opacity: 0.35; cursor: default; }
	.toast { color: var(--ok); font-size: 12px; margin-top: 6px; min-height: 16px; }
	.toast.err { color: var(--bad); }

	.skeleton { display: flex; align-items: center; gap: 10px; color: var(--ink-3); padding: 18px 20px; }
	@keyframes pul { from { opacity: 0.35; } to { opacity: 1; } }
	@keyframes rise { from { opacity: 0; transform: translateY(6px); } }
	@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
</style>
</head>
<body>
<div id="app"><div class="card skeleton"><span class="pill run"><i></i>W&#xe4;hlt Wissen</span> Der Agent sucht das passende Wissen aus &#x2026;</div></div>
<script>
(function () {
	var nextId = 1, pending = {};
	function send(msg) { window.parent.postMessage(msg, "*"); }
	function request(method, params, timeout = 20000) {
		var id = nextId++;
		send({ jsonrpc: "2.0", id: id, method: method, params: params });
		return new Promise(function (resolve, reject) {
			pending[id] = { resolve: resolve, reject: reject };
			if (timeout) setTimeout(function () { if (pending[id]) { delete pending[id]; reject(new Error("timeout")); } }, timeout);
		});
	}
	function notify(method, params) { send({ jsonrpc: "2.0", method: method, params: params }); }
	function callTool(name, args, timeout) {
		return request("tools/call", { name: name, arguments: args || {} }, timeout).then(function (res) {
			if (res && res.isError) {
				var text = res.content && res.content[0] && res.content[0].text;
				throw new Error("Werkzeug meldet Fehler" + (text ? ": " + text : ""));
			}
			return res && res.structuredContent;
		});
	}
	/* Where the platform lets this view read its session directly, from choose_knowledge. */
	var direct = null;
	function fetchDirect(path) {
		return fetch(direct.origin + path, { headers: { authorization: "Bearer " + direct.token }, cache: "no-store" })
			.catch(function () { throw new Error("die App blockiert die direkte Verbindung zur Plattform"); })
			.then(function (r) {
				if (!r.ok) throw new Error("die Plattform antwortet mit Status " + r.status + (r.status === 401 ? " (Lese-Schl\u00fcssel abgelaufen, Fenster neu \u00f6ffnen)" : ""));
				return r.json();
			});
	}
	/* Reads from the platform directly when it can, else through the host; reports both reasons when neither works. */
	function read(path, tool, args) {
		if (!direct) return callTool(tool, args);
		return fetchDirect(path).catch(function (err) {
			return callTool(tool, args).catch(function (hostErr) {
				throw new Error("Direkt: " + reason(err) + ". \u00dcber die App: " + reason(hostErr));
			});
		});
	}
	/* Turns a rejected request into one line the user can read and report. */
	function reason(err) {
		if (!err) return "unbekannter Fehler";
		if (err.message === "timeout") return "keine Antwort der App innerhalb von 20 Sekunden";
		var msg = err.message || String(err);
		return err.code != null ? msg + " (Code " + err.code + ")" : msg;
	}

	var P = {
		factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1M12 18h1M7 18h1"/>',
		building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
		database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
		activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
		file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
		cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
		sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
		bot: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',
		globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
		box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
		lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
		shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
		search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
		eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
		ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
		check: '<path d="M20 6 9 17l-5-5"/>',
		x: '<path d="M18 6 6 18M6 6l12 12"/>',
		plus: '<path d="M12 5v14M5 12h14"/>',
		minus: '<path d="M5 12h14"/>',
		expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
		send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
	};
	var LOOK = {
		"account/ferrostahl": ["factory", "#16a34a"],
		"account/alutech": ["building", "#ea580c"],
		"portfolio/sap": ["database", "#3b6cf6"],
		"portfolio/operations": ["activity", "#7c3aed"],
		"portfolio/commercial-models": ["file", "#d97706"],
		"portfolio/cloud": ["cloud", "#0284c7"],
		"portfolio/ai": ["sparkles", "#db2777"],
		"portfolio/robotics": ["bot", "#0d9488"],
		"portfolio/web": ["globe", "#4f46e5"]
	};
	function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + P[name] + "</svg>"; }
	function lookOf(id) { return LOOK[id] || [String(id).indexOf("account/") === 0 ? "building" : "box", "#64748b"]; }
	function icon(id, locked, small) { var l = lookOf(id); return '<span class="ic' + (small ? " sm" : "") + '" style="--h:' + l[1] + '">' + svg(locked ? "lock" : l[0]) + "</span>"; }
	function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
	function clock(iso) { var d = new Date(iso); return isNaN(d) ? "" : d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" }); }
	function bundleName(id) { var b = state && state.bundles.filter(function (x) { return x.id === id; })[0]; return b ? b.name : id; }
	var LEVEL = { confidential: ["vertraulich", "bad"], internal: ["intern", "grey"], public: ["\u00f6ffentlich", "ok"] };
	function level(s) { var l = LEVEL[s]; return l ? '<span class="tag ' + l[1] + '">' + l[0] + "</span>" : ""; }

	var state = null, selected = {}, activity = null, tab = "wissen", openDraft = null, draftCache = {}, seenOpened = {};
	var pollTimer = null, lastChange = 0, lastSig = "", toast = "", toastErr = false, lastToggle = 0, dirty = false, saving = false;
	/* Why the last poll failed, empty when it worked; and what the host said it supports. */
	var pollErr = "", hostCaps = null;

	/* ---------- rendering ---------- */

	function status() {
		if (pollErr) return '<span class="pill bad">' + svg("x") + "Keine Verbindung</span>";
		var steps = (activity && activity.steps) || [];
		var running = steps.some(function (s) { return s.status === "running"; });
		var busy = running || (steps.length && !(activity && activity.drafts.length) && Date.now() - lastChange < 12000);
		if (busy) return '<span class="pill run"><i></i>Arbeitet</span>';
		if (activity && activity.drafts.length) return '<span class="pill ok">' + svg("check") + "Entwurf bereit</span>";
		return '<span class="pill wait"><i></i>Wartet auf dich</span>';
	}

	function errorHtml() {
		if (!pollErr) return "";
		var noServerTools = hostCaps && !hostCaps.serverTools;
		return '<div class="warn bad"><b>Der Arbeitsbereich ist nicht erreichbar.</b> ' + esc(pollErr) + "."
			+ (noServerTools ? " Die App erlaubt diesem Fenster keine Abfragen beim Server (serverTools fehlt)." : "")
			+ (activity ? " Angezeigt wird der letzte bekannte Stand." : "")
			+ " Der Agent arbeitet trotzdem weiter; sein Stand steht im Chat.</div>";
	}

	function stepsHtml() {
		var steps = (activity && activity.steps) || [];
		if (!steps.length && pollErr) return "";
		if (!steps.length) return '<ol class="steps"><li class="empty">' + (activity ? "Noch keine Schritte gemeldet." : "Verbinde mit dem Arbeitsbereich \u2026") + "</li></ol>";
		return '<ol class="steps">' + steps.map(function (s) {
			var mark = s.status === "done" ? svg("check") : s.status === "failed" ? svg("x") : s.status === "skipped" ? svg("minus") : "";
			return '<li class="' + esc(s.status) + '"><span class="dot">' + mark + '</span><span><span class="lb">' + esc(s.label) + "</span>" + (s.detail ? ' <span class="dt">\u00b7 ' + esc(s.detail) + "</span>" : "") + "</span></li>";
		}).join("") + "</ol>";
	}

	function tabsHtml() {
		var t = activity ? activity.totals : { searches: 0, opened: 0, denied: 0 };
		var nd = activity ? activity.drafts.length : 0;
		var picked = state.bundles.filter(function (b) { return selected[b.id]; }).length;
		function one(id, label, n) { return '<button class="tab" role="tab" data-tab="' + id + '" aria-selected="' + (tab === id) + '">' + label + (n != null ? '<span class="n">' + n + "</span>" : "") + "</button>"; }
		return '<div class="tabs" role="tablist">' + one("wissen", "Wissen", picked) + one("zugriffe", "Zugriffe", t.opened + t.searches) + one("ergebnis", "Ergebnis", nd) + "</div>";
	}

	function bundleRow(b) {
		var locked = b.access === "none";
		var on = !!selected[b.id];
		var cls = locked ? "locked" : on ? "on" : "off";
		var why = locked ? "Nicht f\u00fcr dich freigegeben" : (b.reason ? b.reason + " \u00b7 " : "") + b.concepts + " Konzepte";
		var st = locked ? svg("lock") + "Gesperrt"
			: on ? '<span class="a">' + svg("check") + 'Gew\u00e4hlt</span><span class="b">' + svg("minus") + "Rausnehmen</span>"
			: svg("plus") + "Hinzuf\u00fcgen";
		var tag = b.access === "public" ? '<span class="tag">nur \u00f6ffentlich</span>' : b.access !== "full" && b.access !== "none" ? '<span class="tag">nur ' + esc(b.access) + "</span>" : "";
		return '<button class="r ' + cls + '" data-bundle="' + esc(b.id) + '"' + (locked || saving ? " disabled" : "") + ">" + icon(b.id, locked)
			+ '<span class="tx"><span class="nm">' + esc(b.name) + " <small>\u00b7 " + esc(b.kind) + "</small>" + tag + '</span><span class="why">' + esc(why) + "</span></span>"
			+ '<span class="rs">' + st + "</span></button>";
	}

	function readableBundleIds() {
		return state.bundles.filter(function (b) { return b.access !== "none"; }).map(function (b) { return b.id; });
	}

	function sameBundles(left, right) {
		return left.length === right.length && left.every(function (id) { return right.includes(id); });
	}

	function wissenPane() {
		var picked = state.bundles.filter(function (b) { return selected[b.id]; });
		var others = state.bundles.filter(function (b) { return !(selected[b.id]); });
		return '<div class="rows">' + picked.map(bundleRow).join("")
			+ (others.length ? '<div class="sep">Weiteres Wissen</div>' + others.map(bundleRow).join("") : "") + "</div>"
			+ '<div class="note">' + svg("shield") + " Speichere deine \u00c4nderungen, damit sie f\u00fcr die weitere Arbeit gelten."
			+ (dirty || saving ? ' <button id="save-selection"' + (saving ? " disabled" : "") + '>' + (saving ? "Wird gespeichert" : picked.length ? "\u00c4nderungen speichern" : "Alle lesbaren Bundles verwenden") + "</button>" : "") + "</div>";
	}

	function zugriffePane() {
		if (!activity) return '<div class="note">Noch keine Daten.</div>';
		var t = activity.totals;
		var html = '<div class="chips">'
			+ '<span class="chip">' + svg("search") + "<b>" + t.searches + "</b> Suchen</span>"
			+ '<span class="chip">' + svg("eye") + "<b>" + t.opened + "</b> Konzepte ge\u00f6ffnet</span>"
			+ '<span class="chip">' + svg("ban") + "<b>" + t.denied + "</b> verweigert</span></div>";
		var opened = activity.opened.slice().reverse();
		html += '<div class="h4">Ge\u00f6ffnet</div>';
		html += opened.length ? '<div class="feed">' + opened.map(function (o) {
			var fresh = !seenOpened[o.id]; seenOpened[o.id] = true;
			return '<div class="fi' + (fresh ? " fresh" : "") + '">' + icon(o.bundle || "", false, true)
				+ '<div class="t"><span>' + esc(o.title) + level(o.sensitivity) + '</span><span class="sub">' + esc(bundleName(o.bundle)) + " \u00b7 " + esc(o.id) + "</span></div><time>" + clock(o.at) + "</time></div>";
		}).join("") + "</div>" : '<div class="note">Noch nichts ge\u00f6ffnet.</div>';
		var searches = activity.searches.slice().reverse();
		html += '<div class="h4">Suchen</div>';
		html += searches.length ? '<div class="feed">' + searches.slice(0, 40).map(function (s) {
			return '<div class="fi"><span class="ic sm" style="--h:#64748b">' + svg("search") + '</span><div class="t"><span>' + esc(s.query) + '</span><span class="sub">' + s.hits + " Treffer</span></div><time>" + clock(s.at) + "</time></div>";
		}).join("") + "</div>" : '<div class="note">Noch keine Suche.</div>';
		if (t.denied) html += '<div class="note">' + svg("lock") + " " + t.denied + " Anfragen wurden verweigert. Was angefragt wurde, zeigt die Plattform bewusst nicht an.</div>";
		return html;
	}

	function checkHtml() {
		var c = activity && activity.check;
		if (!c) return "";
		var issues = [];
		if (c.confidentialInCustomerDraft.length) issues.push("Vertrauliche Quelle in Kundendokument: " + c.confidentialInCustomerDraft.join(", "));
		if (c.unverified.length) issues.push("Fakten ohne ge\u00f6ffnete Quelle: " + c.unverified.join(", "));
		if (c.gaps.length) issues.push("Evidenzl\u00fccken: " + c.gaps.join(", "));
		return issues.length ? '<div class="warn">' + issues.map(esc).join("<br>") + "</div>" : '<div class="warn ok">Alle Fakten sind durch ge\u00f6ffnete Quellen belegt, keine vertraulichen Quellen im Kundendokument.</div>';
	}

	function ergebnisPane() {
		var drafts = (activity && activity.drafts) || [];
		if (!drafts.length) return '<div class="note">Noch kein Entwurf. Sag dem Agenten unten, was er erstellen soll.</div>';
		var html = '<div class="drafts">' + drafts.map(function (d) {
			var aud = d.audience === "customer" ? '<span class="tag blue">f\u00fcr Kunden</span>' : '<span class="tag grey">intern</span>';
			var sub = d.name === "source-map" ? "von der Plattform erzeugt" : d.claims + " belegte Aussagen";
			return '<button class="dr" data-draft="' + esc(d.name) + '" aria-pressed="' + (openDraft === d.name) + '">' + '<span class="ic sm" style="--h:#3b6cf6">' + svg("file") + '</span><span class="tx"><span class="nm">' + esc(d.title) + aud + '</span><span class="why">' + esc(sub) + " \u00b7 " + clock(d.updatedAt) + '</span></span><span class="rs">\u00d6ffnen</span></button>';
		}).join("") + "</div>" + checkHtml();
		if (openDraft && draftCache[openDraft]) {
			var d = draftCache[openDraft];
			html += '<div class="viewer"><div class="bar">' + esc(d.title) + '<span class="sp"></span><button class="icon-btn" data-close="1" aria-label="Schlie\u00dfen">' + svg("x") + "</button></div>"
				+ (d.format === "html" ? '<iframe sandbox="allow-same-origin" title="' + esc(d.title) + '" srcdoc="' + esc(d.content) + '"></iframe>' : '<div class="md">' + markdown(d.content) + "</div>") + "</div>";
		} else if (openDraft) {
			html += '<div class="note">Lade Entwurf \u2026</div>';
		}
		return html;
	}

	function cmdHtml() {
		var hasDrafts = activity && activity.drafts.length;
		var quick = hasDrafts
			? [["Quellen pr\u00fcfen", "Pr\u00fcfe den Entwurf gegen die Source Map: Belege jede Aussage, die noch nicht durch eine ge\u00f6ffnete Quelle gest\u00fctzt ist, oder nimm sie raus. Speichere dann neu."], ["K\u00fcrzer fassen", "Fasse die Kundenpr\u00e4sentation k\u00fcrzer und sch\u00e4rfer und speichere sie neu."]]
			: [["Angebot erstellen", "Erstelle jetzt das Angebot zu dieser Aufgabe mit den gew\u00e4hlten Bundles.", 1], ["Nur Kundenpr\u00e4sentation", "Erstelle nur die Kundenpr\u00e4sentation, ohne Bid Note.", 0], ["Erst USPs und Strategie", "Nenne zuerst unsere USPs und die empfohlene Strategie, belegt mit Quellen. Noch kein Dokument.", 0]];
		return '<div class="cmd"><div class="quick">' + quick.map(function (q) { return '<button class="q' + (q[2] ? " primary" : "") + '" data-say="' + esc(q[1]) + '">' + esc(q[0]) + "</button>"; }).join("") + "</div>"
			+ '<form class="ask" autocomplete="off"><input id="ask" placeholder="Anweisung an den Agenten, z. B. Fokus auf Cut-over-Risiken" aria-label="Anweisung an den Agenten" /><button class="go" type="submit">' + "Senden</button></form>"
			+ '<div class="toast' + (toastErr ? " err" : "") + '" aria-live="polite">' + esc(toast) + "</div></div>";
	}

	function render() {
		if (!state) return;
		var focused = document.activeElement && document.activeElement.id === "ask";
		var draftText = (document.getElementById("ask") || {}).value || "";
		var pane = tab === "wissen" ? wissenPane() : tab === "zugriffe" ? zugriffePane() : ergebnisPane();
		document.getElementById("app").innerHTML = '<div class="card">'
			+ '<div class="hd"><div><div class="tt">' + esc(state.task) + '</div><div class="st">' + esc(state.user) + '</div></div><div class="hd-r">' + status()
			+ '<button class="icon-btn" id="full" aria-label="Gro\u00df \u00f6ffnen" title="Gro\u00df \u00f6ffnen">' + svg("expand") + "</button></div></div>"
			+ errorHtml() + stepsHtml() + tabsHtml() + '<div class="pane" role="tabpanel">' + pane + "</div>" + cmdHtml() + "</div>";
		var input = document.getElementById("ask");
		if (input) { input.value = draftText; if (focused) { input.focus(); input.setSelectionRange(draftText.length, draftText.length); } }
	}

	/* ---------- tiny Markdown for the source map and bid note ---------- */

	var TICK = String.fromCharCode(96), CODE = new RegExp(TICK + "([^" + TICK + "]+)" + TICK, "g");
	function inline(s) {
		return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/&#39;/g, "'").replace(CODE, "<code>$1</code>").replace(/&lt;br&gt;/g, "<br>");
	}
	function cells(line) { return line.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(function (c) { return c.replace(/\\\|/g, "|").trim(); }); }
	function markdown(text) {
		var lines = String(text).split("\n"), out = [], i = 0;
		while (i < lines.length) {
			var line = lines[i];
			var h = /^(#{1,3})\s+(.*)$/.exec(line);
			if (h) { out.push("<h" + h[1].length + ">" + inline(h[2]) + "</h" + h[1].length + ">"); i++; continue; }
			if (/^\s*\|/.test(line)) {
				var rows = [];
				while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i].trim()); i++; }
				var body = rows.filter(function (r) { return !/^\|[\s:|-]+\|$/.test(r); });
				out.push("<table>" + body.map(function (r, k) { var tag = k === 0 && rows.length > 1 && /^\|[\s:|-]+\|$/.test(rows[1]) ? "th" : "td"; return "<tr>" + cells(r).map(function (c) { return "<" + tag + ">" + inline(c) + "</" + tag + ">"; }).join("") + "</tr>"; }).join("") + "</table>");
				continue;
			}
			if (/^\s*[-*]\s+/.test(line)) {
				var items = [];
				while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push("<li>" + inline(lines[i].replace(/^\s*[-*]\s+/, "")) + "</li>"); i++; }
				out.push("<ul>" + items.join("") + "</ul>");
				continue;
			}
			if (line.trim()) out.push("<p>" + inline(line) + "</p>");
			i++;
		}
		return out.join("");
	}

	/* ---------- actions with effect ---------- */

	function say(text) {
		toast = "Gesendet an den Agenten."; toastErr = false; render();
		return request("ui/message", { role: "user", content: [{ type: "text", text: text }] })
			.catch(function () { return request("ui/message", { role: "user", content: { type: "text", text: text } }); })
			.catch(function () { toast = "Konnte die Nachricht nicht senden. Schreib sie bitte in den Chat."; toastErr = true; render(); });
	}

	function toggle(id) {
		if (saving) return;
		if (selected[id]) delete selected[id]; else selected[id] = true;
		dirty = true; toast = ""; render();
	}

	function saveSelection() {
		if (!dirty || saving) return;
		var requested = Object.keys(selected);
		var reset = requested.length === 0;
		var loaded = state;
		saving = true; toast = ""; render();
		// Keep the write in flight until the host replies. A timeout cannot cancel it.
		callTool("confirm_knowledge", { bundles: requested }, 0)
			.then(function (saved) {
				if (state !== loaded) return;
				if (!saved || !Array.isArray(saved.selected) || !Array.isArray(saved.rejected) || !Array.isArray(saved.effective)) throw new Error("missing selection");
				if (!reset && !saved.selected.length) {
					toast = "Keines der gew\u00e4hlten Bundles ist verf\u00fcgbar.";
					toastErr = true;
					return;
				}
				var expected = reset ? readableBundleIds() : saved.selected;
				if (!sameBundles(expected, saved.effective)) {
					toast = "Die aktive Auswahl wurde parallel ge\u00e4ndert. Aktiv: " + (saved.effective.map(bundleName).join(", ") || "keine Bundles") + ". Pr\u00fcfe deine Auswahl und speichere bei Bedarf erneut.";
					toastErr = true;
					return;
				}
				selected = Object.fromEntries(saved.effective.map(function (id) { return [id, true]; }));
				dirty = false;
				lastToggle = Date.now();
				var names = saved.effective.map(bundleName);
				void say(reset ? "Ich habe die Wissensauswahl zur\u00fcckgesetzt. Nutze alle lesbaren Bundles."
					: "Ich habe die Wissensauswahl ge\u00e4ndert. Nutze ab jetzt nur diese Bundles: " + names.join(", ") + " (" + saved.effective.join(", ") + ").");
				toast = saved.rejected.length ? "Einige Bundles waren nicht verf\u00fcgbar. Die \u00fcbrigen wurden gespeichert." : "Auswahl gespeichert.";
			})
			.catch(function () {
				if (state === loaded) { toast = "Die App hat das Speichern nicht best\u00e4tigt."; toastErr = true; }
			})
			.finally(function () { saving = false; render(); });
	}

	function stampOf(name) {
		var d = activity && activity.drafts.filter(function (x) { return x.name === name; })[0];
		return d ? d.updatedAt : "";
	}
	function loadDraft(name) {
		if (draftCache[name]) return;
		var stamp = stampOf(name);
		read("/view/draft?name=" + encodeURIComponent(name), "read_draft", { name: name }).then(function (d) { if (d) { d.stamp = stamp; draftCache[d.name] = d; render(); } })
			.catch(function () { toast = "Entwurf konnte nicht geladen werden."; toastErr = true; render(); });
	}
	function showDraft(name) {
		openDraft = openDraft === name ? null : name;
		render();
		if (openDraft) loadDraft(openDraft);
	}

	/* ---------- polling ---------- */

	function poll() {
		clearTimeout(pollTimer);
		if (document.visibilityState === "hidden") { pollTimer = setTimeout(poll, 4000); return; }
		var loaded = state;
		read("/view/activity", "session_activity", {}).then(function (a) {
			if (state !== loaded) return;
			if (!a) throw new Error("die Antwort enthielt keine Daten");
			if (pollErr) { pollErr = ""; lastSig = ""; }
			var sig = JSON.stringify([a.steps, a.drafts, a.totals, a.selection]);
			var selectionChanged = false;
			if (a.selection && !dirty && !saving && Date.now() - lastToggle > 4000) {
				var ids = a.selection.length ? a.selection : readableBundleIds();
				selectionChanged = !sameBundles(ids, Object.keys(selected));
				if (selectionChanged) selected = Object.fromEntries(ids.map(function (id) { return [id, true]; }));
			}
			if (sig !== lastSig) {
				lastSig = sig; lastChange = Date.now();
				a.drafts.forEach(function (d) { var c = draftCache[d.name]; if (c && c.stamp !== d.updatedAt) delete draftCache[d.name]; });
				var hadDrafts = activity && activity.drafts.length;
				activity = a;
				if (!hadDrafts && a.drafts.length && tab !== "ergebnis") tab = "ergebnis";
				if (openDraft) loadDraft(openDraft);
				render();
			} else if (!activity || selectionChanged) { activity = a; render(); }
		}).catch(function (err) {
			if (state !== loaded) return;
			var next = reason(err);
			if (next !== pollErr) { pollErr = next; render(); }
		}).then(function () {
			if (state !== loaded) return;
			var idle = Date.now() - lastChange;
			pollTimer = setTimeout(poll, idle < 60000 ? 1500 : idle < 600000 ? 4000 : 10000);
		});
	}

	function load(result) {
		var data = result && result.structuredContent;
		if (!data || !data.bundles) return;
		state = data; selected = {}; dirty = false; toast = "";
		direct = data.view && data.view.origin && data.view.token ? data.view : null;
		data.bundles.forEach(function (b) { if (b.picked) selected[b.id] = true; });
		lastChange = Date.now();
		render();
		if (direct) poll();
	}

	/* ---------- wiring ---------- */

	document.addEventListener("click", function (e) {
		var t = e.target.closest("button");
		if (!t || t.disabled) return;
		if (t.id === "save-selection") saveSelection();
		else if (t.dataset.bundle) toggle(t.dataset.bundle);
		else if (t.dataset.tab) { tab = t.dataset.tab; render(); }
		else if (t.dataset.draft) showDraft(t.dataset.draft);
		else if (t.dataset.close) { openDraft = null; render(); }
		else if (t.dataset.say) say(t.dataset.say);
		else if (t.id === "full") request("ui/request-display-mode", { mode: "fullscreen" }).catch(function () {});
	});
	document.addEventListener("submit", function (e) {
		e.preventDefault();
		var input = document.getElementById("ask");
		var text = input && input.value.trim();
		if (!text) return;
		input.value = "";
		say(text);
	});
	document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && direct) poll(); });

	window.addEventListener("message", function (e) {
		var m = e.data;
		if (!m || m.jsonrpc !== "2.0") return;
		if (m.id !== undefined && !m.method) {
			var p = pending[m.id]; delete pending[m.id];
			if (p) { if (m.error) p.reject(m.error); else p.resolve(m.result); }
			return;
		}
		if (m.method === "ui/notifications/tool-result") load(m.params);
		else if (m.method === "ui/notifications/host-context-changed") applyTheme(m.params);
		else if (m.id !== undefined) send({ jsonrpc: "2.0", id: m.id, result: {} });
	});

	function applyTheme(ctx) {
		var theme = ctx && ctx.theme;
		if (!theme) theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
		document.documentElement.setAttribute("data-theme", theme);
	}

	new ResizeObserver(function () {
		notify("ui/notifications/size-changed", { width: document.documentElement.scrollWidth, height: Math.ceil(document.body.getBoundingClientRect().height) });
	}).observe(document.body);

	applyTheme(null);
	request("ui/initialize", { protocolVersion: "2026-01-26", appInfo: { name: "opencap-workspace", version: "0.1.0" }, appCapabilities: {} })
		.then(function (res) { hostCaps = (res && res.hostCapabilities) || null; if (res && res.hostContext) applyTheme(res.hostContext); notify("ui/notifications/initialized", {}); })
		.catch(function () {});
})();
</script>
</body>
</html>
`;
