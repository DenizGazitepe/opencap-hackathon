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
**0:20**

Kurze Frage an euch: Wer hat schon mal zehn Leute nach einer Info gefragt und elf Meinungen bekommen? *(Pause, Hände abwarten.)* Genau. Wir sind OpenCap, und bei uns gilt: no cap. Jede Aussage in unseren Angeboten hat eine Quelle.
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
**0:40**

So läuft es heute: Eine Ausschreibung kommt rein, und die Bid Managerin läuft zehn Leuten hinterher: SAP, Betrieb, Pricing, Kundenteam. Jeder hat eine eigene Meinung.

[click] Das kostet Wochen und macht ineffizient. Am Ende gewinnt die lauteste Meinung, und beim Preis wird verschenkt, was drin wäre. Die Aufgabe sagt es selbst: Experten sind knapp, die Zeit ist kurz.

[click] Mit OpenCap fragt eine Person, einmal. Und nach Minuten steht der Entwurf.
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
**0:30**

Der Vertriebler schreibt genau einen Satz: „Angebot für Ferrostahl, hier ist das RfP.“ Heraus kommen drei Dinge:

- A, das Angebot für den Kunden.
- B, und das ist uns wichtig: Es ist sicher, denn der Agent nutzt nur Wissen, für das man berechtigt ist.
- C, eine Quelle für jede Aussage.

Fakten statt Meinungen. *(Aufs GIF zeigen.)* Und so sieht der Vertrieb aus, wenn das Angebot in Minuten steht.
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
**0:30**

Ein Tag mit Delphine, Bid Managerin bei Ferrostahl.

- Wo fange ich an? Statt E-Mails an zehn Teams hat sie am ersten Tag einen Entwurf.
- Haben wir das schon mal gemacht? Statt in Ordnern zu suchen, bekommt sie die passende Referenz mit Quelle.
- Und statt alte Angebote zu kopieren, bekommt sie eines, das passgenau auf Ferrostahl zugeschnitten ist.

Einrichten muss sie nichts. Der Agent sagt nur: „Ich nutze Ferrostahl, SAP, Operations, Commercial Models. Passt das?“ Völlig autonom im Normalfall, volle Kontrolle, wenn nötig.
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
**0:30**

Jetzt die heikle Frage: 3C betreut Ferrostahl und gleichzeitig den Konkurrenten AluTech. Wie verhindern wir Leaks?

Unsere Berechtigung funktioniert wie ein Ausweis. Er legt beim Login fest, welche Räume man betreten darf. Delphine sieht Ferrostahl komplett, von AluTech nur Öffentliches. Bei Teodoro von AluTech ist es genau umgekehrt.

Dieselbe Frage: Delphine erfährt, dass sieben Stakeholder die Migration für gescheitert halten. Das landet nur in der internen Notiz, nie im Angebot.

[click] Teodoro fragt dasselbe: gesperrt.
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
**0:25**

Unter der Haube ist es einfach: Der Vertriebler schreibt seinen Satz. Über MCP, den offenen Standard für Agenten-Tools, holt sich der Agent das Wissen. Bei jedem Aufruf prüft die Policy den Ausweis und protokolliert ihn, und weder Nutzer noch Agent können sie ändern. Dahinter hat jeder Kunde seinen eigenen Server. Das ist kein Filter, der hoffentlich hält, sondern eine Tür, die zu ist.

Gebaut mit TypeScript und Effect auf Bun, getestet mit Vitest, mit Alchemy als Infrastruktur-Code auf Cloudflare deployt.

*Optional (die Aufgabe verlangt die drei größten Schwächen):* Ehrlich gesagt: Es fehlt noch ein echtes Login mit SSO, wir sind nur so gut wie die gepflegten Bundles, und Kosten und Pricing sind noch offen.
-->

---

```yaml
class: oc oc-dark
```

<div class="oc-kicker oc-rise oc-live"><span class="oc-live-dot"></span>Live-Demo</div>
<div class="oc-abs oc-hero oc-rise" style="--i: 1; top: 150px; right: 64px; left: 64px; font-size: 64px; text-align: center">Null Klicks. Volle Kontrolle.</div>
<div class="oc-abs oc-rise" style="--i: 2; top: 238px; right: 64px; left: 64px; color: var(--oc-mist); font-size: 16px; text-align: center">Delphine Achterberg · Bid Managerin · Team Ferrostahl</div>
<div class="oc-watch">
<div class="oc-watch-card oc-rise" style="--i: 6"><lucide-bot class="oc-icon" /><div class="oc-watch-title">Agent wählt selbst</div><div class="oc-watch-text">Passendes Wissen zum RfP, nur bestätigen</div></div>
<div class="oc-watch-card oc-rise" style="--i: 7"><lucide-id-card class="oc-icon" /><div class="oc-watch-title">Ausweis regelt Zugriff</div><div class="oc-watch-text">AluTech nur öffentlich</div></div>
<div class="oc-watch-card oc-rise" style="--i: 8"><lucide-lock class="oc-icon" /><div class="oc-watch-title">Gegenprobe</div><div class="oc-watch-text">Teodoro fragt dasselbe und bekommt „gesperrt“</div></div>
</div>
<div class="oc-footer oc-rise" style="--i: 9">
<span class="oc-display" style="margin-left: auto; color: var(--oc-sky)">no cap, alles live</span>
</div>

<!--
**0:15 Übergang, danach ca. 1:30 Demo**

Achtet auf drei Dinge: Wer wählt das Wissen aus? Was darf Delphine sehen? Und was passiert, wenn der Konkurrent fragt? Wir zeigen’s live.

**Demo-Ablauf**

1. Als Delphine anmelden. Tippen: „Angebot für Ferrostahl, hier ist das RfP.“
2. Der Agent schlägt das Wissen vor: Ferrostahl, SAP, Operations, Commercial Models. Kurz bestätigen.
3. A, B und C zeigen: im Angebot eine Aussage mit Quelle anklicken, in der internen Notiz das Vertrauliche zeigen.
4. Gegenprobe: Als Teodoro (AluTech) dieselbe Frage stellen. Ergebnis: gesperrt.

Tipp: Teodoro vorher in einem zweiten Browser-Tab anmelden.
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
**0:20**

Zum Schluss: Wir helfen dem Vertrieb, öfter zu gewinnen, mit dem Wissen, das schon da ist. Wir ersetzen den Raum voller Experten durch eine Antwort, der alle vertrauen. Vielen Dank, wir freuen uns auf eure Fragen.
-->
