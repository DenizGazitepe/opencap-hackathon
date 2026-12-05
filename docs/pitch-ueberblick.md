# Pitch-Überblick: Problem, Lösung, USP

Kompakter Stand für das Team. Rohnotizen aus dem Gespräch mit den Organisatoren stehen in [überblick.md](überblick.md).

## Ausgangspunkt

- Eine große IT-Beratung hat viel Wissen in Team-Wikis (Kundenwissen und Portfolio).
- Es kommen viele Ausschreibungen gleichzeitig rein, jede braucht Wissen aus vielen Bereichen.

## Problem

- Man schafft es nicht, alle Angebote parallel gut zu bearbeiten.
    - In großen Firmen muss man mit zu vielen Leuten reden, und jeder hat seine eigene Meinung. Das heißt hin und her rennen, Zeit verlieren, und am Ende entscheidet die lauteste Meinung statt der Fakten.
- Der Vertriebler braucht gute Informationen, kommt aber normalerweise nicht gut an sie heran.
    - Die Angebote sind inhaltlich weniger attraktiv, zum Beispiel fehlt der Lösungsaspekt.
- Das Portfolio wird nicht genutzt.
    - Die Firma hat viel Arbeit ins Portfolio gesteckt, aber es landet nicht im Angebot. „Das haben wir schon dreimal gemacht“ steht nirgends drin.
- Bei der Vertragsgestaltung ist viel möglich (ergebnisbasiert, nach Volumen …), aber das wird nicht ausgenutzt.
    - Man verschenkt Hebel beim Preismodell.
- Vertrauliches Kundenwissen ist heikel.
    - Ferrostahl und AluTech sind Konkurrenten. Und selbst innerhalb von Ferrostahl gibt es Wissen, das für die Strategie spannend ist, aber **nicht** ins Angebot an Ferrostahl gehört.
- Vertriebler haben keine Lust auf Technik.
    - MCP, Config und CLI nutzt niemand freiwillig.

Belegt in der Aufgabe: „Experts are scarce and time is short“ und „möglichst viel Firmenwissen ins Angebot bringen, um sich besser darzustellen“. Dass 3C Aufträge verliert, steht nirgends. Das im Pitch nicht mit Zahlen behaupten.

## Lösung

- **Pro Kunde ein eigener, getrennt gehosteter MCP-Server.** AluTech-Wissen liegt nicht „in der Mitte“, sondern auf einem eigenen Server, den eine Ferrostahl-Persona gar nicht erreicht. Portfolio-Bundles sind für alle zugänglich.
- **„Hallo Claude, hier ist dein Wissen“: Der Agent wählt, der Mensch kann eingreifen.**
    - Der Vertriebler schreibt nur: „Angebot für Ferrostahl, hier ist das RfP.“
    - Der Agent wählt die Bundles selbst aus, passend zum RfP und zu dem, was die Persona sehen darf. Er zeigt an: „Ich nutze: Ferrostahl, SAP, Operations, Commercial Models. Weglassen oder ergänzen?“
    - Normalerweise klickt man nichts an, sondern bestätigt nur oder ignoriert die Frage. Null Klicks im Normalfall, volle Kontrolle wenn nötig.
    - Wer will, kann trotzdem ein Thema suchen und Bundles ein- oder ausschalten, in der Oberfläche oder im Gespräch mit dem Agenten. Damit ist auch die T2-Demo abgedeckt (laut Aufgabe ausdrücklich erlaubt: „UI, or an agent-facing interface“, „by simply talking to the agent“).
    - Was der Nutzer ausdrücklich festlegt (z. B. „nur `portfolio/cloud`“), ist bindend. Danach darf der Agent nur noch vorschlagen und verbindet erst nach einem „Ja“. Diese Sperre sitzt auf dem Server, nicht im Prompt. Jede Änderung an der Auswahl wird angesagt und steht im Zugriffslog.
- **Zwei Ebenen: Berechtigung und Auswahl**
    - **Berechtigung = was du sehen _darfst_.** Wird beim Anmelden automatisch festgelegt, über eine Regel-Datei (Policy). Weder Nutzer noch Agent können das ändern.
        - Delphine (Ferrostahl-Team): Portfolio komplett, Ferrostahl komplett (auch vertraulich), AluTech nur öffentlich.
        - Teodoro (AluTech-Team): Portfolio komplett, AluTech komplett, Ferrostahl nur öffentlich.
    - **Auswahl = was der Agent gerade _nutzt_.** Von dem, was man sehen darf, nimmt der Agent nur das, was zur Frage passt (bei SAP z. B. Ferrostahl, SAP, Operations, aber nicht Robotics). Das dient dem Fokus, nicht der Sicherheit.
    - **Bild:** Die Berechtigung ist der Bibliotheksausweis, sie legt fest, in welche Räume du darfst. Die Auswahl sind die Bücher, die du dir gerade auf den Tisch legst. Der Agent darf sich Bücher holen, aber nur aus Räumen, für die der Ausweis gilt.
    - Deshalb ist es kein Sicherheitsproblem, dass der Agent selbst auswählt: Selbst wenn er für Teodoro das Ferrostahl-Bundle auswählen wollte, sperrt die Berechtigung.
