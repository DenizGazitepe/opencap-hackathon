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
<span class="oc-logo" style="width: 112px; height: 132px; color: #fff"></span>
<span class="oc-hero" style="font-size: 128px; line-height: 1">OpenCap</span>
</div>
<div class="oc-abs oc-lead oc-rise" style="--i: 1; top: 330px; left: 64px; font-size: 24px">Unsere Angebote sind no cap: Jede Aussage hat eine Quelle.</div>
<div class="oc-footer oc-rise" style="--i: 3">
<span>OpenCap · 5. Dezember 2026</span>
<span class="oc-display" style="color: var(--oc-sky)">fr fr · on god</span>
</div>

<!--
Kurze Frage an euch: Wer hat schon mal zehn Leute nach einer Info gefragt und elf Meinungen bekommen? (Pause, Hände abwarten.) Genau. Wir sind OpenCap, und bei uns gilt: no cap. Kein Gerede, jede Aussage mit Quelle, fr fr.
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
<span class="oc-logo" style="width: 58px; height: 68px; color: var(--oc-navy)"></span>
<div>
<div class="oc-solution-name">OpenCap</div>
<div class="oc-solution-sub">Ein Satz rein. Angebot in Minuten.</div>
</div>
</div>

<!--
So läuft es heute: Für eine Ausschreibung fragt man zehn Leute, und jeder hat eine eigene Meinung. [click] Das kostet Wochen, ist ineffizient, am Ende gewinnt die lauteste Meinung, und beim Preis wird verschenkt, was möglich wäre. [click] Mit OpenCap fragt eine Person einmal, und nach Minuten steht der Entwurf. Die Aufgabe sagt es selbst: Experten sind knapp und die Zeit ist kurz.
-->

---

```yaml
class: oc
```

<div class="oc-kicker oc-rise">Unsere Lösung</div>
<div class="oc-title oc-rise" style="--i: 1">Ein Satz rein. Fertiges Angebot raus.</div>
<div class="oc-prompt oc-rise" style="--i: 2"><span class="oc-type">„Angebot für Ferrostahl, hier ist das RfP.“</span></div>
<div class="oc-outputs">
<div class="oc-output oc-rise" style="--i: 10"><lucide-presentation class="oc-icon" />A · Angebot für den Kunden</div>
<div class="oc-output oc-rise" style="--i: 11"><lucide-lock class="oc-icon" />B · Sicher: nur berechtigte Bundles</div>
<div class="oc-output oc-rise" style="--i: 12"><lucide-link class="oc-icon" />C · Quelle für jede Aussage</div>
</div>
<div class="oc-gif oc-rise" style="--i: 4"><img src="/sales-team.gif" alt="Das Vertriebsteam jubelt am Laptop" /></div>
<div class="oc-abs oc-rise" style="--i: 5; top: 401px; left: 573px; color: var(--oc-ink); font-size: 12px">Der Vertrieb, wenn das Angebot in Minuten steht.</div>

<!--
Unsere Lösung: Der Vertriebler schreibt einen einzigen Satz, Angebot für Ferrostahl, hier ist das RfP. Heraus kommen drei Dinge: das Angebot für den Kunden, Sicherheit, weil nur Bundles genutzt werden, für die man berechtigt ist, und eine Quelle für jede Aussage. Fakten statt Meinungen, damit der Vertrieb öfter gewinnt. Und so sieht der Vertrieb aus, wenn das Angebot in Minuten steht. (Auf das Video zeigen.)
-->

---

```yaml
class: oc
```

