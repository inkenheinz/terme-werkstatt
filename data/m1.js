/* M1 – Zusammenfassen, Klammern bei + und −. Aufgaben aus inhalte/M1.md (freigegebene Fassung, Stand 12.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.

   Aufbau wie data/m0.js. Neu in M1:
     baustein 'Umformen' (statt „Einsetzen“)
     richtigFalsch (richtig, korrektur) · zeile (Notations-Detektiv: zeilen, richtig = Index ab 0)
     term: markieren (Farbmarkierung der Glieder, nicht bewertet), weg (Musterlösung Zeile für Zeile),
           fehler (gezielte Rückmeldung: { gleich: [Terme], text } oder { exponent: n, text }; text ohne Backticks)
     tabelle: variable, zusaetze · bild auch je Teilaufgabe (rechteck, dreieck, zahlenmauer)
   XP: Stufe 1 = 14 Teilaufgaben = 70 XP, Stufe 2 = 17 = 85 XP, Stufe 3 = 10 = 100 XP.
   Zeitansatz (inhalte/M1.md): Einstiegs-Check ≈ 3 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 35 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min.
   Ergänzt (nicht wörtlich in M1.md): Optionen der Varianten „entsprechend“, Optionen Alva/Bjarne in S2.4 b,
   Rückmeldungen in den Varianten S2.2 c und S2.3 a, Tipps der Varianten S3.1/S3.3/S3.4, Lösungswege (weg). */