- **Ein Skill im One-Shot:** RfP rein, und es kommen (A) die Präsentation für den Kunden, (B) die interne Notiz und (C) die Quellenübersicht heraus.
    - Der Skill arbeitet mit Fakten aus den Bundles und nicht mit Meinungen. Er nutzt Portfolio und Referenzen („haben wir schon 3× gemacht“) und schlägt ein passendes Vertragsmodell vor (ergebnisbasiert oder nach Volumen).
    - Er trennt bewusst: Was vertraulich ist, prägt die Strategie, landet aber nur in B und nie in A.

## USP / Selling Point

- **Öfter gewinnen:** schneller bessere Angebote schreiben, die öfter angenommen werden, und damit langfristig mehr Umsatz.
- **Sicher und überzeugend im One-Shot:** Ein einziger Durchlauf liefert ein fertiges Angebot mit Belegen, ohne Meetings mit fünfzehn Leuten.
- **Das ganze Firmenwissen im Angebot:** Portfolio, Referenzen und Kundenkontext kommen zusammen, statt nur das, was die Leute im Raum wissen.
- **Kein Leak durch Architektur:** Die Trennung ist physisch pro Kunde und nicht nur ein Filter, der hoffentlich hält.
- **Ease of use:** „Kein Bock auf Technik“ ist kein Problem.

## Beispiel für den Wow-Moment (Ferrostahl)

| Was im RfP steht                              | Was der Agent zusätzlich weiß (mit Quelle, nur für die Ferrostahl-Persona)                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| „Erster Versuch hat nicht geliefert“          | 7 Stakeholder nennen die HANA-Migration gescheitert (`risks/hana-migration-project-outcome`). Vertrauen ist das Hauptthema.          |
| „Wir wollen Ergebnisse kaufen, keine Stunden“ | Sie wollen einen einzigen strategischen Partner, danach weitere Werke und ab 2028 ein S/4-Template (`commercial/customer-strategy`). |
| Lot C ist „optional“                          | Dort liegt das eigentliche Geschäft ab 2028.                                                                                         |

Diese Infos sind `confidential`. Sie prägen die Strategie und gehören in die interne Notiz (B), aber nicht in die Präsentation an den Kunden (A). Für die AluTech-Persona sind sie gesperrt, und genau dieser Kontrast ist der stärkste Demo-Moment.

## Kunden-Analyse & Score

**1. Kunden-Analyse (intern, nur in B):** Profil, was der Kunde wirklich will, wer entscheidet, versteckte Anforderungen (`requirements/`, 25 Stück), bekannte Risiken (`risks/`, 38 Stück), Wettbewerb.

**2. Score und Abdeckung pro Angebot:**

- **Score** nach den Kriterien aus dem RfP (Liefersicherheit 30 %, Preis/Risikoteilung 25 %, Vorgehen/Innovation 20 %, Wissen/Passung 15 %, Referenzen 10 %). Jeder Teilwert ist begründet. Keine Gewinnwahrscheinlichkeit, dafür fehlen die Daten.
- **Abdeckung:** RfP-Anforderungen ✅/⚠️/❌, versteckte Anforderungen adressiert (z. B. 18/25), Risiken mit Gegenmaßnahme (z. B. 22/38).
- **„So holst du mehr Punkte“:** konkrete Vorschläge, die man anklickt, um das Angebot zu verbessern.
- **Varianten:** Sicher, Mutig und Partner, jeweils mit Score und nötiger Freigabe. Nur die gewählte wird komplett ausgearbeitet.

**Warum stark:** Andere prüfen höchstens das RfP. Wir zeigen auch die versteckten Anforderungen und Risiken, denn die kennt nur, wer den Kunden kennt.

**Achtung:** Den Score berechnet eine getrennte Prüfung, nicht der Agent, der das Angebot geschrieben hat. Bei der AluTech-Persona bleibt die Analyse fast leer.

## Pitch (Reihenfolge)

1. **Pain:** Viele Angebote gleichzeitig, zu viele Leute mit eigenen Meinungen, das Portfolio bleibt ungenutzt, die Angebote holen nicht heraus, was drin wäre.
2. **Lösung:** was wir machen und **wohin wir wollen**, also eine Vision über den Vertrieb hinaus.
3. **Wie einfach für die Nutzer:** Live-Demo „Hallo Claude, hier ist dein Wissen“.
4. **Wie die Berechtigungen geregelt sind:** ein MCP-Server pro Kunde und die Unterscheidung vertraulich intern gegen vertraulich extern. Live der Leak-Test mit AluTech.
5. **Wie wir es gemacht haben:** Architektur auf einem Bild.
6. Eure eigene Bewertung und die drei größten Schwächen (das verlangt die Aufgabe).

## Offen

- Kosten und Pricing
