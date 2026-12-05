---
title: Proposal Intelligence
info: |
    Pitch von OpenCap für Case 1 (Proposal Intelligence), AI Hackathon von START Stuttgart × Capgemini.
canvasWidth: 960
aspectRatio: 16/9
colorSchema: light
fonts:
    sans: Inter Variable
    serif: Space Grotesk Variable
    provider: none
transition: stack-in | stack-out
layout: default
class: oc oc-dark
---

<div class="oc-abs oc-rise" style="top: 150px; left: 64px; display: flex; gap: 28px; align-items: center">
<img src="/logo-white.png" alt="" style="width: 112px; height: 132px" />
<span class="oc-hero" style="font-size: 128px; line-height: 1">OpenCap</span>
</div>
<div class="oc-abs oc-lead oc-rise" style="--i: 1; top: 330px; left: 64px; font-size: 24px">Firmenwissen für Vertriebs-Agenten, über MCP und mit Zugriffskontrolle.</div>
<div class="oc-footer oc-rise" style="--i: 3">
<span>OpenCap · 5. Dezember 2026</span>
</div>

<!--
**0:00 – 0:10**

Wir sind OpenCap. Wir haben eine Plattform gebaut, über die ein Agent wie Claude oder OpenCode das Wissen der Firma nutzt, und zwar nur das, was die Person sehen darf.
-->

---

```yaml
class: oc
```

<div class="oc-title oc-big-title oc-rise">
<span v-click.hide="2" class="oc-reveal oc-swap">Heute</span>
<span v-click="2" class="oc-reveal oc-swap" style="color: var(--oc-blue)">Mit OpenCap</span>
</div>
<div class="oc-people" :class="{ 'oc-collapsed': $clicks >= 2 }">
<span class="oc-person-slot oc-keep" style="--i: 0; --tx: 129px"><span class="oc-pop" style="--i: 0"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 1; --tx: 47px"><span class="oc-pop" style="--i: 1"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 2; --tx: -35px"><span class="oc-pop" style="--i: 2"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 3; --tx: -117px"><span class="oc-pop" style="--i: 3"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 4; --tx: -199px"><span class="oc-pop" style="--i: 4"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 5; --tx: -281px"><span class="oc-pop" style="--i: 5"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 6; --tx: -363px"><span class="oc-pop" style="--i: 6"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 7; --tx: -445px"><span class="oc-pop" style="--i: 7"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 8; --tx: -527px"><span class="oc-pop" style="--i: 8"><lucide-user class="oc-icon" /></span></span>
<span class="oc-person-slot" style="--i: 9; --tx: -609px"><span class="oc-pop" style="--i: 9"><lucide-user class="oc-icon" /></span></span>
</div>
<div v-click="[1, 2]" class="oc-reveal oc-problems">
<lucide-arrow-down class="oc-icon oc-down" />
<div class="oc-problem-list">
<div style="--i: 0"><lucide-clock class="oc-icon" />Zeitverlust</div>
<div style="--i: 1"><lucide-trending-down class="oc-icon" />Weniger effizient</div>
<div style="--i: 2"><lucide-megaphone class="oc-icon" />Lauteste Meinung gewinnt</div>
<div style="--i: 3"><lucide-euro class="oc-icon" />Preis-Hebel verschenkt</div>
</div>
</div>
<div v-click="2" class="oc-reveal oc-solution">
<lucide-arrow-right class="oc-icon oc-solution-arrow" />
<img src="/logo-navy.png" alt="" style="width: 58px; height: 68px" />
<div>
<div class="oc-solution-name">OpenCap</div>
<div class="oc-solution-sub">Ein Agent fragt alle Bundles, mit Quelle.</div>
</div>
</div>

<!--
**0:10 – 0:30**

Heute läuft die Bid Managerin zehn Leuten hinterher: SAP, Betrieb, Pricing, Kundenteam.

[click] Das kostet Zeit, und am Ende gewinnt die lauteste Meinung statt der Fakten.