<div class="oc-kicker oc-rise">Ein Tag mit Delphine, Bid Managerin</div>
<div class="oc-title oc-rise" style="--i: 1">„Hallo Claude, erstelle ein Angebot für Ferrostahl“</div>
<div class="oc-questions" style="top: 170px">
<div class="oc-card oc-question oc-rise" style="--i: 2">
<lucide-compass class="oc-icon" />
<div class="oc-question-title">Wo fange ich an?</div>
<div class="oc-before" style="--i: 0">E-Mails an zehn Teams</div>
<div class="oc-after">Entwurf am ersten Tag</div>
</div>
<div class="oc-card oc-question oc-rise" style="--i: 3">
<lucide-badge-check class="oc-icon" />
<div class="oc-question-title">Schon mal gemacht?</div>
<div class="oc-before" style="--i: 1">Suche in Ordnern</div>
<div class="oc-after">Referenz mit Quelle</div>
</div>
<div class="oc-card oc-question oc-rise" style="--i: 4">
<lucide-sparkles class="oc-icon" />
<div class="oc-question-title">Optimierte Angebote erstellen</div>
<div class="oc-before" style="--i: 2">Alte Angebote kopieren</div>
<div class="oc-after">Passgenau für Ferrostahl</div>
</div>
</div>
<div class="oc-abs oc-panel oc-rise" style="--i: 6; top: 350px; left: 64px; width: 832px; height: 58px">
<lucide-message-circle class="oc-icon" />
<div>
<div>„Ich nutze: Ferrostahl, SAP, Operations, Commercial Models. Passt das?“</div>
<div style="color: var(--oc-mist); font-size: 12px">Völlig autonom im Normalfall. Volle Kontrolle, wenn nötig.</div>
</div>
</div>

<!--
Ein Tag mit Delphine. Wo fange ich an? Statt zehn Teams anzuschreiben, hat sie am ersten Tag einen Entwurf. Haben wir das schon mal gemacht? Statt in Ordnern zu suchen, bekommt sie die passende Referenz mit Quelle. Und wie wird das Angebot besser? Statt alte Angebote zu kopieren, bekommt sie eines, das auf Ferrostahl und das RfP zugeschnitten ist. Und Delphine muss nichts einrichten: Im Normalfall arbeitet der Agent völlig autonom, wählt das Wissen selbst und fragt nur, ob es passt. Hier die Live-Demo.
-->

---

```yaml
class: oc
```

<div class="oc-kicker oc-rise">Berechtigungen</div>
<div class="oc-title oc-rise" style="--i: 1">Ein Ausweis statt ein Filter</div>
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
Wie verhindern wir Leaks? 3C betreut Ferrostahl und den Konkurrenten AluTech. Die Berechtigung ist wie ein Bibliotheksausweis: Sie legt fest, welche Räume man betreten darf. Jeder Kunde hat seinen eigenen Server, den eine fremde Persona gar nicht erreicht. Das ist kein Filter, der hoffentlich hält. Live-Test: Delphine fragt nach der Migration und erfährt, dass sieben Stakeholder sie für gescheitert halten, dass Ferrostahl einen strategischen Partner will und dass im optionalen Lot C das eigentliche Geschäft liegt. Das landet nur in der internen Notiz. [click] Teodoro stellt dieselbe Frage: gesperrt.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise">Wie wir es gebaut haben</div>
<div class="oc-title oc-rise" style="--i: 1">Architektur</div>
<div class="oc-flow">
<div class="oc-node oc-rise" style="--i: 2"><lucide-user class="oc-icon" /><div class="oc-node-title">Vertriebler</div><div class="oc-node-text">schreibt einen Satz und gibt das RfP</div></div>
<div class="oc-flow-arrow oc-pop" style="--i: 3"><lucide-arrow-right class="oc-icon" /></div>
<div class="oc-node oc-rise" style="--i: 4"><lucide-plug class="oc-icon" /><div class="oc-node-title">MCP</div><div class="oc-node-text">verbindet den Agenten mit dem Wissen</div></div>
<div class="oc-flow-arrow oc-pop" style="--i: 5"><lucide-arrow-right class="oc-icon" /></div>
<div class="oc-node oc-rise" style="--i: 6"><lucide-shield-check class="oc-icon" /><div class="oc-node-title">Policy</div><div class="oc-node-text">prüft bei jedem Aufruf den Ausweis und protokolliert ihn</div></div>
<div class="oc-flow-arrow oc-pop" style="--i: 7"><lucide-arrow-right class="oc-icon" /></div>
<div class="oc-mcps">
<div class="oc-node oc-rise" style="--i: 8"><lucide-server class="oc-icon" />Ferrostahl</div>
<div class="oc-node oc-rise" style="--i: 9"><lucide-server class="oc-icon" />AluTech</div>
<div class="oc-node oc-rise" style="--i: 10"><lucide-server class="oc-icon" />Portfolio</div>
</div>
</div>
<div class="oc-stack oc-rise" style="--i: 13">
<simple-icons-typescript class="oc-stack-logo" role="img" aria-label="TypeScript" />
<simple-icons-effect class="oc-stack-logo" role="img" aria-label="Effect-TS" />
<simple-icons-bun class="oc-stack-logo" role="img" aria-label="Bun" />
<simple-icons-oxc class="oc-stack-logo" role="img" aria-label="oxlint" />
<simple-icons-vitest class="oc-stack-logo" role="img" aria-label="Vitest" />
<svg class="oc-stack-logo" role="img" aria-label="Alchemy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="M12 21.125 L4.0975 7.4375 L19.9025 7.4375 Z" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /></svg>
<simple-icons-cloudflare class="oc-stack-logo" role="img" aria-label="Cloudflare" />
</div>

