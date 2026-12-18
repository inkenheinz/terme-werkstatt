/* M0 – Terme und Variablen. Aufgaben aus inhalte/M0.md (freigegebene Neufassung, Stand 07.11.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.

   Aufbau einer Aufgabe:
     titel, baustein: ['Sprache' | 'Einsetzen' | 'Situation' | 'Prüfen'], auftrag (gemeinsamer Auftrag, optional),
     text (Sachsituation, optional), bild (optional), teile: [Teilaufgaben a), b), …], tipps, variante (gleicher Aufbau).
   Jede Teilaufgabe hat (optional) einen eigenen auftrag und einen Typ:
     zahl (loesung, einheit) · term (loesung, mussEnthalten) · auswahl1/auswahlN (optionen, richtig, fest)
     zuordnen (links, rechts, paare) · karten (links, karten, paare – Karten können übrig bleiben)
     tabelle (namen, terme, werte) · gegenbeispiel (terme) · mehrere (felder: Liste von zahl/term mit label)
   XP: je Teilaufgabe (Stufe 1 und 2: 5 XP, Stufe 3: 10 XP), siehe js/config.js.
   Summen M0: Stufe 1 = 12 Teilaufgaben = 60 XP, Stufe 2 = 17 = 85 XP, Stufe 3 = 11 = 110 XP.
   Zeitansatz (inhalte/M0.md): Stufe 1 ≈ 20 min, Stufe 2 ≈ 37 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min. */
