/**
 * The MCP Apps view for `choose_knowledge`: Claude renders it in a sandboxed
 * iframe and talks to it over postMessage (JSON-RPC, MCP Apps 2026-01-26).
 * It shows the bundles the agent picked, lets the user remove or add some,
 * and saves optional changes while the agent continues working.
 *
 * Styled after the Lio product demos (see the `reference-to-code` skill):
 * one card with a status pill, a timeline list with an icon per bundle, and
 * source chips. Light and dark follow the host theme; dark uses the console's
 * tokens.
 */
export const chooseKnowledgeView = /* html */ `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
	:root {
		--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
		color-scheme: light;
		--card: #ffffff; --panel: #ffffff; --line: #e7e9ee; --rule: #eef0f3; --hover: #f6f7f9;
		--ink: #16181d; --ink-2: #4b5363; --ink-3: #8a909b;
		--accent: #3b6cf6; --blue: #3b6cf6; --blue-bg: #ebf0ff;
		--ok: #1a8754; --ok-bg: #e5f5ec; --wait: #a15c00; --wait-bg: #fdf1dc;
		--primary: #111214; --on-primary: #ffffff;
		--icon-mix: 13%; --icon-ink: 0%;
		--shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 12px 32px -16px rgba(16, 24, 40, 0.14);
	}
	[data-theme="dark"] {
		color-scheme: dark;
		--card: #17171b; --panel: #17171b; --line: rgba(255, 255, 255, 0.16); --rule: rgba(255, 255, 255, 0.1); --hover: rgba(255, 255, 255, 0.05);
		--ink: rgba(255, 255, 255, 0.96); --ink-2: rgba(255, 255, 255, 0.74); --ink-3: rgba(255, 255, 255, 0.52);
		--accent: #4d84ff; --blue: #a3c0ff; --blue-bg: rgba(77, 132, 255, 0.22);
		--ok: #7ee2a4; --ok-bg: rgba(48, 209, 88, 0.18); --wait: #ffd27a; --wait-bg: rgba(255, 184, 64, 0.18);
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
	button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
	button:focus-visible { outline: none; box-shadow: 0 0 0 1.5px var(--accent), 0 0 0 4px color-mix(in srgb, var(--accent) 20%, transparent); }
	.r:focus-visible { box-shadow: inset 0 0 0 1.5px var(--accent); }
	svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; flex: none; }

	.card { max-width: 680px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; box-shadow: var(--shadow); padding: 20px 20px 16px; overflow: hidden; }
	.hd { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; margin-bottom: 16px; }
	.tt { font-size: 18px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; }
	.st { color: var(--ink-3); font-size: 12.5px; margin-top: 3px; }

	.pill { display: inline-flex; align-items: center; gap: 7px; height: 26px; padding: 0 11px; border-radius: 999px; font-size: 12px; font-weight: 500; white-space: nowrap; background: var(--blue-bg); color: var(--blue); font-variant-numeric: tabular-nums; }
	.pill i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
	.pill.run i { animation: pul 0.7s ease-in-out infinite alternate; }
	.pill.ok { background: var(--ok-bg); color: var(--ok); }
	.pill.wait { background: var(--wait-bg); color: var(--wait); }
	.pill svg { width: 12px; height: 12px; stroke-width: 2.2; }

	.panel { border: 1px solid var(--line); border-radius: 14px; background: var(--panel); overflow: hidden; }
	.ph { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid var(--rule); }
	.ph b { font-weight: 500; font-size: 13.5px; }
	.ph .ct { color: var(--ink-3); font-variant-numeric: tabular-nums; }
	.ph .stack { margin-left: auto; display: flex; }
	.ph .stack .ic { width: 24px; height: 24px; margin-left: -6px; box-shadow: 0 0 0 2px var(--panel); }
	.ph .stack .ic svg { width: 12px; height: 12px; }

	.rows { position: relative; padding: 4px 0; }
	.rows::before { content: ""; position: absolute; left: 33px; top: 28px; bottom: 28px; width: 1px; background: var(--line); }
	.r { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 9px 16px; transition: background-color 0.2s ease, transform 0.15s var(--ease-out); }
	.r:active:not(:disabled) { transform: scale(0.99); }
	@media (hover: hover) and (pointer: fine) { .r:hover:not(:disabled) { background: var(--hover); } }
	.r:disabled { cursor: default; }
	.ic { position: relative; z-index: 1; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; flex: none;
		background: color-mix(in srgb, var(--h) var(--icon-mix), var(--card)); color: color-mix(in srgb, var(--h), #fff var(--icon-ink)); transition: filter 0.25s ease, opacity 0.25s ease; }
	.tx { flex: 1; min-width: 0; }
	.nm { font-size: 14px; font-weight: 500; }
	.nm small { color: var(--ink-3); font-size: 12px; font-weight: 400; }
	.why { display: block; color: var(--ink-3); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.rs { font-size: 12.5px; white-space: nowrap; color: var(--ink-3); display: inline-flex; align-items: center; gap: 5px; }
	.rs svg { width: 13px; height: 13px; }
	.r.on .rs { color: var(--ok); font-weight: 500; }
	.r.on:hover:not(:disabled) .rs .a { display: none; }
	.r.on:hover:not(:disabled) .rs .b { display: inline; color: var(--ink-2); }
	.rs .b { display: none; }
	.r.off .nm, .r.out .nm, .r.locked .nm { color: var(--ink-3); }
	.r.off .ic, .r.out .ic, .r.locked .ic { filter: grayscale(1); opacity: 0.55; }
	.r.off:hover .ic { filter: none; opacity: 1; }
	.r.off:hover .rs { color: var(--accent); }
	.r.out .rs { color: var(--wait); }
	.tag { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 6px; font-size: 10.5px; font-weight: 500; background: var(--wait-bg); color: var(--wait); margin-left: 6px; vertical-align: 1px; }
	.sep { padding: 10px 16px 4px 62px; font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-3); }

	.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
	.chip { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid var(--line); border-radius: 8px; font-size: 12px; color: var(--ink-2); }
	.chip svg { width: 13px; height: 13px; color: var(--ink-3); }
	.ft { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 14px; }
	.hint { color: var(--ink-3); font-size: 12.5px; }
	.hint.wait { color: var(--wait); }
	.go { height: 34px; padding: 0 16px; border-radius: 999px; background: var(--primary); color: var(--on-primary); font-weight: 500; white-space: nowrap; flex: none; transition: opacity 0.15s ease, transform 0.15s var(--ease-out); }
	.go:hover { opacity: 0.88; }
	.go:active { transform: scale(0.97); }
	.go:disabled { opacity: 0.35; cursor: default; }

	.enter .r, .enter .chip { animation: rise 0.3s var(--ease-out) backwards; }
	.skeleton { display: flex; align-items: center; gap: 10px; color: var(--ink-3); padding: 18px 20px; }
	@keyframes pul { from { opacity: 0.35; } to { opacity: 1; } }
	@keyframes rise { from { opacity: 0; transform: translateY(6px); } }
	@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
</style>
</head>
<body>
<div id="app"><div class="card skeleton"><span class="pill run"><i></i>Wählt Wissen</span> Der Agent sucht das passende Wissen aus …</div></div>
<script>
(function () {
	var nextId = 1, pending = {};
	function send(msg) { window.parent.postMessage(msg, "*"); }
	function request(method, params, timeout) {
		var id = nextId++;
		var response = new Promise(function (resolve, reject) {
			var timer = timeout && setTimeout(function () {
				delete pending[id];
				reject(new Error("Host response timed out"));
			}, timeout);
			pending[id] = {
				resolve: function (value) { clearTimeout(timer); resolve(value); },
				reject: function (error) { clearTimeout(timer); reject(error); }
			};
		});
		send({ jsonrpc: "2.0", id: id, method: method, params: params });
		return response;
	}
	function notify(method, params) { send({ jsonrpc: "2.0", method: method, params: params }); }

	// Lucide-style line icons, one per bundle; customers and portfolio fall back by kind.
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
		layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
		eyeoff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61M2 2l20 20"/>',
		check: '<path d="M20 6 9 17l-5-5"/>',
		plus: '<path d="M12 5v14M5 12h14"/>',
		minus: '<path d="M5 12h14"/>'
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
	function look(b) { return LOOK[b.id] || [b.id.indexOf("account/") === 0 ? "building" : "box", "#64748b"]; }
	function icon(b) { var l = look(b); return '<span class="ic" style="--h:' + l[1] + '">' + svg(b.access === "none" ? "lock" : l[0]) + "</span>"; }

	var state = null, selected = {}, removed = {}, binding = false, confirmed = false, saving = false, saveError = false, first = true;

	function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
	function byId(id) { return state.bundles.filter(function (b) { return b.id === id; })[0]; }
	function chosen() { return state.bundles.filter(function (b) { return selected[b.id]; }); }

	function row(b, i) {
		var locked = b.access === "none";
		var on = !!selected[b.id];
		var cls = locked ? "locked" : on ? "on" : removed[b.id] ? "out" : "off";
		var why = locked ? "Nicht für dich freigegeben"
			: (b.reason ? b.reason + " · " : b.kind + " · ") + b.concepts + " Konzepte";
		var status = locked ? svg("lock") + "Gesperrt"
			: on ? '<span class="a">' + svg("check") + 'Gewählt</span><span class="b">' + svg("minus") + "Rausnehmen</span>"
			: removed[b.id] ? "Rausgenommen"
			: svg("plus") + "Hinzufügen";
		var tag = b.access === "public" ? '<span class="tag">nur öffentlich</span>' : b.access !== "full" && b.access !== "none" ? '<span class="tag">nur ' + esc(b.access) + "</span>" : "";
		return '<button class="r ' + cls + '" data-id="' + esc(b.id) + '"' + (locked || saving || confirmed ? " disabled" : "")
			+ ' style="animation-delay:' + i * 40 + 'ms">' + icon(b)
			+ '<span class="tx"><span class="nm">' + esc(b.name) + " <small>· " + esc(b.kind) + "</small>" + tag + '</span><span class="why">' + esc(why) + "</span></span>"
			+ '<span class="rs">' + status + "</span></button>";
	}

	function pill() {
		if (confirmed) return '<span class="pill ok">' + svg("check") + "Bestätigt</span>";
		if (saving) return '<span class="pill wait"><i></i>Wird gespeichert</span>';
		if (binding) return '<span class="pill wait"><i></i>Deine Änderungen</span>';
		return '<span class="pill run"><i></i>Aktive Auswahl</span>';
	}

	function hint() {
		var n = chosen().length;
		if (saveError) return saveError;
		if (confirmed) return "Ich arbeite nur mit " + (n === 1 ? "diesem Bundle" : "diesen " + n + " Bundles") + ".";
		if (binding) return "Speichere deine Änderungen, wenn sie für die weitere Arbeit gelten sollen.";
		return "Das Angebot wird mit dieser Auswahl erstellt. Du kannst sie bei Bedarf ändern.";
	}

	function chips() {
		var pick = chosen();
		var concepts = pick.reduce(function (sum, b) { return sum + b.concepts; }, 0);
		var pub = state.bundles.filter(function (b) { return b.access !== "full" && b.access !== "none"; }).map(function (b) { return b.name; });
		var none = state.bundles.filter(function (b) { return b.access === "none"; }).length;
		var out = [
			'<span class="chip">' + svg("shield") + "Berechtigung automatisch aus deiner Anmeldung</span>",
			'<span class="chip">' + svg("layers") + concepts + " Konzepte</span>"
		];
		if (pub.length) out.push('<span class="chip">' + svg("eyeoff") + esc(pub.join(", ")) + " eingeschränkt</span>");
		if (none) out.push('<span class="chip">' + svg("lock") + none + " gesperrt</span>");
		return out.join("");
	}

	function render() {
		if (!state) return;
		var picked = state.bundles.filter(function (b) { return b.picked; });
		var others = state.bundles.filter(function (b) { return !b.picked; });
		var usable = state.bundles.filter(function (b) { return b.access !== "none"; }).length;
		var pick = chosen();
		var i = 0;
		var html = '<div class="card' + (first ? " enter" : "") + '">'
			+ '<div class="hd"><div><div class="tt">' + esc(state.task) + '</div><div class="st">' + esc(state.user) + "</div></div>" + pill() + "</div>"
			+ '<div class="panel"><div class="ph"><b>Wissen für diese Aufgabe</b><span class="ct">' + pick.length + " von " + usable + " gewählt</span>"
			+ '<span class="stack">' + pick.map(icon).join("") + "</span></div>"
			+ '<div class="rows">' + picked.map(function (b) { return row(b, i++); }).join("")
			+ (others.length ? '<div class="sep">Weiteres Wissen</div>' + others.map(function (b) { return row(b, i++); }).join("") : "")
			+ "</div></div>"
			+ '<div class="chips">' + chips() + "</div>"
			+ '<div class="ft"><span aria-live="polite" class="hint' + (binding && !confirmed ? " wait" : "") + '">' + hint() + "</span>"
			+ (!binding || confirmed ? "" : '<button class="go" id="go"' + (saving || pick.length === 0 ? " disabled" : "") + ">Änderungen speichern</button>")
			+ "</div></div>";
		document.getElementById("app").innerHTML = html;
		first = false;
	}

	function toggle(id) {
		if (selected[id]) { delete selected[id]; removed[id] = true; } else { selected[id] = true; delete removed[id]; }
		binding = true; saveError = false; render();
	}

	function sendMessage(text) {
		return request("ui/message", { role: "user", content: [{ type: "text", text: text }] })
			.catch(function () { return request("ui/message", { role: "user", content: { type: "text", text: text } }); });
	}

	function confirm() {
		if (!binding || saving || confirmed || !state) return;
		var savingState = state;
		saving = true; saveError = false; render();
		var ids = chosen().map(function (b) { return b.id; });
		var out = Object.keys(removed);
		request("tools/call", { name: "confirm_knowledge", arguments: { bundles: ids } }, 15000).then(function (result) {
			if (state !== savingState) return;
			var saved = result && !result.isError && result.structuredContent;
			if (!saved || !Array.isArray(saved.selected) || !Array.isArray(saved.rejected)) {
				throw new Error("Selection could not be confirmed");
			}
			if (!saved.selected.length) {
				saveError = "Keines der gewählten Bundles ist verfügbar. Wähle andere Bundles.";
				return;
			}
			selected = Object.fromEntries(saved.selected.map(function (id) { return [id, true]; }));
			var names = chosen().map(function (b) { return b.name; }).join(", ");
			var removedNames = out.concat(saved.rejected).map(function (id) { return byId(id).name; });
			if (saved.rejected.length) saveError = "Einige Bundles waren nicht verfügbar. Die übrigen wurden gespeichert.";
			confirmed = true;
			void sendMessage("Auswahl geändert: " + names + "." + (removedNames.length ? " Rausgenommen: " + removedNames.join(", ") + "." : "")
				+ " Nutze ab jetzt nur diese Bundles (" + saved.selected.join(", ") + ").").catch(function () {});
		}).catch(function () {
			if (state === savingState) saveError = "Das Speichern wurde nicht bestätigt. Versuche es erneut.";
		}).finally(function () {
			if (state === savingState) { saving = false; render(); }
		});
	}

	function load(result) {
		var data = result && result.structuredContent;
		if (!data || !data.bundles) return;
		state = data; selected = {}; removed = {}; binding = false; confirmed = false; saving = false; saveError = false; first = true;
		data.bundles.forEach(function (b) { if (b.picked) selected[b.id] = true; });
		render();
	}

	document.addEventListener("click", function (e) {
		var t = e.target.closest("button");
		if (!t || t.disabled) return;
		if (t.id === "go") confirm();
		else if (t.dataset.id) toggle(t.dataset.id);
	});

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
	request("ui/initialize", { protocolVersion: "2026-01-26", appInfo: { name: "opencap-choose-knowledge", version: "0.0.0" }, appCapabilities: {} })
		.then(function (res) { if (res && res.hostContext) applyTheme(res.hostContext); notify("ui/notifications/initialized", {}); });
})();
</script>
</body>
</html>
`;