[click] Bei uns fragt eine Person ihren Agenten. Der holt sich das Wissen aus allen Bundles, mit Quelle für jede Aussage. Am besten zeigen wir es direkt.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise oc-live"><span class="oc-live-dot"></span>Live-Demo</div>
<div class="oc-abs oc-hero oc-rise" style="--i: 1; top: 132px; right: 64px; left: 64px; font-size: 46px; line-height: 1.12; text-align: center">„Hallo Claude, erstelle ein Angebot für Ferrostahl.“</div>
<div class="oc-abs oc-rise" style="--i: 2; top: 256px; right: 64px; left: 64px; color: var(--oc-mist); font-size: 16px; text-align: center">Delphine Achterberg · Bid Managerin · Team Ferrostahl</div>
<div class="oc-watch">
<div class="oc-watch-card oc-rise" style="--i: 6"><lucide-bot class="oc-icon" /><div class="oc-watch-title">Agent wählt die Bundles</div><div class="oc-watch-text">Sucht passend zum RfP, Delphine bestätigt nur</div></div>
<div class="oc-watch-card oc-rise" style="--i: 7"><lucide-link class="oc-icon" /><div class="oc-watch-title">Jede Aussage mit Quelle</div><div class="oc-watch-text">Angebot, interne Notiz und Source Map</div></div>
<div class="oc-watch-card oc-rise" style="--i: 8"><lucide-lock class="oc-icon" /><div class="oc-watch-title">Gegenprobe</div><div class="oc-watch-text">Teodoro von AluTech fragt dasselbe: gesperrt</div></div>
</div>

<!--
**0:30 – 1:40 (Übergang 0:10, Demo ca. 1:00)**

Delphine ist Bid Managerin bei Ferrostahl. Sie schreibt ihrem Agenten genau einen Satz. Achtet auf drei Dinge: Wer wählt das Wissen aus? Woher kommt jede Aussage? Und was passiert, wenn der Konkurrent fragt?

**Demo-Ablauf (kurz halten)**

1. Als Delphine: „Hallo Claude, erstelle ein Angebot für Ferrostahl.“ mit RfP.
2. Der Agent ruft choose_knowledge auf und schlägt Bundles vor. Bestätigen.
3. Im Entwurf eine Aussage mit Quelle zeigen, in der internen Notiz das Vertrauliche.
4. Gegenprobe als Teodoro (AluTech), dieselbe Frage: gesperrt.

Tipp: Teodoro vorher in einem zweiten Tab anmelden. Wenn die Zeit knapp wird, Schritt 3 weglassen.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise">Architektur</div>
<div class="oc-title oc-rise" style="--i: 1">Ein Worker, eine Policy, jedes Tool</div>
<div class="oc-arch">
<div class="oc-arch-col">
<div class="oc-node oc-rise" style="--i: 2"><lucide-bot class="oc-icon" /><div class="oc-node-title">Agent</div><div class="oc-node-text">Claude, OpenCode: MCP mit Session-Token</div></div>
<div class="oc-node oc-rise" style="--i: 3"><lucide-layout-dashboard class="oc-icon" /><div class="oc-node-title">Console</div><div class="oc-node-text">Admin: Teams, Nutzer, Bundles, Sessions</div></div>
</div>
<div class="oc-arch-arrows"><span class="oc-pop" style="--i: 4"><lucide-arrow-right class="oc-icon" /></span><span class="oc-pop" style="--i: 5"><lucide-arrow-right class="oc-icon" /></span></div>
<div class="oc-worker oc-rise" style="--i: 6">
<div class="oc-worker-head"><simple-icons-cloudflare class="oc-icon" />Platform · Cloudflare Worker</div>
<div class="oc-worker-row"><lucide-plug class="oc-icon" /><div><b>/mcp</b>13 Tools und 3 Skills für den Agenten</div></div>
<div class="oc-worker-row"><lucide-key-round class="oc-icon" /><div><b>/api</b>Admin-API mit Bearer-Sessions</div></div>
<div class="oc-worker-row oc-worker-policy"><lucide-shield-check class="oc-icon" /><div><b>Policy</b>prüft jeden Aufruf und loggt ihn</div></div>
</div>
<div class="oc-arch-arrows"><span class="oc-pop" style="--i: 8"><lucide-arrow-right class="oc-icon" /></span><span class="oc-pop" style="--i: 9"><lucide-arrow-right class="oc-icon" /></span></div>
<div class="oc-arch-col">
<div class="oc-node oc-rise" style="--i: 10"><lucide-database class="oc-icon" /><div class="oc-node-title">D1</div><div class="oc-node-text">Konzepte, Links, Regeln, Log, FTS5-Suche</div></div>
<div class="oc-node oc-rise" style="--i: 11"><lucide-archive class="oc-icon" /><div class="oc-node-title">R2</div><div class="oc-node-text">Bundle-Dateien (OKF 0.2), privat</div></div>
</div>
</div>
<div class="oc-tools oc-rise" style="--i: 13">
<span class="oc-tool">search_concepts</span><span class="oc-tool">read_concept</span><span class="oc-tool">follow_links</span><span class="oc-tool">choose_knowledge</span><span class="oc-tool">access_log</span><span>und 8 weitere</span>
</div>