TW.modules.push({
  id: 'M0',
  titel: 'Terme und Variablen',

  // Einführung vor dem Einstiegs-Check (Text von Fr. Heinz, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'In der Mathematik schreibt man Rechnungen oft mit Buchstaben auf. Ein Beispiel: Ein Heft kostet 2 €. Für x Hefte bezahlst du `2 · x` €.',
      'Der Ausdruck `2 · x` ist ein **Term**. Der Buchstabe x ist eine **Variable**: ein Platzhalter für eine Zahl. Hier steht x für die **Anzahl** der Hefte.',
      'Setzt du für x eine Zahl ein, erhältst du den **Wert des Terms**. Für `x = 3` ergibt sich `2 · 3 = 6`. Drei Hefte kosten also 6 €. Für `x = 5` ergeben sich 10 €. Mit einem Term kann man also viele Rechnungen auf einmal aufschreiben.',
      'In diesem Modul lernst du, Terme zu lesen, selbst zu erstellen und mit Fachbegriffen zu beschreiben.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  // Der Gesamt-Sprachspeicher übernimmt automatisch Tabellen mit der Spalte „Begriff“ und den Reiter „Satzbausteine“.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Term', 'Rechenausdruck aus Zahlen, Variablen, Rechenzeichen und Klammern, ohne „=“', '`3x − 5`'],
        ['Variable', 'Platzhalter für eine Zahl (nicht für einen Gegenstand), meist ein Buchstabe', '`x` in `3x − 5`'],
        ['Wert des Terms', 'Ergebnis, wenn man für die Variable eine Zahl einsetzt', '`3x − 5` für `x = 4`: `3 · 4 − 5 = 7`'],
        ['gleichwertige Terme', 'Terme, die für jede eingesetzte Zahl denselben Wert haben', '`2x + 2x` und `4x`'],
        ['Summe', 'Term, bei dem zuletzt addiert wird; die Teile heißen **Summanden**', '`a + 3`: Summanden `a` und `3`'],
        ['Differenz', 'Term, bei dem zuletzt subtrahiert wird; die Teile heißen **Minuend** und **Subtrahend**', '`10 − x`: Minuend `10`, Subtrahend `x`'],
        ['Produkt', 'Term, bei dem zuletzt multipliziert wird; die Teile heißen **Faktoren**', '`4 · y`: Faktoren `4` und `y`'],
        ['Quotient', 'Term, bei dem zuletzt dividiert wird; die Teile heißen **Dividend** und **Divisor**', '`b : 2`: Dividend `b`, Divisor `2`'],
        ['Rechenreihenfolge', 'Klammern zuerst, dann Punkt vor Strich', '`3 · (x + 2)`: erst `x + 2`, dann mal 3'],
        ['Malpunkt weglassen', 'Zwischen Zahl und Variable (oder Zahl und Klammer) darf man den Malpunkt weglassen', '`3 · x = 3x` und `2 · (x + 1) = 2(x + 1)`']
      ] }
    ] },
    { titel: 'Vom Text zum Term', bloecke: [
      { typ: 'tabelle', spalten: ['Im Text steht …', 'Rechenzeichen'], zeilen: [
        ['vermehrt um, addiere, die Summe aus', '+'],
        ['vermindert um, subtrahiere, die Differenz aus', '−'],
        ['das Doppelte/Dreifache, multipliziere mit, das Produkt aus', '·'],
        ['die Hälfte, der dritte Teil, dividiere durch, der Quotient aus', ':']
      ] },
      { typ: 'text', text: 'Ein Term wird nach der Rechenart benannt, die zuletzt ausgeführt wird: `3 · (x + 4)` ist ein **Produkt** aus dem Faktor 3 und der Summe `x + 4`.' }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { situation: '„x Hefte“', text: 'x steht für die Anzahl der Hefte, nicht für „Hefte“.' },
        { situation: '„Subtrahiere 5 von x“', falsch: '`5 − x`', richtig: '`x − 5`' },
        { situation: 'Klammern ändern die Rechenreihenfolge.', text: '`3 · x + 1` ist nicht dasselbe wie `3 · (x + 1)`.' },
        { situation: 'Negative Zahlen in Klammern einsetzen: `x = −2` in `3x`', richtig: '`3 · (−2)`' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Der Term ist eine Summe/Differenz/ein Produkt/ein Quotient aus … und …“',
        '„Ich setze … für x ein und erhalte …“',
        '„Die Terme sind (nicht) gleichwertig, weil …“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Berechne den Wert des Terms `3 · (x − 2)` für `x = 5`.', teile: [{ typ: 'zahl', loesung: 9 }] },
    { auftrag: 'Entscheide, welcher Term zu „das Doppelte der Summe aus x und 3“ passt.',
      teile: [{ typ: 'auswahl1', optionen: ['`2x + 3`', '`2(x + 3)`', '`2 + x + 3`', '`x + 3 · 2`'], richtig: [1] }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Rechenarten erkennen', baustein: ['Sprache'],
        auftrag: 'Entscheide für jeden Term, ob er eine Summe, eine Differenz, ein Produkt oder ein Quotient ist.',
        teile: [
          { typ: 'zuordnen', hinweis: 'Tippe bei jedem Term auf die passende Rechenart.', rechtsFest: true, linksMischen: true,
            links: ['`7 + x`', '`12 − y`', '`5 · a`', '`x : 4`'],
            rechts: ['Summe', 'Differenz', 'Produkt', 'Quotient'], paare: [0, 1, 2, 3] },
          { typ: 'zuordnen', hinweis: 'Tippe bei jedem Term auf die passende Rechenart.', rechtsFest: true,
            links: ['`3 · x + 2`', '`3 · (x + 2)`'],
            rechts: ['Summe', 'Differenz', 'Produkt', 'Quotient'], paare: [0, 2] }
        ],
        tipps: ['Entscheidend ist die Rechnung, die zuletzt ausgeführt wird.'] },

      // S1.2 (ca. 5 min)
      { titel: 'Werte berechnen', baustein: ['Einsetzen'],
        auftrag: 'Berechne den Wert des Terms `4x − 7` für …',
        teile: [
          { auftrag: '`x = 3`', typ: 'zahl', loesung: 5 },
          { auftrag: '`x = 10`', typ: 'zahl', loesung: 33 },
          { auftrag: '`x = 0`', typ: 'zahl', loesung: -7 },
          { auftrag: '`x = −1`', typ: 'zahl', loesung: -11 }
        ],
        tipps: ['Ersetze x durch die Zahl und rechne Punkt vor Strich.', 'Setze negative Zahlen in Klammern, z. B. `2 · (−3)`.'] },

      // S1.3 (ca. 5 min)
      { titel: 'Passende Terme finden', baustein: ['Sprache'],
        auftrag: 'Entscheide, welche Terme zur Beschreibung passen. Es können mehrere richtig sein.',
        teile: [
          { auftrag: 'die Hälfte einer Zahl a', typ: 'auswahlN', optionen: ['`a : 2`', '`0,5a`', '`a/2`', '`2a`', '`a − 2`'], richtig: [0, 1, 2] },
          { auftrag: 'eine Zahl x, vermehrt um 7', typ: 'auswahlN', optionen: ['`x + 7`', '`7 + x`', '`7x`', '`x − 7`'], richtig: [0, 1] },
          { auftrag: 'das Dreifache einer Zahl y, vermindert um 1', typ: 'auswahlN', optionen: ['`3y − 1`', '`y · 3 − 1`', '`3(y − 1)`', '`1 − 3y`'], richtig: [0, 1] }
        ],
        tipps: ['Nutze die Liste „Vom Text zum Term“ im Wissensspeicher.'] },

      // S1.4 (ca. 5 min)
      { titel: 'Hefte und Blöcke', baustein: ['Situation'],
        text: 'Ein Heft kostet 2 €, ein Block 3 €. Der Term `2x + 3` gibt den Preis in € für x Hefte und einen Block an.',
        teile: [
          { auftrag: 'Entscheide, wofür x steht.', typ: 'auswahl1',
            optionen: ['die Anzahl der Hefte', 'ein Heft', 'der Preis eines Heftes', 'der Gesamtpreis'], richtig: [0] },
          { auftrag: 'Berechne den Preis für 4 Hefte und einen Block.', typ: 'zahl', loesung: 11, einheit: '€' },
          { auftrag: 'Berechne den Preis für 10 Hefte und einen Block.', typ: 'zahl', loesung: 23, einheit: '€' }
        ],
        tipps: ['Setze für x die Anzahl der Hefte ein.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe – ca. 37 min ================= */
    2: [
      // S2.1 (ca. 6 min)
      { titel: 'Terme und Beschreibungen', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Beschreibung zu welchem Term passt. Zwei Beschreibungen bleiben übrig.', typ: 'karten',
            links: ['`3 · (x + 4)`', '`3x + 4`', '`(x + 4) : 3`', '`x + 4 · 3`'],
            karten: ['das Produkt aus 3 und der Summe aus x und 4', 'die Summe aus dem Dreifachen von x und 4',
              'der Quotient aus der Summe aus x und 4 und der Zahl 3', 'die Summe aus x und dem Produkt aus 4 und 3',
              'das Dreifache der Differenz aus x und 4', 'die Differenz aus dem Dreifachen von x und 4'],
            paare: [0, 1, 2, 3] },
          { auftrag: 'Erstelle zu den beiden übrig gebliebenen Beschreibungen je einen Term.', typ: 'mehrere', felder: [
            { typ: 'term', label: '„das Dreifache der Differenz aus x und 4“', loesung: '3(x − 4)' },
            { typ: 'term', label: '„die Differenz aus dem Dreifachen von x und 4“', loesung: '3x − 4' }
          ] }
        ],
        tipps: ['Bestimme bei jedem Term zuerst die Rechnung, die zuletzt ausgeführt wird.'],
        variante: {
          teile: [
            { auftrag: 'Entscheide, welche Beschreibung zu welchem Term passt. Zwei Beschreibungen bleiben übrig.', typ: 'karten',
              links: ['`2(x − 5)`', '`2x − 5`', '`(x − 5) : 2`', '`x − 5 · 2`'],
              karten: ['das Produkt aus 2 und der Differenz aus x und 5', 'die Differenz aus dem Doppelten von x und 5',
                'der Quotient aus der Differenz aus x und 5 und der Zahl 2', 'die Differenz aus x und dem Produkt aus 5 und 2',
                'das Doppelte der Summe aus x und 5', 'die Summe aus dem Doppelten von x und 5'],
              paare: [0, 1, 2, 3] },
            { auftrag: 'Erstelle zu den beiden übrig gebliebenen Beschreibungen je einen Term.', typ: 'mehrere', felder: [
              { typ: 'term', label: '„das Doppelte der Summe aus x und 5“', loesung: '2(x + 5)' },
              { typ: 'term', label: '„die Summe aus dem Doppelten von x und 5“', loesung: '2x + 5' }
            ] }
          ] } },

      // S2.2 (ca. 7 min) – Prüfung auf Gleichwertigkeit
      { titel: 'Terme erstellen', baustein: ['Sprache'],
        auftrag: 'Erstelle zu jeder Beschreibung einen Term.',
        teile: [
          { auftrag: '„Dividiere die Summe aus x und 6 durch 2.“', typ: 'term', loesung: '(x + 6) : 2' },
          { auftrag: '„Subtrahiere von 30 das Doppelte der Summe aus x und 5.“', typ: 'term', loesung: '30 − 2(x + 5)' },
          { auftrag: '„Subtrahiere 8 vom Vierfachen einer Zahl y.“', typ: 'term', loesung: '4y − 8' }
        ],
        tipps: ['Schreibe zuerst den Teil auf, der zuerst berechnet wird, und setze ihn in Klammern.'],
        variante: {
          auftrag: 'Erstelle zu jeder Beschreibung einen Term.',
          teile: [
            { auftrag: '„Multipliziere die Differenz aus x und 3 mit 4.“', typ: 'term', loesung: '4(x − 3)' },
            { auftrag: '„Addiere zum Dreifachen einer Zahl x die Differenz aus x und 4.“', typ: 'term', loesung: '3x + (x − 4)' },
            { auftrag: '„Subtrahiere 5 vom Doppelten einer Zahl a.“', typ: 'term', loesung: '2a − 5' }
          ] } },

      // S2.3 (ca. 4 min)
      { titel: 'Reihenfolge bei Minus und Geteilt', baustein: ['Sprache'],
        auftrag: 'Entscheide, welche Sätze den Term beschreiben. Es können mehrere richtig sein.',
        teile: [
          { auftrag: '`5 − x`', typ: 'auswahlN', optionen: ['„Subtrahiere x von 5.“', '„5, vermindert um x“', '„Subtrahiere 5 von x.“', '„die Differenz aus x und 5“'], richtig: [0, 1] },
          { auftrag: '`x : 4`', typ: 'auswahlN', optionen: ['„Dividiere x durch 4.“', '„der vierte Teil von x“', '„Dividiere 4 durch x.“', '„der Quotient aus 4 und x“'], richtig: [0, 1] }
        ],
        tipps: ['Bei „subtrahiere A von B“ steht B vorne.'],
        variante: {
          auftrag: 'Entscheide, welche Sätze den Term beschreiben. Es können mehrere richtig sein.',
          teile: [
            { auftrag: '`10 − y`', typ: 'auswahlN', optionen: ['„Subtrahiere y von 10.“', '„10, vermindert um y“', '„Subtrahiere 10 von y.“', '„die Differenz aus y und 10“'], richtig: [0, 1] },
            { auftrag: '`y : 3`', typ: 'auswahlN', optionen: ['„Dividiere y durch 3.“', '„der dritte Teil von y“', '„Dividiere 3 durch y.“', '„der Quotient aus 3 und y“'], richtig: [0, 1] }
          ] } },

      // S2.4 (ca. 7 min). Antwortoptionen zu b) mit Fr. Heinz abgestimmt (Paare zur Auswahl).
      { titel: 'Drei Terme, eine Tabelle', baustein: ['Einsetzen', 'Prüfen'],
        teile: [
          { auftrag: 'Berechne die Werte der Terme für `x = −1`, `0`, `1` und `2`.', typ: 'tabelle',
            namen: ['T₁', 'T₂', 'T₃'], terme: ['2(x + 3)', '2x + 3', '2x + 6'], werte: [-1, 0, 1, 2] },
          { auftrag: 'Entscheide, welche Terme gleichwertig sein könnten.', typ: 'auswahl1', fest: true,
            optionen: ['T₁ und T₂', 'T₁ und T₃', 'T₂ und T₃', 'keine zwei Terme'], richtig: [1] },
          { auftrag: 'Entscheide, welche Aussage stimmt.', typ: 'auswahl1', fest: true, optionen: [
            '„Ein einziger Unterschied in der Tabelle zeigt sicher, dass zwei Terme nicht gleichwertig sind.“',
            '„Gleiche Werte in der Tabelle zeigen sicher, dass zwei Terme gleichwertig sind.“'], richtig: [0] }
        ],
        tipps: ['Gleichwertig heißt: für jede Zahl derselbe Wert.'],
        variante: {
          teile: [
            { auftrag: 'Berechne die Werte der Terme für `x = −1`, `0`, `1` und `2`.', typ: 'tabelle',
              namen: ['T₁', 'T₂', 'T₃'], terme: ['3(x − 1)', '3x − 3', '3x − 1'], werte: [-1, 0, 1, 2] },
            { auftrag: 'Entscheide, welche Terme gleichwertig sein könnten.', typ: 'auswahl1', fest: true,
              optionen: ['T₁ und T₂', 'T₁ und T₃', 'T₂ und T₃', 'keine zwei Terme'], richtig: [0] },
            { auftrag: 'Entscheide, welche Aussage stimmt.', typ: 'auswahl1', fest: true, optionen: [
              '„Ein einziger Unterschied in der Tabelle zeigt sicher, dass zwei Terme nicht gleichwertig sind.“',
              '„Gleiche Werte in der Tabelle zeigen sicher, dass zwei Terme gleichwertig sind.“'], richtig: [0] }
          ] } },

      // S2.5 (ca. 6 min)
      { titel: 'Kino', baustein: ['Situation'],
        text: 'Ein Kinoticket kostet 9 €, eine Portion Popcorn 4 €.',
        teile: [
          { auftrag: 'Erstelle einen Term für den Preis von x Tickets und einer Portion Popcorn.', typ: 'term', loesung: '9x + 4' },
          // b) mit Fr. Heinz umformuliert (vorher „… für x Personen“ – das verriet die Antwort zu d)
          { auftrag: 'Jede Person kauft ein Ticket und eine Portion Popcorn. Erstelle einen Term mit x für den Gesamtpreis.', typ: 'term', loesung: '13x' },
          { auftrag: 'Berechne mit deinem Term aus b) den Preis für 5 Personen.', typ: 'zahl', loesung: 65, einheit: '€' },
          { auftrag: 'Entscheide, wofür x in b) steht.', typ: 'auswahl1',
            optionen: ['die Anzahl der Personen', 'eine Person', 'der Preis für eine Person', 'der Gesamtpreis'], richtig: [0] }
        ],
        tipps: ['Was kostet es für eine Person, was für zwei, was für x?'],
        // V: Schwimmbad (Formulierungen analog zum Original)
        variante: {
          text: 'Ein Eintritt ins Schwimmbad kostet 4 €, eine Portion Pommes 3 €.',
          teile: [
            { auftrag: 'Erstelle einen Term für den Preis von x Eintritten und einer Portion Pommes.', typ: 'term', loesung: '4x + 3' },
            { auftrag: 'Jede Person kauft einen Eintritt und eine Portion Pommes. Erstelle einen Term mit x für den Gesamtpreis.', typ: 'term', loesung: '7x' },
            { auftrag: 'Berechne mit deinem Term aus b) den Preis für 5 Personen.', typ: 'zahl', loesung: 35, einheit: '€' },
            { auftrag: 'Entscheide, wofür x in b) steht.', typ: 'auswahl1',
              optionen: ['die Anzahl der Personen', 'eine Person', 'der Preis für eine Person', 'der Gesamtpreis'], richtig: [0] }
          ] } },

      // S2.6 (ca. 7 min)
      { titel: 'Streichholz-Muster', baustein: ['Situation'],
        bild: { typ: 'streichhoelzer', form: 'quadrat', anzahlen: [1, 2, 3], alt: 'Quadrate aus Streichhölzern in einer Reihe: 1, 2 und 3 Quadrate' },
        teile: [
          { auftrag: 'Bestimme die Anzahl der Hölzer für 4 und für 5 Quadrate.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: '4 Quadrate:', loesung: 13, einheit: 'Hölzer' },
            { typ: 'zahl', label: '5 Quadrate:', loesung: 16, einheit: 'Hölzer' }
          ] },
          { auftrag: 'Entscheide, welche Terme die Anzahl der Hölzer für n Quadrate angeben.', typ: 'auswahlN',
            optionen: ['`3n + 1`', '`1 + 3 · n`', '`4n − (n − 1)`', '`4n`', '`n + 3`'], richtig: [0, 1, 2] },
          { auftrag: 'Berechne die Anzahl der Hölzer für 20 Quadrate.', typ: 'zahl', loesung: 61, einheit: 'Hölzer' }
        ],
        tipps: ['Zähle, wie viele Hölzer mit jedem neuen Quadrat dazukommen.'],
        variante: {
          bild: { typ: 'streichhoelzer', form: 'dreieck', anzahlen: [1, 2, 3], alt: 'Dreiecke aus Streichhölzern in einer Reihe: 1, 2 und 3 Dreiecke' },
          teile: [
            { auftrag: 'Bestimme die Anzahl der Hölzer für 4 und für 5 Dreiecke.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: '4 Dreiecke:', loesung: 9, einheit: 'Hölzer' },
              { typ: 'zahl', label: '5 Dreiecke:', loesung: 11, einheit: 'Hölzer' }
            ] },
            { auftrag: 'Entscheide, welche Terme die Anzahl der Hölzer für n Dreiecke angeben.', typ: 'auswahlN',
              optionen: ['`2n + 1`', '`1 + 2n`', '`3n − (n − 1)`', '`3n`', '`n + 2`'], richtig: [0, 1, 2] },
            { auftrag: 'Berechne die Anzahl der Hölzer für 20 Dreiecke.', typ: 'zahl', loesung: 41, einheit: 'Hölzer' }
          ],
          tipps: ['Zähle, wie viele Hölzer mit jedem neuen Dreieck dazukommen.'] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 4 min)
      { titel: 'Gegenbeispiel', baustein: ['Prüfen'],
        teile: [
          { auftrag: 'Widerlege die Aussage „`3x + 1` und `3(x + 1)` sind gleichwertig“. Gib dazu eine Zahl für x und die Werte beider Terme an.',
            typ: 'gegenbeispiel', terme: ['3x + 1', '3(x + 1)'] },
          { auftrag: 'Entscheide, um wie viel sich die Werte der beiden Terme unterscheiden.', typ: 'auswahl1', fest: true,
            optionen: ['immer um 2', 'immer um 1', 'immer um 3', 'je nach x verschieden'], richtig: [0] }
        ],
        tipps: ['Ein einziges Gegenbeispiel reicht.', 'Vergleiche die Werte für zwei verschiedene Zahlen.'],
        variante: {
          teile: [
            { auftrag: 'Widerlege die Aussage „`2x + 5` und `2(x + 5)` sind gleichwertig“. Gib dazu eine Zahl für x und die Werte beider Terme an.',
              typ: 'gegenbeispiel', terme: ['2x + 5', '2(x + 5)'] },
            { auftrag: 'Entscheide, um wie viel sich die Werte der beiden Terme unterscheiden.', typ: 'auswahl1', fest: true,
              optionen: ['immer um 5', 'immer um 2', 'immer um 10', 'je nach x verschieden'], richtig: [0] }
          ] } },

      // S3.2 (ca. 4 min)
      { titel: 'Bjarnes Fehler', baustein: ['Prüfen'],
        text: 'Bjarne soll zu „Subtrahiere von 20 die Summe aus x und 4“ einen Term erstellen. Er schreibt `20 − x + 4`.',
        teile: [
          { auftrag: 'Entscheide, welcher Fehler vorliegt.', typ: 'auswahl1',
            optionen: ['Die Klammer um die Summe fehlt.', '20 und x sind vertauscht.', 'Es müsste „mal“ statt „minus“ heißen.'], richtig: [0] },
          // b) und c) auf Wunsch von Fr. Heinz getauscht: erst den richtigen Term erstellen, dann beide berechnen
          { auftrag: 'Erstelle den richtigen Term.', typ: 'term', loesung: '20 − (x + 4)' },
          { auftrag: 'Berechne Bjarnes Term und den richtigen Term für `x = 6`.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'Bjarnes Term:', loesung: 18 },
            { typ: 'zahl', label: 'richtiger Term:', loesung: 10 }
          ] }
        ],
        tipps: ['Was soll von 20 abgezogen werden: nur x oder die ganze Summe?'],
        variante: {
          text: 'Bjarne soll zu „Subtrahiere von 15 die Differenz aus x und 3“ einen Term erstellen. Er schreibt `15 − x − 3`.',
          teile: [
            { auftrag: 'Entscheide, welcher Fehler vorliegt.', typ: 'auswahl1',
              optionen: ['Die Klammer um die Differenz fehlt.', '15 und x sind vertauscht.', 'Es müsste „mal“ statt „minus“ heißen.'], richtig: [0] },
            { auftrag: 'Erstelle den richtigen Term.', typ: 'term', loesung: '15 − (x − 3)' },
            { auftrag: 'Berechne Bjarnes Term und den richtigen Term für `x = 5`.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'Bjarnes Term:', loesung: 7 },
              { typ: 'zahl', label: 'richtiger Term:', loesung: 13 }
            ] }
          ],
          tipps: ['Was soll von 15 abgezogen werden: nur x oder die ganze Differenz?'] } },

      // S3.3 (ca. 6 min)
      { titel: 'Zaubertrick', baustein: ['Situation'],
        text: 'Alva zeigt einen Zaubertrick: „Denk dir eine Zahl. Verdopple sie. Addiere 10. Halbiere das Ergebnis. Subtrahiere deine gedachte Zahl.“',
        teile: [
          { auftrag: 'Erstelle einen Term mit x für den Trick.', typ: 'term', loesung: '(2x + 10) : 2 − x', mussEnthalten: 'x' },
          { auftrag: 'Bestimme die Zahl, die immer herauskommt.', typ: 'zahl', loesung: 5 },
          { auftrag: 'Entscheide, welche Änderung bewirkt, dass immer 7 herauskommt.', typ: 'auswahl1',
            optionen: ['Addiere 14 statt 10.', 'Addiere 7 statt 10.', 'Subtrahiere am Ende 7 statt deiner Zahl.'], richtig: [0] }
        ],
        tipps: ['Schreibe jeden Schritt als Term auf: `x`, dann `2x`, dann `2x + 10` usw.', 'Probiere den Trick mit zwei verschiedenen Zahlen aus.'],
        variante: {
          text: 'Alva zeigt einen Zaubertrick: „Denk dir eine Zahl. Verdreifache sie. Addiere 12. Teile durch 3. Subtrahiere deine gedachte Zahl.“',
          teile: [
            { auftrag: 'Erstelle einen Term mit x für den Trick.', typ: 'term', loesung: '(3x + 12) : 3 − x', mussEnthalten: 'x' },
            { auftrag: 'Bestimme die Zahl, die immer herauskommt.', typ: 'zahl', loesung: 4 },
            { auftrag: 'Entscheide, welche Änderung bewirkt, dass immer 6 herauskommt.', typ: 'auswahl1',
              optionen: ['Addiere 18 statt 12.', 'Addiere 6 statt 12.', 'Teile durch 6 statt durch 3.'], richtig: [0] }
          ],
          tipps: ['Schreibe jeden Schritt als Term auf: `x`, dann `3x`, dann `3x + 12` usw.', 'Probiere den Trick mit zwei verschiedenen Zahlen aus.'] } },

      // S3.4 (ca. 6 min)
      { titel: 'Rechteck', baustein: ['Situation'],
        text: 'Ein Rechteck ist 3 cm länger als breit. Die Breite ist b (in cm).',
        teile: [
          { auftrag: 'Erstelle einen Term für den Umfang.', typ: 'term', loesung: '4b + 6' },
          { auftrag: 'Berechne den Umfang für `b = 4`.', typ: 'zahl', loesung: 22, einheit: 'cm' },
          { auftrag: 'Entscheide, welche Terme den Umfang ebenfalls angeben.', typ: 'auswahlN',
            optionen: ['`2(b + b + 3)`', '`2b + 2b + 6`', '`b + b + 3 + b + 3`', '`b · (b + 3)`'], richtig: [0, 1] }
        ],
        tipps: ['Erstelle zuerst einen Term für die Länge.', 'Der Umfang ist die Summe aller vier Seiten.'],
        // V: Dreieck (Formulierungen analog zum Original)
        variante: {
          text: 'Ein Dreieck hat die Seitenlängen `a`, `a + 2` und `2a` (in cm).',
          teile: [
            { auftrag: 'Erstelle einen Term für den Umfang.', typ: 'term', loesung: '4a + 2' },
            { auftrag: 'Berechne den Umfang für `a = 5`.', typ: 'zahl', loesung: 22, einheit: 'cm' },
            { auftrag: 'Entscheide, welche Terme den Umfang ebenfalls angeben.', typ: 'auswahlN',
              optionen: ['`a + a + 2 + 2a`', '`2(2a + 1)`', '`3a + 2`', '`a · 2a`'], richtig: [0, 1] }
          ],
          tipps: ['Der Umfang ist die Summe aller drei Seiten.'] } }
    ]
  },

  // Reserve: derzeit nicht in der App. Bei Bedarf in „stufen“ verschieben.
  reserve: [
    { titel: 'Terme erkennen', baustein: ['Sprache'],
      teile: [{ auftrag: 'Entscheide, welche Ausdrücke Terme sind.', typ: 'auswahlN',
        optionen: ['`3x − 5`', '`2 · 7 + 1`', '`x + 2 = 5`', '`4 · (a + 1)`'], richtig: [0, 1, 3] }] },
    { titel: 'Namen bei der Division', baustein: ['Sprache'],
      teile: [{ auftrag: 'Entscheide, welcher Fachbegriff zu welchem Teil von `18 : 6` passt.', typ: 'zuordnen',
        links: ['`18`', '`6`', '`18 : 6`'], rechts: ['Dividend', 'Divisor', 'Quotient'], paare: [0, 1, 2] }] },
    { titel: 'Wert mit Klammer', baustein: ['Einsetzen'],
      teile: [{ auftrag: 'Berechne den Wert des Terms `2 · (a + 5)` für `a = −1`.', typ: 'zahl', loesung: 8 }] }
  ],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Gegeben sind die Terme `4 · x + 3` und `4 · (x + 3)`.',
    aufgaben: [
      'Beschreibe die Struktur beider Terme in ganzen Sätzen. Verwende die Fachbegriffe Summe, Produkt, Summand und Faktor. (ca. 6 min)',
      'Erstelle zu jedem Term eine kurze Sachgeschichte. Gib jeweils an, wofür x steht. (ca. 10 min)',
      'Berechne beide Terme für `x = 2` und für `x = 5`. Vergleiche die Ergebnisse und erläutere, was sie in deinen Sachgeschichten jeweils bedeuten. (ca. 9 min)'
    ],
    satzbausteine: [
      '„Der Term ist eine Summe aus … und …“', '„Der Term ist ein Produkt aus … und …“',
      '„Der erste Summand ist …, der zweite Summand ist …“', '„Der eine Faktor ist …, der andere Faktor ist …“',
      '„In meiner Geschichte steht x für die Anzahl der …“', '„Für x = … erhalte ich … Das bedeutet in meiner Geschichte, dass …“'
    ],
    checkliste: ['Struktur beider Terme mit Fachbegriffen beschrieben', 'zwei Geschichten mit Angabe, wofür x steht',
      'vier Werte berechnet', 'Ergebnisse verglichen und in den Geschichten gedeutet', 'ganze Sätze']
  }
});