TW.modules.push({
  id: 'M1',
  titel: 'Zusammenfassen, Klammern bei + und −',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'Viele Terme kann man kürzer schreiben. So ist `3x + 5x` dasselbe wie `8x`. Drei x und fünf x sind zusammen acht x. Das kannst du durch Einsetzen prüfen: Für `x = 2` ergibt `3 · 2 + 5 · 2 = 16` und `8 · 2 = 16`.',
      'Mit Variablen kann man also rechnen, ohne die Zahl zu kennen. Zusammenfassen darfst du aber nur **gleichartige Glieder**, also Glieder mit gleicher Variable und gleichem Exponenten. `3x + 2y` bleibt so stehen, denn x und y können für verschiedene Zahlen stehen. Bei `x² + x²` haben wir zweimal den Term `x²`. Das Ergebnis ist also `2x²`.',
      'Steht vor einer Klammer ein Minus, drehen sich beim Auflösen alle Vorzeichen in der Klammer um: `10 − (4 − 1) = 10 − 4 + 1`.',
      'In diesem Modul lernst du, Terme zusammenzufassen, Klammern bei + und − aufzulösen und deine Umformungen sauber zu notieren.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['gleichartige Glieder', 'gleiche Variable mit gleichem Exponenten', '`3x` und `−5x`; `x²` und `4x²`'],
        ['Koeffizient', 'die Zahl vor der Variablen', '`x` bedeutet `1x`; in `7y` ist 7 der Koeffizient'],
        ['zusammenfassen', 'Koeffizienten gleichartiger Glieder addieren oder subtrahieren, die Variable bleibt', '`3x + 5x = 8x`'],
        ['Plusklammer', 'Klammer mit + davor: fällt einfach weg', '`+(a − b) = a − b`'],
        ['Minusklammer', 'Klammer mit − davor: alle Vorzeichen in der Klammer drehen sich um', '`−(a − b) = −a + b`']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', nummeriert: true, punkte: [
        'Gleichartige Glieder markieren. Es gehört immer das Rechenzeichen vor dem Glied dazu.',
        'Ordnen: `4x + 3y + 2x = 4x + 2x + 3y`',
        'Zusammenfassen: `= 6x + 3y`'
      ] }
    ] },
    { titel: 'Schreibregeln (Terme)', bloecke: [
      { typ: 'liste', punkte: [
        'Jede Umformung in einer neuen Zeile, „=“ untereinander.',
        '„=“ steht nur zwischen gleichwertigen Termen; keine Rechenketten.'
      ] },
      { typ: 'rechnung', titel: 'Beispiel', zeilen: ['7x − (3x − 4) + 2', '= 7x − 3x + 4 + 2', '= 4x + 6'] }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { falsch: '`x + x = x²`', richtig: '`x + x = 2x`', text: 'zweimal `x`' },
        { falsch: '`x² + x² = x⁴`', richtig: '`x² + x² = 2x²`', text: 'zweimal `x²`, der Exponent bleibt' },
        { falsch: '`x² + x = x³`', richtig: '`x² + x` bleibt so.', text: 'nicht gleichartig' },
        { falsch: '`3x + 2y = 5xy` und `2x + 3 = 5x`', richtig: '`3x + 2y` und `2x + 3` bleiben so.', text: 'nicht gleichartig' },
        { falsch: '`5x − x = 5`', richtig: '`5x − x = 4x`', text: '`x` ist `1x`' },
        { falsch: '`7x − (3x − 4) = 4x − 4`', richtig: '`7x − (3x − 4) = 4x + 4`', text: 'Minusklammer: auch das Vorzeichen von 4 dreht sich um' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„… und … sind gleichartig, weil …“',
        '„… und … sind nicht gleichartig, weil …“',
        '„Ich fasse … zusammen und erhalte …“',
        '„Vor der Klammer steht ein Minus, also …“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Vereinfache `4x + 3 + 2x − 1`.', teile: [{ typ: 'term', loesung: '6x + 2', vereinfacht: true }] },
    { auftrag: 'Vereinfache `9a − (2a + 3)`.', teile: [{ typ: 'term', loesung: '7a − 3', vereinfacht: true }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Gleichartige Glieder', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Glieder zu `3x` gleichartig sind.', typ: 'auswahlN',
            optionen: ['`5x`', '`−x`', '`0,5x`', '`3y`', '`3x²`', '`3`'], richtig: [0, 1, 2] },
          { auftrag: 'Entscheide, welche Glieder zu `2x²` gleichartig sind.', typ: 'auswahlN',
            optionen: ['`x²`', '`−4x²`', '`2x`', '`x³`', '`2`'], richtig: [0, 1] },
          { auftrag: 'Gib den Koeffizienten von `7y` an.', typ: 'zahl', loesung: 7 },
          { auftrag: 'Gib den Koeffizienten von `−x` an.', typ: 'zahl', loesung: -1 }
        ],
        tipps: ['Gleichartig heißt: gleiche Variable und gleicher Exponent. Bei d): `x` bedeutet `1x`.'] },

      // S1.2 (ca. 6 min)
      { titel: 'Zusammenfassen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`7b − 4b + b`', typ: 'term', loesung: '4b', vereinfacht: true,
            weg: ['7b − 4b + b', '= 4b'] },
          { auftrag: '`2x + 5 + 3x + 1`', typ: 'term', loesung: '5x + 6', vereinfacht: true,
            weg: ['2x + 5 + 3x + 1', '= 2x + 3x + 5 + 1', '= 5x + 6'] },
          { auftrag: '`6a + 2b − 4a + b`', typ: 'term', loesung: '2a + 3b', vereinfacht: true,
            weg: ['6a + 2b − 4a + b', '= 6a − 4a + 2b + b', '= 2a + 3b'] },
          { auftrag: '`x² + 3x + 2x²`', typ: 'term', loesung: '3x² + 3x', vereinfacht: true,
            weg: ['x² + 3x + 2x²', '= x² + 2x² + 3x', '= 3x² + 3x'],
            fehler: [{ gleich: ['3x⁴', '6x³'], text: 'Beim Addieren bleibt der Exponent gleich, und x² und x sind nicht gleichartig.' }] }
        ],
        tipps: ['Fasse nur gleichartige Glieder zusammen; das Rechenzeichen gehört zum Glied dahinter.'] },

      // S1.3 (ca. 5 min)
      { titel: 'Umfang', baustein: ['Situation'],
        text: 'Ein Rechteck hat die Seitenlängen `x` und 3 (in cm).',
        bild: { typ: 'rechteck', seiten: ['x', '3'] },
        teile: [
          { auftrag: 'Erstelle einen vereinfachten Term für den Umfang des Rechtecks.', typ: 'term', loesung: '2x + 6', vereinfacht: true,
            weg: ['x + 3 + x + 3', '= 2x + 6'] },
          { auftrag: 'Berechne den Umfang für `x = 5`.', typ: 'zahl', loesung: 16, einheit: 'cm' },
          { auftrag: 'Ein Dreieck hat die Seitenlängen `x`, `x` und 4. Erstelle einen vereinfachten Term für den Umfang.', typ: 'term', loesung: '2x + 4', vereinfacht: true }
        ],
        tipps: ['Der Umfang ist die Summe aller Seiten.'] },

      // S1.4 (ca. 5 min)
      { titel: 'Richtig oder falsch', baustein: ['Prüfen'],
        auftrag: 'Entscheide, ob die Umformung richtig ist. Gib bei falschen Umformungen das richtige Ergebnis an.',
        teile: [
          { auftrag: '`x + x = x²`', typ: 'richtigFalsch', richtig: false, korrektur: '2x' },
          { auftrag: '`4y + 3y = 7y`', typ: 'richtigFalsch', richtig: true },
          { auftrag: '`5x − x = 5`', typ: 'richtigFalsch', richtig: false, korrektur: '4x' }
        ],
        tipps: ['Setze für x eine Zahl ein, z. B. `x = 3`, und vergleiche beide Seiten.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Begründen', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Begründe, warum `3x + 2y` nicht weiter vereinfacht werden kann. Entscheide, welche Begründung stimmt.', typ: 'auswahl1', optionen: [
            '„`3x` und `2y` sind nicht gleichartig, weil die Variablen verschieden sind.“',
            '„Man darf nur Zahlen ohne Variablen zusammenfassen.“',
            '„Man kann vereinfachen: `3x + 2y = 5xy`.“',
            '„3 und 2 sind verschieden.“'], richtig: [0] },
          { auftrag: 'Begründe, warum `x² + x² = 2x²` gilt. Entscheide, welche Begründung stimmt.', typ: 'auswahl1', optionen: [
            '„Es sind zwei gleichartige Glieder `x²`, zusammen also `2 · x²`.“',
            '„Die Exponenten werden addiert, also `x⁴`.“',
            '„`x² + x² = 2x⁴`, weil beides verdoppelt wird.“',
            '„`x² + x²` lässt sich nicht vereinfachen.“'], richtig: [0] }
        ],
        tipps: ['Schau im Wissensspeicher bei „gleichartige Glieder“ und „typische Fehler“.'],
        variante: {
          teile: [
            { auftrag: 'Begründe, warum `4a + 3b` nicht weiter vereinfacht werden kann. Entscheide, welche Begründung stimmt.', typ: 'auswahl1', optionen: [
              '„`4a` und `3b` sind nicht gleichartig, weil die Variablen verschieden sind.“',
              '„Man darf nur Zahlen ohne Variablen zusammenfassen.“',
              '„Man kann vereinfachen: `4a + 3b = 7ab`.“',
              '„4 und 3 sind verschieden.“'], richtig: [0] },
            { auftrag: 'Begründe, warum `y³ + y³ = 2y³` gilt. Entscheide, welche Begründung stimmt.', typ: 'auswahl1', optionen: [
              '„Es sind zwei gleichartige Glieder `y³`, zusammen also `2 · y³`.“',
              '„Die Exponenten werden addiert, also `y⁶`.“',
              '„`y³ + y³ = 2y⁶`, weil beides verdoppelt wird.“',
              '„`y³ + y³` lässt sich nicht vereinfachen.“'], richtig: [0] }
          ] } },

      // S2.2 (ca. 6 min) – Farbmarkierung wird nicht bewertet, XP nur für die Termeingabe
      { titel: 'Mehrere Variablen und Exponenten', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme. Markiere gleichartige Glieder in der gleichen Farbe.',
        teile: [
          { auftrag: '`3x − 5y + 2x + 8y − x`', typ: 'term', markieren: '3x − 5y + 2x + 8y − x', loesung: '4x + 3y', vereinfacht: true,
            weg: ['3x − 5y + 2x + 8y − x', '= 3x + 2x − x − 5y + 8y', '= 4x + 3y'] },
          { auftrag: '`2,5a − 0,5b + a − 1,5b`', typ: 'term', markieren: '2,5a − 0,5b + a − 1,5b', loesung: '3,5a − 2b', vereinfacht: true,
            weg: ['2,5a − 0,5b + a − 1,5b', '= 2,5a + a − 0,5b − 1,5b', '= 3,5a − 2b'] },
          { auftrag: '`4x² + 3x − x² + 5 − 7x`', typ: 'term', markieren: '4x² + 3x − x² + 5 − 7x', loesung: '3x² − 4x + 5', vereinfacht: true,
            weg: ['4x² + 3x − x² + 5 − 7x', '= 4x² − x² + 3x − 7x + 5', '= 3x² − 4x + 5'],
            fehler: [{ exponent: 4, text: 'Beim Addieren bleibt der Exponent gleich.' }] }
        ],
        tipps: ['Markiere gleichartige Glieder in derselben Farbe, bevor du zusammenfasst.'],
        variante: {
          auftrag: 'Vereinfache die Terme. Markiere gleichartige Glieder in der gleichen Farbe.',
          teile: [
            { auftrag: '`4a − 2b − a + 5b − 3a`', typ: 'term', markieren: '4a − 2b − a + 5b − 3a', loesung: '3b', vereinfacht: true,
              weg: ['4a − 2b − a + 5b − 3a', '= 4a − a − 3a − 2b + 5b', '= 3b'] },
            { auftrag: '`1,2x + 0,8y − 0,2x − 0,3y`', typ: 'term', markieren: '1,2x + 0,8y − 0,2x − 0,3y', loesung: 'x + 0,5y', vereinfacht: true,
              weg: ['1,2x + 0,8y − 0,2x − 0,3y', '= 1,2x − 0,2x + 0,8y − 0,3y', '= x + 0,5y'] },
            { auftrag: '`2y² − 5y + y² + 6y − 3`', typ: 'term', markieren: '2y² − 5y + y² + 6y − 3', loesung: '3y² + y − 3', vereinfacht: true,
              weg: ['2y² − 5y + y² + 6y − 3', '= 2y² + y² − 5y + 6y − 3', '= 3y² + y − 3'],
              fehler: [{ exponent: 4, text: 'Beim Addieren bleibt der Exponent gleich.' }] }
          ] } },

      // S2.3 (ca. 6 min)
      { titel: 'Klammern auflösen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`7x − (3x − 4) + 2`', typ: 'term', loesung: '4x + 6', vereinfacht: true,
            weg: ['7x − (3x − 4) + 2', '= 7x − 3x + 4 + 2', '= 4x + 6'],
            fehler: [{ gleich: ['4x − 2'], text: 'Bei der Minusklammer dreht sich auch das Vorzeichen von 4 um.' }] },
          { auftrag: '`5a + (2a − 3) − (a + 1)`', typ: 'term', loesung: '6a − 4', vereinfacht: true,
            weg: ['5a + (2a − 3) − (a + 1)', '= 5a + 2a − 3 − a − 1', '= 6a − 4'] },
          { auftrag: '`2,5a − 0,5b − (a − 1,5b)`', typ: 'term', loesung: '1,5a + b', vereinfacht: true,
            weg: ['2,5a − 0,5b − (a − 1,5b)', '= 2,5a − 0,5b − a + 1,5b', '= 1,5a + b'] }
        ],
        tipps: ['Steht vor der Klammer ein Minus, drehen sich alle Vorzeichen in der Klammer um.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`9y − (4y − 2) + 1`', typ: 'term', loesung: '5y + 3', vereinfacht: true,
              weg: ['9y − (4y − 2) + 1', '= 9y − 4y + 2 + 1', '= 5y + 3'],
              fehler: [{ gleich: ['5y − 1'], text: 'Bei der Minusklammer dreht sich auch das Vorzeichen von 2 um.' }] },
            { auftrag: '`3b + (b − 5) − (2b + 4)`', typ: 'term', loesung: '2b − 9', vereinfacht: true,
              weg: ['3b + (b − 5) − (2b + 4)', '= 3b + b − 5 − 2b − 4', '= 2b − 9'] },
            { auftrag: '`4x − (x − 2y) − 3y`', typ: 'term', loesung: '3x − y', vereinfacht: true,
              weg: ['4x − (x − 2y) − 3y', '= 4x − x + 2y − 3y', '= 3x − y'] }
          ] } },

      // S2.4 (ca. 6 min)
      { titel: 'Wer hat recht?', baustein: ['Prüfen'],
        text: 'Alva vereinfacht `6x − (2x − 3)` zu `4x + 3`. Bjarne vereinfacht denselben Term zu `4x − 3`.',
        teile: [
          { auftrag: 'Berechne die Werte der drei Terme für `x = 0` und `x = 2`.', typ: 'tabelle',
            terme: ['6x − (2x − 3)', '4x + 3', '4x − 3'], zusaetze: ['', 'Alva', 'Bjarne'], werte: [0, 2] },
          { auftrag: 'Entscheide, wer richtig vereinfacht hat.', typ: 'auswahl1', fest: true,
            optionen: ['Alva', 'Bjarne'], richtig: [0] },
          { auftrag: 'Erkläre, welchen Fehler Bjarne gemacht hat.', typ: 'auswahl1', optionen: [
            'Er hat bei der Minusklammer das Vorzeichen von 3 nicht umgedreht.',
            'Er hat `6x` und `2x` falsch zusammengefasst.',
            'Er hätte die Klammer stehen lassen müssen.'], richtig: [0] }
        ],
        tipps: ['Ein einziger abweichender Wert zeigt, dass zwei Terme nicht gleichwertig sind.'],
        variante: {
          text: 'Alva vereinfacht `5a − (a + 2)` zu `4a + 2`. Bjarne vereinfacht denselben Term zu `4a − 2`.',
          teile: [
            { auftrag: 'Berechne die Werte der drei Terme für `a = 0` und `a = 2`.', typ: 'tabelle', variable: 'a',
              terme: ['5a − (a + 2)', '4a + 2', '4a − 2'], zusaetze: ['', 'Alva', 'Bjarne'], werte: [0, 2] },
            { auftrag: 'Entscheide, wer richtig vereinfacht hat.', typ: 'auswahl1', fest: true,
              optionen: ['Alva', 'Bjarne'], richtig: [1] },
            { auftrag: 'Erkläre, welchen Fehler Alva gemacht hat.', typ: 'auswahl1', optionen: [
              'Sie hat bei der Minusklammer das Vorzeichen von 2 nicht umgedreht.',
              'Sie hat `5a` und `a` falsch zusammengefasst.',
              'Sie hätte die Klammer stehen lassen müssen.'], richtig: [0] }
          ] } },

      // S2.5 (ca. 6 min) – Bilder je Teilaufgabe
      { titel: 'Umfang von Figuren', baustein: ['Situation'],
        teile: [
          { auftrag: 'Erstelle einen vereinfachten Term für den Umfang.', typ: 'term', loesung: '4x + 2', vereinfacht: true,
            bild: { typ: 'dreieck', seiten: ['x', 'x + 3', '2x − 1'] },
            weg: ['x + x + 3 + 2x − 1', '= 4x + 2'] },
          { auftrag: 'Berechne den Umfang für `x = 4`.', typ: 'zahl', loesung: 18 },
          { auftrag: 'Erstelle einen vereinfachten Term für den Umfang.', typ: 'term', loesung: '6x − 2', vereinfacht: true,
            bild: { typ: 'rechteck', seiten: ['2x + 1', 'x − 2'] },
            weg: ['2x + 1 + x − 2 + 2x + 1 + x − 2', '= 6x − 2'] }
        ],
        tipps: ['Schreibe zuerst alle Seiten als Summe auf, dann fasse zusammen. Beim Rechteck kommt jede Seite zweimal vor.'],
        variante: {
          teile: [
            { auftrag: 'Erstelle einen vereinfachten Term für den Umfang.', typ: 'term', loesung: '6y + 3', vereinfacht: true,
              bild: { typ: 'dreieck', seiten: ['2y', 'y − 1', '3y + 4'] },
              weg: ['2y + y − 1 + 3y + 4', '= 6y + 3'] },
            { auftrag: 'Berechne den Umfang für `y = 4`.', typ: 'zahl', loesung: 27 },
            { auftrag: 'Erstelle einen vereinfachten Term für den Umfang.', typ: 'term', loesung: '8y + 2', vereinfacht: true,
              bild: { typ: 'rechteck', seiten: ['3y + 2', 'y − 1'] },
              weg: ['3y + 2 + y − 1 + 3y + 2 + y − 1', '= 8y + 2'] }
          ] } },

      // S2.6 (ca. 6 min) – Notations-Detektiv
      { titel: 'Notations-Detektiv', baustein: ['Prüfen'],
        text: 'Bjarne vereinfacht `8x − (2x + 5) − 3` so:',
        teile: [
          { auftrag: 'Entscheide, in welcher Zeile gegen eine Schreibregel verstoßen wird.', typ: 'zeile',
            zeilen: ['8x − (2x + 5) − 3', '= 8x − 2x − 5 − 3', '8x − 2x = 6x − 8'], richtig: 2 },
          { auftrag: 'Entscheide, welche Regel verletzt ist.', typ: 'auswahl1', optionen: [
            '„=“ steht nur zwischen gleichwertigen Termen, keine Rechenkette.',
            'Die Klammer muss stehen bleiben.',
            'Jede Zeile muss mit einer Zahl beginnen.'], richtig: [0] },
          { auftrag: 'Erstelle die richtige letzte Zeile.', typ: 'term', label: 'Zeile 3: =', loesung: '6x − 8', vereinfacht: true }
        ],
        tipps: ['Lies jedes „=“ einzeln: Ist der Term links davon wirklich gleich dem Term rechts davon?'],
        variante: {
          text: 'Alva vereinfacht `5a + (a − 4) − a` so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile gegen eine Schreibregel verstoßen wird.', typ: 'zeile',
              zeilen: ['5a + (a − 4) − a', '= 5a + a − 4 − a', '5a + a = 6a − a − 4 = 5a − 4'], richtig: 2 },
            { auftrag: 'Entscheide, welche Regel verletzt ist.', typ: 'auswahl1', optionen: [
              '„=“ steht nur zwischen gleichwertigen Termen, keine Rechenkette.',
              'Die Klammer muss stehen bleiben.',
              'Jede Zeile muss mit einer Zahl beginnen.'], richtig: [0] },
            { auftrag: 'Erstelle die richtige letzte Zeile.', typ: 'term', label: 'Zeile 3: =', loesung: '5a − 4', vereinfacht: true }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 5 min)
      { titel: 'Verschachtelte Klammern', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`4x − (2x − (3 − x))`', typ: 'term', loesung: 'x + 3', vereinfacht: true,
            weg: ['4x − (2x − (3 − x))', '= 4x − (2x − 3 + x)', '= 4x − (3x − 3)', '= 4x − 3x + 3', '= x + 3'] },
          { auftrag: '`6a − (a − (2a − 5))`', typ: 'term', loesung: '7a − 5', vereinfacht: true,
            weg: ['6a − (a − (2a − 5))', '= 6a − (a − 2a + 5)', '= 6a − (−a + 5)', '= 6a + a − 5', '= 7a − 5'] }
        ],
        tipps: ['Beginne mit der inneren Klammer.', 'Bei a) ergibt die innere Rechnung `2x − (3 − x) = 3x − 3`.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`5y − (3y − (2 − y))`', typ: 'term', loesung: 'y + 2', vereinfacht: true,
              weg: ['5y − (3y − (2 − y))', '= 5y − (3y − 2 + y)', '= 5y − (4y − 2)', '= 5y − 4y + 2', '= y + 2'] },
            { auftrag: '`8b − (2b − (b + 4))`', typ: 'term', loesung: '7b + 4', vereinfacht: true,
              weg: ['8b − (2b − (b + 4))', '= 8b − (2b − b − 4)', '= 8b − (b − 4)', '= 8b − b + 4', '= 7b + 4'] }
          ],
          tipps: ['Beginne mit der inneren Klammer.', 'Bei a) ergibt die innere Rechnung `3y − (2 − y) = 4y − 2`.'] } },

      // S3.2 (ca. 5 min)
      { titel: 'Fehlender Term', baustein: ['Umformen'],
        auftrag: 'Bestimme den Term, der in die Lücke gehört.',
        teile: [
          { auftrag: '`5a − 2b − ( … ) = 2a + b`', typ: 'term', loesung: '3a − 3b', vereinfacht: true },
          { auftrag: '`( … ) − (x² − 2x) = 3x² + x`', typ: 'term', loesung: '4x² − x', vereinfacht: true }
        ],
        tipps: ['Überlege, was abgezogen bzw. was am Anfang stehen muss, damit das Ergebnis herauskommt.',
          'Prüfe dein Ergebnis, indem du es einsetzt und vereinfachst.'],
        variante: {
          auftrag: 'Bestimme den Term, der in die Lücke gehört.',
          teile: [
            { auftrag: '`6x + y − ( … ) = 2x − 3y`', typ: 'term', loesung: '4x + 4y', vereinfacht: true },
            { auftrag: '`( … ) − (2a² + a) = a² − 3a`', typ: 'term', loesung: '3a² − 2a', vereinfacht: true }
          ] } },

      // S3.3 (ca. 5 min)
      { titel: 'Zahlenmauer', baustein: ['Situation'],
        text: 'Jeder Stein ist die Summe der beiden Steine darunter.',
        bild: { typ: 'zahlenmauer', unten: ['x', '2x + 1', 'x − 3'] },
        teile: [
          { auftrag: 'Bestimme die Terme der mittleren Reihe.', typ: 'mehrere', felder: [
            { typ: 'term', label: 'linker Stein:', loesung: '3x + 1', vereinfacht: true },
            { typ: 'term', label: 'rechter Stein:', loesung: '3x − 2', vereinfacht: true }
          ] },
          { auftrag: 'Bestimme den Term im obersten Stein.', typ: 'term', loesung: '6x − 1', vereinfacht: true },
          { auftrag: 'Bestimme `x` so, dass im obersten Stein 29 steht.', typ: 'zahl', loesung: 5 }
        ],
        tipps: ['Addiere jeweils zwei benachbarte Steine und fasse zusammen.', 'Bei c): Probiere Zahlen für x aus.'],
        variante: {
          text: 'Jeder Stein ist die Summe der beiden Steine darunter.',
          bild: { typ: 'zahlenmauer', unten: ['2a', 'a + 4', '3a − 1'] },
          teile: [
            { auftrag: 'Bestimme die Terme der mittleren Reihe.', typ: 'mehrere', felder: [
              { typ: 'term', label: 'linker Stein:', loesung: '3a + 4', vereinfacht: true },
              { typ: 'term', label: 'rechter Stein:', loesung: '4a + 3', vereinfacht: true }
            ] },
            { auftrag: 'Bestimme den Term im obersten Stein.', typ: 'term', loesung: '7a + 7', vereinfacht: true },
            { auftrag: 'Bestimme `a` so, dass im obersten Stein 35 steht.', typ: 'zahl', loesung: 4 }
          ],
          tipps: ['Addiere jeweils zwei benachbarte Steine und fasse zusammen.', 'Bei c): Probiere Zahlen für a aus.'] } },

      // S3.4 (ca. 5 min)
      { titel: 'Alvas Fehler', baustein: ['Prüfen'],
        text: 'Alva vereinfacht `3x² + 2x − (x² − x)` so:',
        teile: [
          { auftrag: 'Entscheide, in welcher Zeile Alvas erster Fehler steht.', typ: 'zeile',
            zeilen: ['3x² + 2x − (x² − x)', '= 3x² + 2x − x² − x', '= 2x² + x'], richtig: 1 },
          { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: '2x² + 3x', vereinfacht: true },
          { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `x = 1`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'Ausgangsterm:', loesung: 5 },
            { typ: 'zahl', label: 'dein Ergebnis:', loesung: 5 }
          ] }
        ],
        tipps: ['Was wird aus `−(−x)`?'],
        variante: {
          text: 'Alva vereinfacht `4a² − a − (2a² + 3a)` so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Alvas erster Fehler steht.', typ: 'zeile',
              zeilen: ['4a² − a − (2a² + 3a)', '= 4a² − a − 2a² + 3a', '= 2a² + 2a'], richtig: 1 },
            { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: '2a² − 4a', vereinfacht: true },
            { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `a = 1`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'Ausgangsterm:', loesung: -2 },
              { typ: 'zahl', label: 'dein Ergebnis:', loesung: -2 }
            ] }
          ],
          tipps: ['Was wird aus `−(2a² + 3a)`?'] } }
    ]
  },

  // Laut inhalte/M1.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Gegeben ist der Term `5x + 3 − (2x − 4) + x² + x²`.',
    aufgaben: [
      'Vereinfache den Term. Stelle dabei jeden Schritt in einer neuen Zeile dar und halte die Schreibregeln ein. (ca. 6 min)',
      'Erkläre einer Mitschülerin, die gefehlt hat, in ganzen Sätzen, wie du vorgegangen bist. Verwende die Fachbegriffe gleichartige Glieder, Koeffizient und Minusklammer. (ca. 10 min)',
      'Bjarne behauptet: „`x² + x² = x⁴` und `3x + 2 = 5x`.“ Widerlege beide Aussagen mit je einem Zahlenbeispiel und erkläre, was Bjarne falsch denkt. (ca. 9 min)'
    ],
    loesungen: ['`2x² + 3x + 7`', 'z. B. `x = 2`: `4 + 4 = 8`, aber `2⁴ = 16`; `3 · 2 + 2 = 8`, aber `5 · 2 = 10`'],
    satzbausteine: [
      '„Zuerst löse ich die Klammer auf. Weil vor der Klammer ein Minus steht, …“',
      '„… und … sind gleichartige Glieder, weil …“',
      '„Ich fasse … zusammen und erhalte …“',
      '„Für x = … ergibt die linke Seite …, die rechte Seite aber … Also …“'
    ],
    checkliste: ['jeder Schritt in einer neuen Zeile', '„=“ untereinander', 'keine Rechenkette',
      'Erklärung mit den drei Fachbegriffen', 'beide Aussagen mit Zahlenbeispiel widerlegt', 'Fehler von Bjarne erklärt', 'ganze Sätze']
  }
});