<!--
**1:40 – 2:15**

So ist es gebaut. Der Agent spricht MCP mit unserem Platform-Worker auf Cloudflare. Er meldet sich mit einem Session-Token an, eingerichtet wird nichts. Dort gibt es 13 Tools, zum Beispiel Suche, Konzept lesen und Links folgen, dazu drei Skills, die der Agent direkt über MCP lädt: Bundles auswählen, Strategie empfehlen, RfP beantworten.

Admins verwalten Teams, Nutzer und Bundles in der Console über dieselbe API.

Wichtig ist die Mitte: Jeder Tool-Aufruf geht durch die Policy, bevor irgendetwas aus D1 oder R2 kommt. Konzepte, Links und Volltextsuche liegen in D1, die Bundle-Dateien privat in R2.
-->

---

```yaml
class: oc
```

<div class="oc-kicker oc-rise">Berechtigungen</div>
<div class="oc-title oc-rise" style="--i: 1">Policy als Daten, geprüft im Tool</div>
<div class="oc-grid oc-rise" style="--i: 2">
<div class="oc-head"></div>
<div class="oc-head"><lucide-server class="oc-icon" />Ferrostahl</div>
<div class="oc-head"><lucide-server class="oc-icon" />AluTech</div>
<div class="oc-head"><lucide-server class="oc-icon" />Portfolio</div>
<div class="oc-cell oc-person"><lucide-circle-user class="oc-icon" />Delphine</div>
<div class="oc-cell oc-yes"><lucide-check class="oc-icon" />alles</div>
<div class="oc-cell oc-no"><lucide-eye class="oc-icon" />nur öffentlich</div>
<div class="oc-cell oc-yes"><lucide-check class="oc-icon" />alles</div>
<div class="oc-cell oc-person"><lucide-circle-user class="oc-icon" />Teodoro</div>
<div class="oc-cell oc-no"><lucide-eye class="oc-icon" />nur öffentlich</div>
<div class="oc-cell oc-yes"><lucide-check class="oc-icon" />alles</div>
<div class="oc-cell oc-yes"><lucide-check class="oc-icon" />alles</div>
</div>
<div class="oc-abs oc-panel oc-rise" style="--i: 4; top: 402px; left: 64px; width: 832px; height: 48px; font-size: 14px">
<lucide-shield-check class="oc-icon" />
<div>Gleiche Frage. Delphine: „7 Stakeholder nennen die Migration gescheitert.“ Teodoro:<span v-click class="oc-reveal oc-locked">gesperrt.</span></div>
</div>

<!--
**2:15 – 2:35**

