/* M2 – Multiplizieren, Ausmultiplizieren, Ausklammern. Aufgaben aus inhalte/M2.md (freigegebene Fassung, Stand 12.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.

   Aufbau wie data/m1.js. Neu in M2:
     term: produkt (als Produkt geschrieben), ggt (als Produkt mit dem größten gemeinsamen Faktor; teilweise ausgeklammert
           → eigene Rückmeldung), vereinfachtText (eigene Meldung, wenn gleichwertig, aber nicht vereinfacht)
     bild: flaeche (Rechteckmodell mit zwei Teilflächen), boegen (Einführung) · Einführung: Absatz { bild: {...} }
   XP: Stufe 1 = 12 Teilaufgaben = 60 XP, Stufe 2 = 20 = 100 XP, Stufe 3 = 10 = 100 XP.
   Zeitansatz (inhalte/M2.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 35 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min.
   Ergänzt (nicht wörtlich in M2.md): Kurztitel der Aufgaben, Optionen der Varianten „entsprechend“, gezielte Rückmeldungen
   in den Varianten S2.2 a/b, S2.3 c, S2.4 b (analog zum Original), Tipps der Varianten S3.1–S3.4, Lösungswege (weg). */
TW.modules.push({
  id: 'M2',
  titel: 'Multiplizieren, Ausmultiplizieren, Ausklammern',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'Ein Rechteck ist 3 cm breit und `(x + 4)` cm lang. Seine Fläche kannst du auf zwei Wegen berechnen: als Produkt `3 · (x + 4)` oder als Summe der beiden Teilflächen `3 · x + 3 · 4 = 3x + 12`. Beide Terme sind gleichwertig.',
      { bild: { typ: 'flaeche', breite: '3', teile: ['x', '4'], flaechen: ['3 · x = 3x', '3 · 4 = 12'], gesamt: 'x + 4',
        titel: 'Fläche: `3 · (x + 4) = 3x + 12`', unter: 'Produkt: `3 · (x + 4)` | Summe der Teilflächen: `3x + 12`',
        alt: 'Rechteck, 3 breit, geteilt in die Längen x und 4. Teilflächen 3 · x = 3x und 3 · 4 = 12. Fläche: 3 · (x + 4) = 3x + 12' } },
      'Wenn du eine Zahl mit einer Klammer multiplizierst, multiplizierst du jeden Summanden in der Klammer mit dieser Zahl: `3 · (x + 4) = 3x + 12`. Das heißt **Ausmultiplizieren**. Der umgekehrte Weg heißt **Ausklammern**: Aus `3x + 12` wird `3 · (x + 4)`.',
      'Ein Trick dafür: Zeichne von der Zahl vor der Klammer einen Bogen zu jedem Summanden in der Klammer. Jeder Bogen bedeutet „mal“: `2 · (a − 5) = 2 · a − 2 · 5 = 2a − 10`. So vergisst du keinen Summanden.',
      { bild: { typ: 'boegen' } },
      'Auch Variablen kann man multiplizieren: `x · x = x²` und `3x · 2x = 6x²`.',
      'In diesem Modul lernst du, Produkte mit Variablen zu vereinfachen, Terme auszumultiplizieren und auszuklammern.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Produkt, Faktor', 'Produkt: Ergebnis einer Multiplikation, auch der ganze Malterm; Faktor: jede Zahl oder Variable, die multipliziert wird', '`3x` ist ein Produkt; 3 und `x` sind seine Faktoren'],
        ['Distributivgesetz', '`a · (b + c) = a · b + a · c`', '`3 · (x + 4) = 3x + 12`'],
        ['ausmultiplizieren', 'jeden Summanden in der Klammer mit dem Faktor vor der Klammer multiplizieren', '`2(a − 5) = 2a − 10`'],
        ['ausklammern', 'einen gemeinsamen Faktor vor eine Klammer schreiben', '`6x + 9 = 3(2x + 3)`'],
        ['größter gemeinsamer Faktor', 'die größte Zahl (und Variable), die in allen Summanden steckt', 'bei `12x − 18` ist es 6']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', punkte: [
        'Produkte vereinfachen: Zahlen multiplizieren, Variablen multiplizieren: `3a · 4b = 12ab`; `2x · 5x = 10x²`',
        'Ausmultiplizieren: jeden Summanden in der Klammer mit dem Faktor multiplizieren, Vorzeichen beachten: Plus mal Minus ergibt Minus; Minus mal Minus ergibt Plus.',
        'Ausklammern: größten gemeinsamen Faktor suchen; jeden Summanden durch ihn teilen; Ergebnis in die Klammer schreiben; durch Ausmultiplizieren prüfen.'
      ] }
    ] },
    { titel: 'Schreibregeln (Terme)', bloecke: [
      { typ: 'liste', punkte: [
        'Jede Umformung in einer neuen Zeile, „=“ untereinander.',
        '„=“ steht nur zwischen gleichwertigen Termen; keine Rechenketten.'
      ] },
      { typ: 'rechnung', titel: 'Beispiel', zeilen: ['5a − 2(a − 3)', '= 5a − 2a + 6', '= 3a + 6'] }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { falsch: '`x · x = 2x`', richtig: '`x · x = x²`', text: '`x` mal `x`, nicht `x` plus `x`' },
        { falsch: '`3x · 2x = 6x` und `3x · 2x = 5x²`', richtig: '`3x · 2x = 6x²`', text: 'Zahlen multiplizieren, `x · x = x²`' },
        { falsch: '`3(x + 4) = 3x + 4`', richtig: '`3(x + 4) = 3x + 12`', text: 'jeder Summand wird multipliziert' },
        { falsch: '`−2(x − 3) = −2x − 6`', richtig: '`−2(x − 3) = −2x + 6`', text: 'Minus mal Minus ergibt Plus' },
        { falsch: '`5x + 5 = 5(x)`', richtig: '`5x + 5 = 5(x + 1)`', text: '`5 = 5 · 1`, die 1 bleibt in der Klammer' },
        { falsch: '`12x − 18 = 2(6x − 9)`', richtig: '`12x − 18 = 6(2x − 3)`', text: 'den größten gemeinsamen Faktor ausklammern' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Ich multipliziere jeden Summanden in der Klammer mit …“',
        '„Der größte gemeinsame Faktor von … und … ist …“',
        '„Die Fläche kann ich als Produkt … oder als Summe … schreiben.“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Vereinfache `−2(x − 3)`, indem du ausmultiplizierst.', teile: [{ typ: 'term', loesung: '−2x + 6', vereinfacht: true }] },
    { auftrag: 'Stelle `8x + 12` als Produkt dar, indem du den größten gemeinsamen Faktor ausklammerst.', teile: [{ typ: 'term', loesung: '4(2x + 3)', ggt: true }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Produkte erkennen', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Terme Produkte sind.', typ: 'auswahlN',
            optionen: ['`3x`', '`x · y`', '`2(x + 1)`', '`3 + x`', '`2x + 1`'], richtig: [0, 1, 2] },
          { auftrag: 'Entscheide, welche Schreibweisen dasselbe bedeuten wie `4 · x · y`.', typ: 'auswahlN',
            optionen: ['`4xy`', '`x · 4 · y`', '`4 · xy`', '`4 + x + y`', '`4x + y`'], richtig: [0, 1, 2] }
        ],
        tipps: ['Ein Term ist ein Produkt, wenn zuletzt multipliziert wird. Den Malpunkt zwischen Zahl und Variable darf man weglassen.'] },

      // S1.2 (ca. 6 min)
      { titel: 'Multiplizieren und Ausmultiplizieren', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du (aus)multiplizierst.',
        teile: [
          { auftrag: '`3a · 4b`', typ: 'term', loesung: '12ab', vereinfacht: true,
            weg: ['3a · 4b', '= 3 · 4 · a · b', '= 12ab'] },
          { auftrag: '`2x · 5x`', typ: 'term', loesung: '10x²', vereinfacht: true,
            weg: ['2x · 5x', '= 2 · 5 · x · x', '= 10x²'],
            fehler: [{ gleich: ['10x', '7x²'], text: 'Die Zahlen werden multipliziert, und x · x = x².' }] },
          { auftrag: '`4(x + 2)`', typ: 'term', loesung: '4x + 8', vereinfacht: true,
            weg: ['4(x + 2)', '= 4 · x + 4 · 2', '= 4x + 8'],
            fehler: [{ gleich: ['4x + 2'], text: 'Auch die 2 in der Klammer wird mit 4 multipliziert.' }] },
          { auftrag: '`5(2a − 1)`', typ: 'term', loesung: '10a − 5', vereinfacht: true,
            weg: ['5(2a − 1)', '= 5 · 2a − 5 · 1', '= 10a − 5'] }
        ],
        tipps: ['Zahlen mit Zahlen und Variablen mit Variablen multiplizieren. Bei Klammern: jeden Summanden mit dem Faktor vor der Klammer multiplizieren.'] },

      // S1.3 (ca. 5 min)
      { titel: 'Rechteckmodell', baustein: ['Situation'],
        bild: { typ: 'flaeche', breite: '3', teile: ['x', '4'] },
        teile: [
          { auftrag: 'Gib einen Term für den Flächeninhalt des linken Teilrechtecks an.', typ: 'term', loesung: '3x', vereinfacht: true },
          { auftrag: 'Gib den Flächeninhalt des rechten Teilrechtecks an.', typ: 'zahl', loesung: 12 },
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des ganzen Rechtecks als Summe der Teilflächen.', typ: 'term', loesung: '3x + 12', vereinfacht: true,
            vereinfachtText: 'Dein Term stimmt. Schreibe ihn als Summe der beiden Teilflächen und fasse jede Teilfläche zusammen.',
            weg: ['3 · x + 3 · 4', '= 3x + 12'] }
        ],
        tipps: ['Flächeninhalt eines Rechtecks = Länge · Breite.'] },

      // S1.4 (ca. 5 min)
      { titel: 'Richtig oder falsch', baustein: ['Prüfen'],
        auftrag: 'Entscheide, ob die Umformung richtig ist. Gib bei falschen Umformungen das richtige Ergebnis an.',
        teile: [
          { auftrag: '`3(x + 4) = 3x + 4`', typ: 'richtigFalsch', richtig: false, korrektur: '3x + 12' },
          { auftrag: '`2(a + 5) = 2a + 10`', typ: 'richtigFalsch', richtig: true },
          { auftrag: '`x · x = 2x`', typ: 'richtigFalsch', richtig: false, korrektur: 'x²' }
        ],
        tipps: ['Setze für x eine Zahl ein, z. B. `x = 3`, und vergleiche beide Seiten.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Ausmultiplizieren oder ausklammern?', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welcher Vorgang dargestellt ist: `3(x + 2) = 3x + 6`', typ: 'auswahl1', fest: true,
            optionen: ['Ausmultiplizieren', 'Ausklammern'], richtig: [0] },
          { auftrag: 'Entscheide, welcher Vorgang dargestellt ist: `6x + 9 = 3(2x + 3)`', typ: 'auswahl1', fest: true,
            optionen: ['Ausklammern', 'Ausmultiplizieren'], richtig: [0] },
          { auftrag: 'Entscheide, welche Beschreibung zu `3(x + 2) = 3x + 6` passt.', typ: 'auswahl1', optionen: [
            '„Jeder Summand in der Klammer wird mit 3 multipliziert.“',
            '„Nur der erste Summand wird mit 3 multipliziert.“',
            '„3 wird zu jedem Summanden addiert.“'], richtig: [0] }
        ],
        tipps: ['Ausmultiplizieren macht aus einem Produkt eine Summe, Ausklammern macht aus einer Summe ein Produkt.'],
        variante: {
          teile: [
            { auftrag: 'Entscheide, welcher Vorgang dargestellt ist: `5(a − 1) = 5a − 5`', typ: 'auswahl1', fest: true,
              optionen: ['Ausmultiplizieren', 'Ausklammern'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Vorgang dargestellt ist: `4x + 10 = 2(2x + 5)`', typ: 'auswahl1', fest: true,
              optionen: ['Ausklammern', 'Ausmultiplizieren'], richtig: [0] },
            { auftrag: 'Entscheide, welche Beschreibung zu `5(a − 1) = 5a − 5` passt.', typ: 'auswahl1', optionen: [
              '„Jeder Summand in der Klammer wird mit 5 multipliziert.“',
              '„Nur der erste Summand wird mit 5 multipliziert.“',
              '„5 wird zu jedem Summanden addiert.“'], richtig: [0] }
          ] } },

      // S2.2 (ca. 7 min)
      { titel: 'Ausmultiplizieren mit Vorzeichen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
        teile: [
          { auftrag: '`−3(2x − 5)`', typ: 'term', loesung: '−6x + 15', vereinfacht: true,
            weg: ['−3(2x − 5)', '= (−3) · 2x + (−3) · (−5)', '= −6x + 15'],
            fehler: [{ gleich: ['−6x − 15'], text: '(−3) · (−5) ergibt plus 15.' }] },
          { auftrag: '`2x(3x − 4)`', typ: 'term', loesung: '6x² − 8x', vereinfacht: true,
            weg: ['2x(3x − 4)', '= 2x · 3x − 2x · 4', '= 6x² − 8x'],
            fehler: [{ gleich: ['6x − 8x', '6x − 4'], text: 'x · x = x², und auch die 4 wird mit 2x multipliziert.' }] },
          { auftrag: '`−(4a + 1)`', typ: 'term', loesung: '−4a − 1', vereinfacht: true,
            weg: ['−(4a + 1)', '= (−1) · 4a + (−1) · 1', '= −4a − 1'] },
          { auftrag: '`0,5(4y − 6)`', typ: 'term', loesung: '2y − 3', vereinfacht: true,
            weg: ['0,5(4y − 6)', '= 0,5 · 4y − 0,5 · 6', '= 2y − 3'] }
        ],
        tipps: ['Plus mal Minus ergibt Minus; Minus mal Minus ergibt Plus. Ein Minus vor der Klammer bedeutet „mal (−1)“.'],
        variante: {
          auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
          teile: [
            { auftrag: '`−4(3x − 2)`', typ: 'term', loesung: '−12x + 8', vereinfacht: true,
              weg: ['−4(3x − 2)', '= (−4) · 3x + (−4) · (−2)', '= −12x + 8'],
              fehler: [{ gleich: ['−12x − 8'], text: '(−4) · (−2) ergibt plus 8.' }] },
            { auftrag: '`3a(2a + 5)`', typ: 'term', loesung: '6a² + 15a', vereinfacht: true,
              weg: ['3a(2a + 5)', '= 3a · 2a + 3a · 5', '= 6a² + 15a'],
              fehler: [{ gleich: ['6a + 15a', '6a + 5'], text: 'a · a = a², und auch die 5 wird mit 3a multipliziert.' }] },
            { auftrag: '`−(2y − 7)`', typ: 'term', loesung: '−2y + 7', vereinfacht: true,
              weg: ['−(2y − 7)', '= (−1) · 2y + (−1) · (−7)', '= −2y + 7'] },
            { auftrag: '`1,5(2x + 4)`', typ: 'term', loesung: '3x + 6', vereinfacht: true,
              weg: ['1,5(2x + 4)', '= 1,5 · 2x + 1,5 · 4', '= 3x + 6'] }
          ] } },

      // S2.3 (ca. 7 min) – geprüft: gleichwertig, als Produkt geschrieben und mit dem größten gemeinsamen Faktor
      { titel: 'Ausklammern', baustein: ['Umformen'],
        auftrag: 'Stelle die Terme als Produkt dar, indem du den größten gemeinsamen Faktor ausklammerst.',
        teile: [
          { auftrag: '`12x − 18`', typ: 'term', loesung: '6(2x − 3)', ggt: true,
            weg: ['12x − 18', '= 6 · 2x − 6 · 3', '= 6(2x − 3)'] },
          { auftrag: '`4a + 4b`', typ: 'term', loesung: '4(a + b)', ggt: true,
            weg: ['4a + 4b', '= 4 · a + 4 · b', '= 4(a + b)'] },
          { auftrag: '`5x + 5`', typ: 'term', loesung: '5(x + 1)', ggt: true,
            weg: ['5x + 5', '= 5 · x + 5 · 1', '= 5(x + 1)'],
            fehler: [{ gleich: ['5x'], text: 'Wo ist die 5 geblieben? 5 = 5 · 1, also bleibt eine 1 in der Klammer.' }] },
          { auftrag: '`3x² + 6x`', typ: 'term', loesung: '3x(x + 2)', ggt: true,
            weg: ['3x² + 6x', '= 3x · x + 3x · 2', '= 3x(x + 2)'] }
        ],
        tipps: ['Prüfe dein Ergebnis, indem du wieder ausmultiplizierst.'],
        variante: {
          auftrag: 'Stelle die Terme als Produkt dar, indem du den größten gemeinsamen Faktor ausklammerst.',
          teile: [
            { auftrag: '`15y − 10`', typ: 'term', loesung: '5(3y − 2)', ggt: true,
              weg: ['15y − 10', '= 5 · 3y − 5 · 2', '= 5(3y − 2)'] },
            { auftrag: '`7a − 7b`', typ: 'term', loesung: '7(a − b)', ggt: true,
              weg: ['7a − 7b', '= 7 · a − 7 · b', '= 7(a − b)'] },
            { auftrag: '`8x + 8`', typ: 'term', loesung: '8(x + 1)', ggt: true,
              weg: ['8x + 8', '= 8 · x + 8 · 1', '= 8(x + 1)'],
              fehler: [{ gleich: ['8x'], text: 'Wo ist die 8 geblieben? 8 = 8 · 1, also bleibt eine 1 in der Klammer.' }] },
            { auftrag: '`2x² − 10x`', typ: 'term', loesung: '2x(x − 5)', ggt: true,
              weg: ['2x² − 10x', '= 2x · x − 2x · 5', '= 2x(x − 5)'] }
          ] } },

      // S2.4 (ca. 6 min)
      { titel: 'Ausmultiplizieren und zusammenfassen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`3(x + 2) + 4x`', typ: 'term', loesung: '7x + 6', vereinfacht: true,
            weg: ['3(x + 2) + 4x', '= 3x + 6 + 4x', '= 7x + 6'] },
          { auftrag: '`6a − 3(a − 4)`', typ: 'term', loesung: '3a + 12', vereinfacht: true,
            weg: ['6a − 3(a − 4)', '= 6a − 3a + 12', '= 3a + 12'],
            fehler: [{ gleich: ['3a − 12'], text: '(−3) · (−4) ergibt plus 12.' }] },
          { auftrag: '`2(x + 1) + 3(x − 4)`', typ: 'term', loesung: '5x − 10', vereinfacht: true,
            weg: ['2(x + 1) + 3(x − 4)', '= 2x + 2 + 3x − 12', '= 5x − 10'] }
        ],
        tipps: ['Erst ausmultiplizieren, dann gleichartige Glieder zusammenfassen. Jeder Schritt in eine neue Zeile.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`2(y + 5) + 3y`', typ: 'term', loesung: '5y + 10', vereinfacht: true,
              weg: ['2(y + 5) + 3y', '= 2y + 10 + 3y', '= 5y + 10'] },
            { auftrag: '`7b − 2(b − 1)`', typ: 'term', loesung: '5b + 2', vereinfacht: true,
              weg: ['7b − 2(b − 1)', '= 7b − 2b + 2', '= 5b + 2'],
              fehler: [{ gleich: ['5b − 2'], text: '(−2) · (−1) ergibt plus 2.' }] },
            { auftrag: '`4(a − 1) + 2(a + 3)`', typ: 'term', loesung: '6a + 2', vereinfacht: true,
              weg: ['4(a − 1) + 2(a + 3)', '= 4a − 4 + 2a + 6', '= 6a + 2'] }
          ] } },

      // S2.5 (ca. 5 min)
      { titel: 'Fläche auf zwei Wegen', baustein: ['Situation'],
        bild: { typ: 'flaeche', breite: '2x', teile: ['x', '5'] },
        teile: [
          { auftrag: 'Erstelle einen Term für den Flächeninhalt als Produkt.', typ: 'term', loesung: '2x(x + 5)', produkt: true },
          { auftrag: 'Erstelle einen Term für den Flächeninhalt als Summe der Teilflächen.', typ: 'term', loesung: '2x² + 10x', vereinfacht: true,
            vereinfachtText: 'Dein Term stimmt. Schreibe ihn als Summe der beiden Teilflächen und fasse jede Teilfläche zusammen.',
            weg: ['2x · x + 2x · 5', '= 2x² + 10x'] },
          { auftrag: 'Berechne den Flächeninhalt für `x = 3`.', typ: 'zahl', loesung: 48 }
        ],
        tipps: ['Breite mal ganze Länge ergibt das Produkt; die Teilflächen zusammen ergeben die Summe.'],
        variante: {
          bild: { typ: 'flaeche', breite: '3a', teile: ['a', '2'] },
          teile: [
            { auftrag: 'Erstelle einen Term für den Flächeninhalt als Produkt.', typ: 'term', loesung: '3a(a + 2)', produkt: true },
            { auftrag: 'Erstelle einen Term für den Flächeninhalt als Summe der Teilflächen.', typ: 'term', loesung: '3a² + 6a', vereinfacht: true,
              vereinfachtText: 'Dein Term stimmt. Schreibe ihn als Summe der beiden Teilflächen und fasse jede Teilfläche zusammen.',
              weg: ['3a · a + 3a · 2', '= 3a² + 6a'] },
            { auftrag: 'Berechne den Flächeninhalt für `a = 4`.', typ: 'zahl', loesung: 72 }
          ] } },

      // S2.6 (ca. 5 min)
      { titel: 'Wer hat recht?', baustein: ['Prüfen'],
        text: 'Bjarne multipliziert `4(x − 3)` aus und erhält `4x − 3`. Alva erhält `4x − 12`.',
        teile: [
          { auftrag: 'Berechne für `x = 5` die Werte von `4(x − 3)`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle',
            terme: ['4(x − 3)', '4x − 3', '4x − 12'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [5] },
          { auftrag: 'Entscheide, wer richtig ausmultipliziert hat.', typ: 'auswahl1', fest: true,
            optionen: ['Alva', 'Bjarne'], richtig: [0] },
          { auftrag: 'Erkläre, welchen Fehler Bjarne gemacht hat.', typ: 'auswahl1', optionen: [
            'Er hat nur x mit 4 multipliziert, nicht die 3.',
            'Er hat 4 und 3 addiert.',
            'Er hat das Vorzeichen falsch gesetzt.'], richtig: [0] }
        ],
        tipps: ['Ein einziger abweichender Wert zeigt, dass zwei Terme nicht gleichwertig sind.'],
        variante: {
          text: 'Bjarne multipliziert `3(y + 4)` aus und erhält `3y + 4`. Alva erhält `3y + 12`.',
          teile: [
            { auftrag: 'Berechne für `y = 2` die Werte von `3(y + 4)`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle', variable: 'y',
              terme: ['3(y + 4)', '3y + 4', '3y + 12'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [2] },
            { auftrag: 'Entscheide, wer richtig ausmultipliziert hat.', typ: 'auswahl1', fest: true,
              optionen: ['Alva', 'Bjarne'], richtig: [0] },
            { auftrag: 'Erkläre, welchen Fehler Bjarne gemacht hat.', typ: 'auswahl1', optionen: [
              'Er hat nur y mit 3 multipliziert, nicht die 4.',
              'Er hat 3 und 4 addiert.',
              'Er hat das Vorzeichen falsch gesetzt.'], richtig: [0] }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 5 min)
      { titel: 'Mehrere Klammern', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`2x(x − 3) − x(x + 5)`', typ: 'term', loesung: 'x² − 11x', vereinfacht: true,
            weg: ['2x(x − 3) − x(x + 5)', '= 2x² − 6x − x² − 5x', '= x² − 11x'] },
          { auftrag: '`3(2a − b) − 2(a − 4b)`', typ: 'term', loesung: '4a + 5b', vereinfacht: true,
            weg: ['3(2a − b) − 2(a − 4b)', '= 6a − 3b − 2a + 8b', '= 4a + 5b'] }
        ],
        tipps: ['Multipliziere jede Klammer einzeln aus und schreibe das Ergebnis in eine neue Zeile.',
          'Achte bei `−x(x + 5)` und `−2(a − 4b)` auf die Vorzeichen.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`3y(y + 2) − y(2y − 1)`', typ: 'term', loesung: 'y² + 7y', vereinfacht: true,
              weg: ['3y(y + 2) − y(2y − 1)', '= 3y² + 6y − 2y² + y', '= y² + 7y'] },
            { auftrag: '`4(x − 2y) − 3(x − y)`', typ: 'term', loesung: 'x − 5y', vereinfacht: true,
              weg: ['4(x − 2y) − 3(x − y)', '= 4x − 8y − 3x + 3y', '= x − 5y'] }
          ],
          tipps: ['Multipliziere jede Klammer einzeln aus und schreibe das Ergebnis in eine neue Zeile.',
            'Achte bei `−y(2y − 1)` und `−3(x − y)` auf die Vorzeichen.'] } },

      // S3.2 (ca. 5 min)
      { titel: 'Geschickt ausklammern', baustein: ['Umformen'],
        teile: [
          { auftrag: 'Stelle `6x²y − 9xy` als Produkt dar, indem du den größten gemeinsamen Faktor ausklammerst.', typ: 'term', loesung: '3xy(2x − 3)', ggt: true,
            weg: ['6x²y − 9xy', '= 3xy · 2x − 3xy · 3', '= 3xy(2x − 3)'] },
          { auftrag: 'Berechne geschickt: `17 · 23 + 17 · 77`', typ: 'zahl', loesung: 1700 }
        ],
        tipps: ['Bei a) steckt in beiden Summanden nicht nur eine Zahl, sondern auch x und y.',
          'Bei b) kommt 17 in beiden Produkten vor.'],
        variante: {
          teile: [
            { auftrag: 'Stelle `10ab² + 15ab` als Produkt dar, indem du den größten gemeinsamen Faktor ausklammerst.', typ: 'term', loesung: '5ab(2b + 3)', ggt: true,
              weg: ['10ab² + 15ab', '= 5ab · 2b + 5ab · 3', '= 5ab(2b + 3)'] },
            { auftrag: 'Berechne geschickt: `13 · 48 + 13 · 52`', typ: 'zahl', loesung: 1300 }
          ],
          tipps: ['Bei a) steckt in beiden Summanden nicht nur eine Zahl, sondern auch a und b.',
            'Bei b) kommt 13 in beiden Produkten vor.'] } },

      // S3.3 (ca. 5 min)
      { titel: 'Zahlentrick', baustein: ['Situation'],
        text: 'Bjarne zeigt einen Zahlentrick: „Denk dir eine Zahl außer 0. Addiere 3. Multipliziere mit 4. Subtrahiere 12. Teile durch deine gedachte Zahl.“',
        teile: [
          { auftrag: 'Erstelle einen Term mit x für die ersten vier Schritte.', typ: 'term', loesung: '4(x + 3) − 12', mussEnthalten: 'x' },
          { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: '4x', vereinfacht: true,
            weg: ['4(x + 3) − 12', '= 4x + 12 − 12', '= 4x'] },
          { auftrag: 'Bestimme die Zahl, die am Ende immer herauskommt.', typ: 'zahl', loesung: 4 }
        ],
        tipps: ['Setze nach „Addiere 3“ eine Klammer, bevor du mit 4 multiplizierst.', 'Was ergibt `4x` geteilt durch `x`?'],
        variante: {
          text: 'Bjarne zeigt einen Zahlentrick: „Denk dir eine Zahl außer 0. Addiere 5. Multipliziere mit 3. Subtrahiere 15. Teile durch deine gedachte Zahl.“',
          teile: [
            { auftrag: 'Erstelle einen Term mit x für die ersten vier Schritte.', typ: 'term', loesung: '3(x + 5) − 15', mussEnthalten: 'x' },
            { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: '3x', vereinfacht: true,
              weg: ['3(x + 5) − 15', '= 3x + 15 − 15', '= 3x'] },
            { auftrag: 'Bestimme die Zahl, die am Ende immer herauskommt.', typ: 'zahl', loesung: 3 }
          ],
          tipps: ['Setze nach „Addiere 5“ eine Klammer, bevor du mit 3 multiplizierst.', 'Was ergibt `3x` geteilt durch `x`?'] } },

      // S3.4 (ca. 5 min)
      { titel: 'Bjarnes Fehler', baustein: ['Prüfen'],
        text: 'Bjarne vereinfacht `3(x + 2) − 2(x − 1)` so:',
        teile: [
          { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile',
            zeilen: ['3(x + 2) − 2(x − 1)', '= 3x + 6 − 2x − 2', '= x + 4'], richtig: 1 },
          { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: 'x + 8', vereinfacht: true,
            weg: ['3(x + 2) − 2(x − 1)', '= 3x + 6 − 2x + 2', '= x + 8'] },
          { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `x = 0`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'Ausgangsterm:', loesung: 8 },
            { typ: 'zahl', label: 'dein Ergebnis:', loesung: 8 }
          ] }
        ],
        tipps: ['Was ergibt `(−2) · (−1)`?'],
        variante: {
          text: 'Bjarne vereinfacht `5(a − 1) − 3(a − 2)` so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile',
              zeilen: ['5(a − 1) − 3(a − 2)', '= 5a − 5 − 3a − 6', '= 2a − 11'], richtig: 1 },
            { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: '2a + 1', vereinfacht: true,
              weg: ['5(a − 1) − 3(a − 2)', '= 5a − 5 − 3a + 6', '= 2a + 1'] },
            { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `a = 0`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'Ausgangsterm:', loesung: 1 },
              { typ: 'zahl', label: 'dein Ergebnis:', loesung: 1 }
            ] }
          ],
          tipps: ['Was ergibt `(−3) · (−2)`?'] } }
    ]
  },

  // Laut inhalte/M2.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Ein Rechteck ist 3 cm breit und `(x + 4)` cm lang.',
    aufgaben: [
      'Skizziere das Rechteck. Teile es in zwei Teilrechtecke und beschrifte alle Seiten und beide Teilflächen. (ca. 6 min)',
      'Erläutere mithilfe deiner Skizze, warum `3 · (x + 4) = 3x + 12` gilt. Verwende die Fachbegriffe Produkt, Summe und ausmultiplizieren. (ca. 8 min)',
      'Erkläre mithilfe deiner Skizze, wie man von `3x + 12` wieder zu `3 · (x + 4)` kommt, und gib an, wie dieser Vorgang heißt. (ca. 5 min)',
      'Bjarne rechnet `3 · (x + 4) = 3x + 4`. Erkläre ihm mithilfe deiner Skizze seinen Fehler. (ca. 6 min)'
    ],
    loesungen: ['3.: Ausklammern'],
    satzbausteine: [
      '„Die Fläche des ganzen Rechtecks ist das Produkt aus … und …“',
      '„Die beiden Teilflächen sind … und …, zusammen also die Summe …“',
      '„Beim Ausmultiplizieren wird jeder Summand in der Klammer mit … multipliziert.“',
      '„In deiner Rechnung fehlt die Teilfläche …“'
    ],
    checkliste: ['Skizze mit beschrifteten Seiten und Teilflächen', 'Erläuterung mit Produkt, Summe und ausmultiplizieren',
      'Ausklammern erklärt und benannt', 'Bjarnes Fehler an der Skizze erklärt', 'ganze Sätze']
  }
});
