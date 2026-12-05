Pitch:

- Neues angebot erhalten, jetzt erstmal hin und herrennen um die ganzen informationen zu sammeln für ein angebot -> das ist nervig

Live demo:

- zugriff wer hat auf was zugriff? Wie bekommt man in Claude Zugriff? Wie wird das sichergestellt und einfach für user?
- wie kommen daten rein, werden diese geupdatet? Sieht man das irgnedwo?
- Was macht der Agent? Datenquellen auswählen die zulässig sind, andere sollten dann ja garnicht erst ausgewählt werden? Dann Analysen machen oder sowas?
- Angebot und Analyse kommt raus

Ausgangspunkt:

- Viel wissen verstreut verteilt
- Mehrere Ausschreibungen gleichzeitig, jede Bruacht wissen aus vielen bereichen

Problem:

- man schafft nicht alle angebote gleichzeitig abzuarbeiten -> viele Leute mit denen man reden muss, viel hin und herrenen, viele Meinungen -> nicht alle angebote abarbeitbar -> Effizienz/Zeitverlust
- durch zu wenig Information (auch kein Lösungsaspekt oder, kein Portfolio ) -> keine guten Informationen, Vertriebler braucht gute Informationen, kommt aber nicht an sie heran -> zeit knapp, experten sind rar -> nicht so attraktive Angebote -> Geld geht verloren beim Angebot

Lösung:

- sehr einfach bedienbar für nutzer der kein bock auf technik hat
- berechtigungen auch automatisch
- getrennte bundles für ferostahl und andere zb dass nicht vermischt wird und agent automatisch korrekt nimmt
- User soll einfach ganz simple eingeben können ja mache angebot und dann ergebnis erhalten, Agent macht alles autoatmisch
- Transparency es wird angeziegt aus welchen datenquellen etc das geholt wird -> sicherer und überzeugender oneshot
- Agent schaut sich auch Portfolio der Firma an (Slogan, Referenzen Testimonials schon 3 mal gemacht)
- Agent geht extrameile schickt vllt auch mail oder sowas dunno

## USP / Selling Point

- **Öfter gewinnen:** schneller bessere Angebote schreiben, die öfter angenommen werden, und damit langfristig mehr Umsatz.
- **Sicher und überzeugend im One-Shot:** Ein einziger Durchlauf liefert ein fertiges Angebot mit Belegen, ohne Meetings mit fünfzehn Leuten.
- **Das ganze Firmenwissen im Angebot:** Portfolio, Referenzen und Kundenkontext kommen zusammen, statt nur das, was die Leute im Raum wissen.
- **Kein Leak durch Architektur:** Die Trennung ist physisch pro Kunde und nicht nur ein Filter, der hoffentlich hält.
- **Ease of use:** „Kein Bock auf Technik“ ist kein Problem.
- Quellen ob wahr transparacy wird direkt erkannt
- Risiko und alles sollte abgeschätzt werden kann auch alles erfüllt werden und sowas die kriterien und sowas Zeig mir wie viele bits für diesen kunden schon
  welche kontaktdaten sind da drin welche grafen sind da drin, baue mir doch ein pitchdeck
  Wie werden daten eingespeist und weiterhin gepflegt
  wann wurden daten zueltzt aktualisiert das muss auch mitgegeben werden
  Damit man so sieht ok so ein score oder sowas und was das angebot dann abdeckt und sowa svllt auch checkst du?

## Nice to have:

- "Wie kann sich das angebot besser durchsetzen" Marktanalyse der competitors welche es gibt, KI schaut sich das unternehmen an, an das das Angebot rausgeht und entscheidet dementsprechend welche punkte überzeugen können mit welchen preis.
- Vollautomation: Versand per Mail, Antwort geht direkt an Kunden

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

## Pitch (Reihenfolge)

1. **Pain:** Viele Angebote gleichzeitig, zu viele Leute mit eigenen Meinungen, das Portfolio bleibt ungenutzt, die Angebote holen nicht heraus, was drin wäre.
2. **Lösung:** was wir machen und **wohin wir wollen**, also eine Vision über den Vertrieb hinaus.
3. **Wie einfach für die Nutzer:** Live-Demo „Mache mal angebot für x“.
4. **Wie die Berechtigungen geregelt sind:** ein MCP-Server pro Kunde und die Unterscheidung vertraulich intern gegen vertraulich extern. Live der Leak-Test mit AluTech.
5. **Wie wir es gemacht haben:** Architektur auf einem Bild.
6. Eure eigene Bewertung und die drei größten Schwächen (das verlangt die Aufgabe).