<!--
So haben wir es gebaut, mit TypeScript und Effect-TS in einem Bun-Monorepo, Infrastruktur als Code mit Alchemy auf Cloudflare. Der Vertriebler schreibt einen Satz und gibt das RfP. Über MCP holt sich der Agent das Wissen. Die Policy ist der Ausweis: Sie wird beim Login gesetzt, prüft jeden Aufruf, und weder Nutzer noch Agent können sie ändern. Dahinter liegt pro Kunde ein eigener Server, dazu einer für das Portfolio, und jeder Zugriff wird protokolliert.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise oc-live"><span class="oc-live-dot"></span>Live-Demo</div>
<div class="oc-abs oc-hero oc-rise" style="--i: 1; top: 118px; right: 64px; left: 64px; font-size: 64px; text-align: center">Jetzt zeigen wir’s.</div>
<div class="oc-bubble oc-rise" style="--i: 2"><span class="oc-type">„Angebot für Ferrostahl, hier ist das RfP.“</span></div>
<div class="oc-watch">
<div class="oc-watch-card oc-rise" style="--i: 8"><lucide-bot class="oc-icon" /><div class="oc-watch-title">Der Agent wählt selbst</div><div class="oc-watch-text">„Ich nutze: Ferrostahl, SAP, Operations, Commercial Models. Passt das?“</div></div>
<div class="oc-watch-card oc-rise" style="--i: 9"><lucide-file-text class="oc-icon" /><div class="oc-watch-title">A, B und C entstehen</div><div class="oc-watch-text">Angebot, interne Notiz, Quellen</div></div>
<div class="oc-watch-card oc-rise" style="--i: 10"><lucide-lock class="oc-icon" /><div class="oc-watch-title">Gegenprobe</div><div class="oc-watch-text">Teodoro von AluTech fragt dasselbe und bekommt „gesperrt“.</div></div>
</div>
<div class="oc-footer oc-rise" style="--i: 11">
<span class="oc-display" style="margin-left: auto; color: var(--oc-sky)">no cap, alles live</span>
</div>

<!--
Genug Folien, jetzt zeigen wir es live. Wir tippen genau einen Satz: Angebot für Ferrostahl, hier ist das RfP. Achtet auf drei Dinge: Erstens wählt der Agent das Wissen selbst und fragt nur, ob es passt. Zweitens entstehen A, B und C: das Angebot, die interne Notiz und die Quellen. Drittens die Gegenprobe: Teodoro von AluTech stellt dieselbe Frage und bekommt „gesperrt“. No cap, alles live.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise">Danke</div>
<div class="oc-abs oc-hero oc-rise" style="--i: 1; top: 200px; left: 64px; width: 772px">Öfter gewinnen, mit dem Wissen, das schon da ist.</div>
<div class="oc-abs oc-lead oc-rise" style="--i: 2; top: 319px; left: 64px; width: 721px">Wir ersetzen den Raum voller Experten durch eine Antwort, der alle vertrauen.</div>
<div class="oc-footer oc-rise" style="--i: 4">
<span style="margin-left: auto">Vielen Dank!</span>
</div>

<!--
Zum Schluss: Wir helfen dem Vertrieb, öfter zu gewinnen, mit dem Wissen, das schon da ist. Wir ersetzen den Raum voller Experten durch eine Antwort, der alle vertrauen. Vielen Dank, wir freuen uns auf eure Fragen.
-->