Der Kern für die harte Regel: Ferrostahl-Wissen darf nie bei AluTech landen. Die Regeln sind Daten in D1: wer, also Nutzer, Team oder Rolle, welches Bundle und welche Sensitivität, öffentlich, intern oder vertraulich. Geprüft wird im Tool, nicht im Prompt, für Suche, Lesen und Links gleich. Gesucht wird nur über erlaubte Konzepte, also verrät nicht einmal das Ranking etwas.

[click] Teodoro fragt dasselbe: gesperrt, und es steht im Access-Log.
-->

---

```yaml
class: oc
```

<div class="oc-kicker oc-rise">Wie wir es gebaut haben</div>
<div class="oc-title oc-rise" style="--i: 1">Bun-Monorepo, Effect 4, Alchemy auf Cloudflare</div>
<div class="oc-build">
<div class="oc-card oc-build-card oc-rise" style="--i: 2"><simple-icons-effect class="oc-icon" /><div class="oc-build-title">Effect 4</div><div class="oc-build-text">Jeder Baustein ist ein Service mit typisierten Fehlern. Auch MCP-Server und HTTP-API kommen aus Effect.</div></div>
<div class="oc-card oc-build-card oc-rise" style="--i: 3"><svg class="oc-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="M12 21.125 L4.0975 7.4375 L19.9025 7.4375 Z" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /></svg><div class="oc-build-title">Alchemy 2</div><div class="oc-build-text">Infrastruktur als TypeScript: ein Stack deployt D1, R2, Platform und Console, pro Stage.</div></div>
<div class="oc-card oc-build-card oc-rise" style="--i: 4"><lucide-search class="oc-icon" /><div class="oc-build-title">Suche in D1</div><div class="oc-build-text">OKF-Bundles werden geparst, Konzepte, Links und Aliase indexiert. Volltextsuche mit FTS5 und bm25.</div></div>
<div class="oc-card oc-build-card oc-rise" style="--i: 5"><lucide-check-check class="oc-icon" /><div class="oc-build-title">Qualität</div><div class="oc-build-text">Vitest, oxlint mit Effect-Regeln und tsgo-Typecheck. CI prüft jeden Push.</div></div>
</div>
<div class="oc-stack oc-rise" style="--i: 8; color: var(--oc-navy)">
<simple-icons-typescript class="oc-stack-logo" role="img" aria-label="TypeScript" />
<simple-icons-effect class="oc-stack-logo" role="img" aria-label="Effect-TS" />
<simple-icons-bun class="oc-stack-logo" role="img" aria-label="Bun" />
<simple-icons-oxc class="oc-stack-logo" role="img" aria-label="oxlint" />
<simple-icons-vitest class="oc-stack-logo" role="img" aria-label="Vitest" />
<svg class="oc-stack-logo" role="img" aria-label="Alchemy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="M12 21.125 L4.0975 7.4375 L19.9025 7.4375 Z" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /></svg>
<simple-icons-cloudflare class="oc-stack-logo" role="img" aria-label="Cloudflare" />
</div>

<!--
**2:35 – 2:55**

Gebaut als Bun-Monorepo in TypeScript. Jeder Baustein ist ein Effect-Service mit typisierten Fehlern, auch der MCP-Server selbst kommt aus Effect. Die ganze Infrastruktur ist ein Alchemy-Stack: D1, R2 und beide Worker, mit einem Befehl deployt. Die Bundles werden geparst und in D1 mit FTS5 durchsuchbar gemacht. Und jeder Push läuft durch Tests, Lint und Typecheck.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise">Danke</div>
<div class="oc-abs oc-hero oc-rise" style="--i: 1; top: 200px; left: 64px">Fragen?</div>
<div class="oc-abs oc-lead oc-rise" style="--i: 2; top: 280px; left: 64px; width: 721px">Platform und Console laufen live auf Cloudflare.</div>

<!--
**2:55 – 3:00**

Alles, was ihr gesehen habt, läuft live. Danke, wir freuen uns auf eure Fragen.
-->
