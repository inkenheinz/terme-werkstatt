/* M3 – Multiplizieren von Summen. Aufgaben aus inhalte/M3.md (freigegebene Fassung, Stand 13.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.

   Aufbau wie data/m2.js. Neu in M3:
     bild: flaeche4 (Rechteck mit vier Teilflächen), boegen4 (Einführung: vier Bögen) · Einführung: Absatz { zeilen: [...] }
     (jede Zeile eine eigene Zeile) · teil.okMeldung: Zusatz-Rückmeldung, wenn die Teilaufgabe richtig ist (S2.4 c).
   XP: Stufe 1 = 12 Teilaufgaben = 60 XP, Stufe 2 = 20 = 100 XP, Stufe 3 = 10 = 100 XP.
   Zeitansatz (inhalte/M3.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 35 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min.
   Ergänzt (nicht wörtlich in M3.md): Kurztitel der Aufgaben, Feldbeschriftungen in S1.2 a, Optionen der Varianten
   „entsprechend“, gezielte Rückmeldungen in den Varianten S2.2 a/b, S2.6 b, S3.1 a (analog zum Original),
   Texte/Tipps der Varianten S2.4, S3.3, S3.4, Lösungswege (weg). */
TW.modules.push({
  id: 'M3',
  titel: 'Multiplizieren von Summen',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'Ein Rechteck ist `(x + 3)` cm lang und `(x + 2)` cm breit.',
      { bild: { typ: 'flaeche4', spalten: ['x', '3'], zeilen: ['x', '2'],
        flaechen: ['x · x = x²', 'x · 3 = 3x', '2 · x = 2x', '2 · 3 = 6'], gesamt: ['x + 3', 'x + 2'],
        alt: 'Rechteck, nicht maßstäblich, Länge x + 3, Breite x + 2, geteilt in vier Teilflächen: x · x = x², x · 3 = 3x, 2 · x = 2x, 2 · 3 = 6' } },
      'Teilst du das Rechteck auf, entstehen vier Teilrechtecke mit den Flächen',
      { zeilen: ['`x · x = x²`', '`x · 3 = 3x`', '`2 · x = 2x`', '`2 · 3 = 6`.'] },
      'Zusammen ergibt das `(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6`.',
      'Wenn du zwei Summen multiplizierst, multiplizierst du **jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer**. Die Ergebnisse heißen **Teilprodukte**. Bei zwei Gliedern in jeder Klammer sind es vier Teilprodukte. Danach fasst du gleichartige Glieder zusammen.',
      'Die Bögen aus M2 helfen dir auch hier: Von jedem Glied der ersten Klammer zeichnest du einen Bogen zu jedem Glied der zweiten Klammer. Vier Bögen bedeuten vier Teilprodukte.',
      { bild: { typ: 'boegen4' } },
      'Ob dein Ergebnis stimmt, prüfst du durch Einsetzen: Für `x = 1` ergibt `(1 + 2)(1 + 3) = 12` und `1 + 5 + 6 = 12`.',
      'In diesem Modul lernst du, Summen zu multiplizieren, das Ergebnis zusammenzufassen und durch Einsetzen zu prüfen.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Glied', 'ein Summand mit seinem Vorzeichen', 'in `(x − 4)` sind `x` und `−4` die Glieder'],
        ['Teilprodukt', 'Produkt aus einem Glied der ersten und einem Glied der zweiten Klammer', 'bei `(x + 2)(x + 3)` ist `2 · x = 2x` ein Teilprodukt'],
        ['jedes Glied mit jedem', 'jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer multipliziert', '`(a + b)(c + d) = ac + ad + bc + bd`'],
        ['Probe durch Einsetzen', 'dieselbe Zahl in den Ausgangsterm und in das Ergebnis einsetzen, gleiche Werte sprechen für ein richtiges Ergebnis', '`x = 1`: `(1 + 2)(1 + 3) = 12`; `1 + 5 + 6 = 12`']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', punkte: [
        'Bögen zeichnen: von jedem Glied der ersten Klammer zu jedem Glied der zweiten.',
        'Alle Teilprodukte aufschreiben, das Vorzeichen gehört zum Glied: Plus mal Minus ergibt Minus; Minus mal Minus ergibt Plus.',
        'Gleichartige Glieder zusammenfassen.',
        'Probe: eine Zahl in Ausgangsterm und Ergebnis einsetzen.'
      ] }
    ] },
    { titel: 'Schreibregeln (Terme)', bloecke: [
      { typ: 'liste', punkte: [
        'Jede Umformung in einer neuen Zeile, „=“ untereinander.',
        '„=“ steht nur zwischen gleichwertigen Termen; keine Rechenketten.'
      ] },
      { typ: 'rechnung', titel: 'Beispiel', zeilen: ['(x − 4)(x + 5)', '= x² + 5x − 4x − 20', '= x² + x − 20'] }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { falsch: '`(x + 2)(x + 3) = x² + 6`', richtig: '`(x + 2)(x + 3) = x² + 5x + 6`', text: 'zwei Teilprodukte fehlen: `x · 3` und `2 · x`' },
        { falsch: '`(x + 2)(x + 3) = x² + 3x + 6`', richtig: '`(x + 2)(x + 3) = x² + 5x + 6`', text: 'ein Teilprodukt fehlt: `2 · x`' },
        { falsch: '`(x + 1)(x + 4) = x² + 5x + 5`', richtig: '`(x + 1)(x + 4) = x² + 5x + 4`', text: '`1 · 4 = 4`, nicht `1 + 4`' },
        { falsch: '`(x − 2)(x + 5) = x² + 3x + 10`', richtig: '`(x − 2)(x + 5) = x² + 3x − 10`', text: '`(−2) · 5` ergibt `−10`' },
        { falsch: '`(x − 3)(x − 4) = x² − 7x − 12`', richtig: '`(x − 3)(x − 4) = x² − 7x + 12`', text: 'Minus mal Minus ergibt Plus' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Ich multipliziere jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer.“',
        '„Es entstehen … Teilprodukte, nämlich …“',
        '„Für x = … ergibt der Ausgangsterm … und mein Ergebnis … Also …“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Vereinfache `(x + 4)(x + 2)`, indem du ausmultiplizierst.', teile: [{ typ: 'term', loesung: 'x² + 6x + 8', vereinfacht: true }] },
    { auftrag: 'Vereinfache `(a − 3)(a + 5)`, indem du ausmultiplizierst.', teile: [{ typ: 'term', loesung: 'a² + 2a − 15', vereinfacht: true }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Teilprodukte erkennen', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, wie viele Teilprodukte beim Ausmultiplizieren von `(x + 2)(x + 3)` entstehen.', typ: 'auswahl1', fest: true,
            optionen: ['2', '3', '4', '6'], richtig: [2] },
          { auftrag: 'Entscheide, welche Teilprodukte zu `(a + 5)(b + 2)` gehören.', typ: 'auswahlN',
            optionen: ['`a · b`', '`a · 2`', '`5 · b`', '`5 · 2`', '`a · 5`', '`b · 2`'], richtig: [0, 1, 2, 3] }
        ],
        tipps: ['Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer multipliziert. Zeichne die Bögen.'] },

      // S1.2 (ca. 5 min)
      { titel: 'Flächenmodell', baustein: ['Situation'],
        bild: { typ: 'flaeche4', spalten: ['x', '4'], zeilen: ['x', '2'], gesamt: ['x + 4', 'x + 2'],
          alt: 'Rechteck, nicht maßstäblich, Länge x + 4 (geteilt in x und 4), Breite x + 2 (geteilt in x und 2), vier Teilrechtecke' },
        teile: [
          { auftrag: 'Bestimme die Flächeninhalte der vier Teilrechtecke.', typ: 'mehrere', felder: [
            { typ: 'term', label: 'oben links:', loesung: 'x²', vereinfacht: true,
              fehler: [{ gleich: ['2x'], text: 'x · x = x².' }] },
            { typ: 'term', label: 'oben rechts:', loesung: '4x', vereinfacht: true },
            { typ: 'term', label: 'unten links:', loesung: '2x', vereinfacht: true },
            { typ: 'term', label: 'unten rechts:', loesung: '8', vereinfacht: true }
          ] },
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des ganzen Rechtecks als Summe der Teilflächen.', typ: 'term', loesung: 'x² + 4x + 2x + 8',
            summanden: 4, summandenText: 'Noch nicht ganz richtig. Schreibe den Term erst als Summe aller Teilrechtecke auf.' },
          { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² + 6x + 8', vereinfacht: true,
            weg: ['x² + 4x + 2x + 8', '= x² + 6x + 8'] }
        ],
        tipps: ['Flächeninhalt eines Rechtecks = Länge · Breite.'] },

      // S1.3 (ca. 6 min)
      { titel: 'Ausmultiplizieren mit Bögen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
        teile: [
          { auftrag: '`(x + 1)(x + 4)`', typ: 'term', loesung: 'x² + 5x + 4', vereinfacht: true,
            weg: ['(x + 1)(x + 4)', '= x² + 4x + x + 4', '= x² + 5x + 4'],
            fehler: [{ gleich: ['x² + 4'], text: 'Es fehlen zwei Teilprodukte: x · 4 und 1 · x.' },
              { gleich: ['x² + 5x + 5'], text: '1 · 4 = 4, nicht 1 + 4.' }] },
          { auftrag: '`(a + 2)(b + 5)`', typ: 'term', loesung: 'ab + 5a + 2b + 10', vereinfacht: true,
            weg: ['(a + 2)(b + 5)', '= ab + 5a + 2b + 10'] },
          { auftrag: '`(y + 6)(y + 1)`', typ: 'term', loesung: 'y² + 7y + 6', vereinfacht: true,
            weg: ['(y + 6)(y + 1)', '= y² + y + 6y + 6', '= y² + 7y + 6'] },
          { auftrag: '`(2x + 1)(x + 3)`', typ: 'term', loesung: '2x² + 7x + 3', vereinfacht: true,
            weg: ['(2x + 1)(x + 3)', '= 2x² + 6x + x + 3', '= 2x² + 7x + 3'] }
        ],
        tipps: ['Zeichne vier Bögen. Schreibe erst alle vier Teilprodukte auf, dann fasse zusammen.'] },

      // S1.4 (ca. 5 min)
      { titel: 'Richtig oder falsch', baustein: ['Prüfen'],
        auftrag: 'Entscheide, ob die Umformung richtig ist. Gib bei falschen Umformungen das richtige Ergebnis an.',
        teile: [
          { auftrag: '`(x + 2)(x + 3) = x² + 6`', typ: 'richtigFalsch', richtig: false, korrektur: 'x² + 5x + 6' },
          { auftrag: '`(a + 1)(b + 2) = ab + 2a + b + 2`', typ: 'richtigFalsch', richtig: true },
          { auftrag: '`(x + 4)(x + 1) = x² + 5x + 5`', typ: 'richtigFalsch', richtig: false, korrektur: 'x² + 5x + 4' }
        ],
        tipps: ['Setze für x eine Zahl ein, z. B. `x = 1`, und vergleiche beide Seiten.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Teilprodukte beschreiben', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Beschreibung zu `(x + 2)(x + 3)` passt.', typ: 'auswahl1', optionen: [
            '„Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer multipliziert.“',
            '„Die ersten Glieder und die zweiten Glieder werden multipliziert.“',
            '„Die beiden Klammern werden addiert.“'], richtig: [0] },
          { auftrag: 'Alva rechnet `(x + 5)(x − 2) = x² − 2x − 10`. Entscheide, welches Teilprodukt fehlt.', typ: 'auswahl1',
            optionen: ['`5 · x`', '`x · x`', '`x · (−2)`', '`5 · (−2)`'], richtig: [0] },
          { auftrag: 'Entscheide, welcher Satz das Wort „Teilprodukt“ richtig verwendet.', typ: 'auswahl1', optionen: [
            '„Bei `(x + 1)(x + 2)` ist `2x` ein Teilprodukt.“',
            '„Bei `(x + 1)(x + 2)` ist `x + 1` ein Teilprodukt.“',
            '„Ein Teilprodukt ist das Ergebnis am Ende.“'], richtig: [0] }
        ],
        tipps: ['Zeichne die Bögen und schreibe zu jedem Bogen sein Teilprodukt auf.'],
        variante: {
          teile: [
            { auftrag: 'Entscheide, welche Beschreibung zu `(a + 4)(a + 1)` passt.', typ: 'auswahl1', optionen: [
              '„Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten Klammer multipliziert.“',
              '„Die ersten Glieder und die zweiten Glieder werden multipliziert.“',
              '„Die beiden Klammern werden addiert.“'], richtig: [0] },
            { auftrag: 'Alva rechnet `(y − 3)(y + 6) = y² + 6y − 18`. Entscheide, welches Teilprodukt fehlt.', typ: 'auswahl1',
              optionen: ['`(−3) · y`', '`y · y`', '`y · 6`', '`(−3) · 6`'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Satz das Wort „Teilprodukt“ richtig verwendet.', typ: 'auswahl1', optionen: [
              '„Bei `(y + 3)(y + 2)` ist `3y` ein Teilprodukt.“',
              '„Bei `(y + 3)(y + 2)` ist `y + 3` ein Teilprodukt.“',
              '„Ein Teilprodukt ist das Ergebnis am Ende.“'], richtig: [0] }
          ] } },

      // S2.2 (ca. 7 min)
      { titel: 'Ausmultiplizieren mit Vorzeichen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
        teile: [
          { auftrag: '`(x − 4)(x + 6)`', typ: 'term', loesung: 'x² + 2x − 24', vereinfacht: true,
            weg: ['(x − 4)(x + 6)', '= x² + 6x − 4x − 24', '= x² + 2x − 24'],
            fehler: [{ gleich: ['x² + 2x + 24'], text: '(−4) · 6 ergibt −24.' }] },
          { auftrag: '`(a − 3)(a − 5)`', typ: 'term', loesung: 'a² − 8a + 15', vereinfacht: true,
            weg: ['(a − 3)(a − 5)', '= a² − 5a − 3a + 15', '= a² − 8a + 15'],
            fehler: [{ gleich: ['a² − 8a − 15'], text: '(−3) · (−5) ergibt +15.' }] },
          { auftrag: '`(2b − 1)(b + 3)`', typ: 'term', loesung: '2b² + 5b − 3', vereinfacht: true,
            weg: ['(2b − 1)(b + 3)', '= 2b² + 6b − b − 3', '= 2b² + 5b − 3'] },
          { auftrag: '`(3y + 2)(2y − 1)`', typ: 'term', loesung: '6y² + y − 2', vereinfacht: true,
            weg: ['(3y + 2)(2y − 1)', '= 6y² − 3y + 4y − 2', '= 6y² + y − 2'] }
        ],
        tipps: ['Zeichne zuerst die Bögen. Achte dann auf die Vorzeichen.'],
        variante: {
          auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
          teile: [
            { auftrag: '`(y − 2)(y + 7)`', typ: 'term', loesung: 'y² + 5y − 14', vereinfacht: true,
              weg: ['(y − 2)(y + 7)', '= y² + 7y − 2y − 14', '= y² + 5y − 14'],
              fehler: [{ gleich: ['y² + 5y + 14'], text: '(−2) · 7 ergibt −14.' }] },
            { auftrag: '`(x − 6)(x − 1)`', typ: 'term', loesung: 'x² − 7x + 6', vereinfacht: true,
              weg: ['(x − 6)(x − 1)', '= x² − x − 6x + 6', '= x² − 7x + 6'],
              fehler: [{ gleich: ['x² − 7x − 6'], text: '(−6) · (−1) ergibt +6.' }] },
            { auftrag: '`(3b − 2)(b + 5)`', typ: 'term', loesung: '3b² + 13b − 10', vereinfacht: true,
              weg: ['(3b − 2)(b + 5)', '= 3b² + 15b − 2b − 10', '= 3b² + 13b − 10'] },
            { auftrag: '`(2x + 5)(3x − 2)`', typ: 'term', loesung: '6x² + 11x − 10', vereinfacht: true,
              weg: ['(2x + 5)(3x − 2)', '= 6x² − 4x + 15x − 10', '= 6x² + 11x − 10'] }
          ] } },

      // S2.3 (ca. 5 min) – a) geprüft: gleichwertig und als Produkt geschrieben
      { titel: 'Fläche mit vier Teilen', baustein: ['Situation'],
        bild: { typ: 'flaeche4', spalten: ['2x', '1'], zeilen: ['x', '4'], gesamt: ['2x + 1', 'x + 4'],
          alt: 'Rechteck, nicht maßstäblich, Länge 2x + 1 (geteilt in 2x und 1), Breite x + 4 (geteilt in x und 4), vier Teilrechtecke' },
        teile: [
          { auftrag: 'Erstelle einen Term für den Flächeninhalt als Produkt.', typ: 'term', loesung: '(2x + 1)(x + 4)', produkt: true },
          { auftrag: 'Erstelle einen vereinfachten Term für den Flächeninhalt als Summe.', typ: 'term', loesung: '2x² + 9x + 4', vereinfacht: true,
            vereinfachtText: 'Dein Term stimmt. Fasse die vier Teilflächen noch zu einer vereinfachten Summe zusammen.',
            weg: ['(2x + 1)(x + 4)', '= 2x² + 8x + x + 4', '= 2x² + 9x + 4'] },
          { auftrag: 'Berechne den Flächeninhalt für `x = 3`.', typ: 'zahl', loesung: 49 }
        ],
        tipps: ['Länge mal Breite ergibt das Produkt; die vier Teilflächen zusammen ergeben die Summe.'],
        variante: {
          bild: { typ: 'flaeche4', spalten: ['x', '5'], zeilen: ['3x', '2'], gesamt: ['x + 5', '3x + 2'],
            alt: 'Rechteck, nicht maßstäblich, Länge x + 5 (geteilt in x und 5), Breite 3x + 2 (geteilt in 3x und 2), vier Teilrechtecke' },
          teile: [
            { auftrag: 'Erstelle einen Term für den Flächeninhalt als Produkt.', typ: 'term', loesung: '(x + 5)(3x + 2)', produkt: true },
            { auftrag: 'Erstelle einen vereinfachten Term für den Flächeninhalt als Summe.', typ: 'term', loesung: '3x² + 17x + 10', vereinfacht: true,
              vereinfachtText: 'Dein Term stimmt. Fasse die vier Teilflächen noch zu einer vereinfachten Summe zusammen.',
              weg: ['(x + 5)(3x + 2)', '= 3x² + 2x + 15x + 10', '= 3x² + 17x + 10'] },
            { auftrag: 'Berechne den Flächeninhalt für `x = 2`.', typ: 'zahl', loesung: 56 }
          ] } },

      // S2.4 (ca. 6 min)
      { titel: 'Probe durch Einsetzen', baustein: ['Prüfen'],
        teile: [
          { auftrag: 'Vereinfache `(2a − 3)(a + 4)`, indem du ausmultiplizierst.', typ: 'term', loesung: '2a² + 5a − 12', vereinfacht: true,
            tipps: ['Zeichne zuerst die Bögen. Achte dann auf die Vorzeichen.'],
            weg: ['(2a − 3)(a + 4)', '= 2a² + 8a − 3a − 12', '= 2a² + 5a − 12'] },
          { auftrag: 'Berechne den Wert von `(2a − 3)(a + 4)` für `a = 2`.', typ: 'zahl', loesung: 6 },
          { auftrag: 'Berechne den Wert deines Ergebnisses aus a) für `a = 2`.', typ: 'zahl', loesung: 6,
            okMeldung: 'Gleiche Werte: Dein Ergebnis besteht die Probe.' }
        ],
        tipps: ['Setze dieselbe Zahl in beide Terme ein.'],
        variante: {
          teile: [
            { auftrag: 'Vereinfache `(3x − 1)(x + 2)`, indem du ausmultiplizierst.', typ: 'term', loesung: '3x² + 5x − 2', vereinfacht: true,
              tipps: ['Zeichne zuerst die Bögen. Achte dann auf die Vorzeichen.'],
              weg: ['(3x − 1)(x + 2)', '= 3x² + 6x − x − 2', '= 3x² + 5x − 2'] },
            { auftrag: 'Berechne den Wert von `(3x − 1)(x + 2)` für `x = 2`.', typ: 'zahl', loesung: 20 },
            { auftrag: 'Berechne den Wert deines Ergebnisses aus a) für `x = 2`.', typ: 'zahl', loesung: 20,
              okMeldung: 'Gleiche Werte: Dein Ergebnis besteht die Probe.' }
          ] } },

      // S2.5 (ca. 5 min)
      { titel: 'Wer hat recht?', baustein: ['Prüfen'],
        text: 'Bjarne rechnet `(x + 3)(x − 5) = x² − 15`. Alva rechnet `(x + 3)(x − 5) = x² − 2x − 15`.',
        teile: [
          { auftrag: 'Berechne für `x = 1` die Werte von `(x + 3)(x − 5)`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle',
            terme: ['(x + 3)(x − 5)', 'x² − 15', 'x² − 2x − 15'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [1] },
          { auftrag: 'Entscheide, wer richtig ausmultipliziert hat.', typ: 'auswahl1', fest: true,
            optionen: ['Alva', 'Bjarne'], richtig: [0] },
          { auftrag: 'Erkläre, welchen Fehler Bjarne gemacht hat.', typ: 'auswahl1', optionen: [
            'Er hat nur die ersten und die letzten Glieder multipliziert, zwei Teilprodukte fehlen.',
            'Er hat das Vorzeichen falsch gesetzt.',
            'Er hat 3 und 5 addiert.'], richtig: [0] }
        ],
        tipps: ['Ein einziger abweichender Wert zeigt, dass zwei Terme nicht gleichwertig sind.'],
        variante: {
          text: 'Bjarne rechnet `(a − 2)(a + 6) = a² − 12`. Alva rechnet `(a − 2)(a + 6) = a² + 4a − 12`.',
          teile: [
            { auftrag: 'Berechne für `a = 1` die Werte von `(a − 2)(a + 6)`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle', variable: 'a',
              terme: ['(a − 2)(a + 6)', 'a² − 12', 'a² + 4a − 12'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [1] },
            { auftrag: 'Entscheide, wer richtig ausmultipliziert hat.', typ: 'auswahl1', fest: true,
              optionen: ['Alva', 'Bjarne'], richtig: [0] },
            { auftrag: 'Erkläre, welchen Fehler Bjarne gemacht hat.', typ: 'auswahl1', optionen: [
              'Er hat nur die ersten und die letzten Glieder multipliziert, zwei Teilprodukte fehlen.',
              'Er hat das Vorzeichen falsch gesetzt.',
              'Er hat 2 und 6 addiert.'], richtig: [0] }
          ] } },

      // S2.6 (ca. 7 min)
      { titel: 'Ausmultiplizieren und zusammenfassen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`(x + 2)(x + 3) − x²`', typ: 'term', loesung: '5x + 6', vereinfacht: true,
            weg: ['(x + 2)(x + 3) − x²', '= x² + 3x + 2x + 6 − x²', '= 5x + 6'] },
          { auftrag: '`x(x + 5) + (x + 1)(x + 2)`', typ: 'term', loesung: '2x² + 8x + 2', vereinfacht: true,
            weg: ['x(x + 5) + (x + 1)(x + 2)', '= x² + 5x + x² + 2x + x + 2', '= 2x² + 8x + 2'],
            fehler: [{ gleich: ['x² + 8x + 2'], text: 'x² kommt zweimal vor: einmal aus x(x + 5) und einmal aus (x + 1)(x + 2).' }] },
          { auftrag: '`(y + 4)(y − 2) − 2y`', typ: 'term', loesung: 'y² − 8', vereinfacht: true,
            weg: ['(y + 4)(y − 2) − 2y', '= y² − 2y + 4y − 8 − 2y', '= y² − 8'] },
          { auftrag: '`(2x − 1)(x + 3) − 2x²`', typ: 'term', loesung: '5x − 3', vereinfacht: true,
            weg: ['(2x − 1)(x + 3) − 2x²', '= 2x² + 6x − x − 3 − 2x²', '= 5x − 3'] }
        ],
        tipps: ['Zeichne zuerst die Bögen und achte auf die Vorzeichen. Fasse dann gleichartige Glieder zusammen. Jeder Schritt in eine neue Zeile.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`(a + 4)(a + 1) − a²`', typ: 'term', loesung: '5a + 4', vereinfacht: true,
              weg: ['(a + 4)(a + 1) − a²', '= a² + a + 4a + 4 − a²', '= 5a + 4'] },
            { auftrag: '`x(x + 2) + (x + 3)(x + 1)`', typ: 'term', loesung: '2x² + 6x + 3', vereinfacht: true,
              weg: ['x(x + 2) + (x + 3)(x + 1)', '= x² + 2x + x² + x + 3x + 3', '= 2x² + 6x + 3'],
              fehler: [{ gleich: ['x² + 6x + 3'], text: 'x² kommt zweimal vor: einmal aus x(x + 2) und einmal aus (x + 3)(x + 1).' }] },
            { auftrag: '`(b + 5)(b − 3) − 2b`', typ: 'term', loesung: 'b² − 15', vereinfacht: true,
              weg: ['(b + 5)(b − 3) − 2b', '= b² − 3b + 5b − 15 − 2b', '= b² − 15'] },
            { auftrag: '`(3y − 2)(y + 1) − 3y²`', typ: 'term', loesung: 'y − 2', vereinfacht: true,
              weg: ['(3y − 2)(y + 1) − 3y²', '= 3y² + 3y − 2y − 2 − 3y²', '= y − 2'] }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 5 min)
      { titel: 'Minus vor dem Produkt', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`x² − (x + 3)(x − 2)`', typ: 'term', loesung: '−x + 6', vereinfacht: true,
            weg: ['x² − (x + 3)(x − 2)', '= x² − (x² − 2x + 3x − 6)', '= x² − (x² + x − 6)', '= x² − x² − x + 6', '= −x + 6'],
            fehler: [{ gleich: ['x − 6'], text: 'Setze nach dem Ausmultiplizieren eine Klammer: Das Minus gilt für alle Teilprodukte.' }] },
          { auftrag: '`(a + 2)(a + 5) − (a + 1)(a + 3)`', typ: 'term', loesung: '3a + 7', vereinfacht: true,
            weg: ['(a + 2)(a + 5) − (a + 1)(a + 3)', '= a² + 5a + 2a + 10 − (a² + 3a + a + 3)', '= a² + 7a + 10 − (a² + 4a + 3)',
              '= a² + 7a + 10 − a² − 4a − 3', '= 3a + 7'] }
        ],
        tipps: ['Multipliziere das Produkt zuerst aus und setze das Ergebnis in eine Klammer.',
          'Vor der Klammer steht ein Minus: Alle Vorzeichen in der Klammer drehen sich um.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`y² − (y + 4)(y − 1)`', typ: 'term', loesung: '−3y + 4', vereinfacht: true,
              weg: ['y² − (y + 4)(y − 1)', '= y² − (y² − y + 4y − 4)', '= y² − (y² + 3y − 4)', '= y² − y² − 3y + 4', '= −3y + 4'],
              fehler: [{ gleich: ['3y − 4'], text: 'Setze nach dem Ausmultiplizieren eine Klammer: Das Minus gilt für alle Teilprodukte.' }] },
            { auftrag: '`(x + 3)(x + 4) − (x + 1)(x + 2)`', typ: 'term', loesung: '4x + 10', vereinfacht: true,
              weg: ['(x + 3)(x + 4) − (x + 1)(x + 2)', '= x² + 4x + 3x + 12 − (x² + 2x + x + 2)', '= x² + 7x + 12 − (x² + 3x + 2)',
                '= x² + 7x + 12 − x² − 3x − 2', '= 4x + 10'] }
          ] } },

      // S3.2 (ca. 5 min) – x³ und Produkte mehrerer Variablen (ab, xy)
      { titel: 'Drei Glieder in der Klammer', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
        teile: [
          { auftrag: '`(x + 2)(x² + x + 1)`', typ: 'term', loesung: 'x³ + 3x² + 3x + 2', vereinfacht: true,
            weg: ['(x + 2)(x² + x + 1)', '= x³ + x² + x + 2x² + 2x + 2', '= x³ + 3x² + 3x + 2'] },
          { auftrag: '`(a + 1)(a + b − 2)`', typ: 'term', loesung: 'a² + ab − a + b − 2', vereinfacht: true,
            weg: ['(a + 1)(a + b − 2)', '= a² + ab − 2a + a + b − 2', '= a² + ab − a + b − 2'] }
        ],
        tipps: ['Bei zwei Gliedern in der ersten und drei Gliedern in der zweiten Klammer entstehen `2 · 3 = 6` Teilprodukte.',
          'Fasse danach gleichartige Glieder zusammen.'],
        variante: {
          auftrag: 'Vereinfache die Terme, indem du ausmultiplizierst.',
          teile: [
            { auftrag: '`(y + 3)(y² + 2y + 1)`', typ: 'term', loesung: 'y³ + 5y² + 7y + 3', vereinfacht: true,
              weg: ['(y + 3)(y² + 2y + 1)', '= y³ + 2y² + y + 3y² + 6y + 3', '= y³ + 5y² + 7y + 3'] },
            { auftrag: '`(x + 2)(x + y − 1)`', typ: 'term', loesung: 'x² + xy + x + 2y − 2', vereinfacht: true,
              weg: ['(x + 2)(x + y − 1)', '= x² + xy − x + 2x + 2y − 2', '= x² + xy + x + 2y − 2'] }
          ] } },

      // S3.3 (ca. 5 min)
      { titel: 'Quadrat verändern', baustein: ['Situation'],
        text: 'Ein Quadrat hat die Seitenlänge x cm (`x > 2`). Eine Seite wird um 2 cm verlängert, die andere um 2 cm verkürzt. Untersuche, wie sich der Flächeninhalt ändert.',
        teile: [
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des neuen Rechtecks.', typ: 'term', loesung: '(x + 2)(x − 2)', mussEnthalten: 'x' },
          { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² − 4', vereinfacht: true,
            weg: ['(x + 2)(x − 2)', '= x² − 2x + 2x − 4', '= x² − 4'] },
          { auftrag: 'Entscheide, wie sich der Flächeninhalt im Vergleich zum Quadrat ändert.', typ: 'auswahl1', optionen: [
            'Er wird um 4 cm² kleiner.', 'Er bleibt gleich.', 'Er wird um 4 cm² größer.', 'Es hängt von x ab.'], richtig: [0] }
        ],
        tipps: ['Die neuen Seiten sind `x + 2` und `x − 2` lang.',
          'Setze `x = 5` ein: Das Quadrat hat 25 cm², das Rechteck `7 · 3 = 21` cm².'],
        variante: {
          text: 'Ein Quadrat hat die Seitenlänge x cm (`x > 3`). Eine Seite wird um 3 cm verlängert, die andere um 3 cm verkürzt. Untersuche, wie sich der Flächeninhalt ändert.',
          teile: [
            { auftrag: 'Erstelle einen Term für den Flächeninhalt des neuen Rechtecks.', typ: 'term', loesung: '(x + 3)(x − 3)', mussEnthalten: 'x' },
            { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² − 9', vereinfacht: true,
              weg: ['(x + 3)(x − 3)', '= x² − 3x + 3x − 9', '= x² − 9'] },
            { auftrag: 'Entscheide, wie sich der Flächeninhalt im Vergleich zum Quadrat ändert.', typ: 'auswahl1', optionen: [
              'Er wird um 9 cm² kleiner.', 'Er bleibt gleich.', 'Er wird um 9 cm² größer.', 'Es hängt von x ab.'], richtig: [0] }
          ],
          tipps: ['Die neuen Seiten sind `x + 3` und `x − 3` lang.',
            'Setze `x = 5` ein: Das Quadrat hat 25 cm², das Rechteck `8 · 2 = 16` cm².'] } },

      // S3.4 (ca. 5 min)
      { titel: 'Bjarnes Fehler', baustein: ['Prüfen'],
        text: 'Bjarne vereinfacht `(x − 3)(2x + 1)` so:',
        teile: [
          { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile',
            zeilen: ['(x − 3)(2x + 1)', '= 2x² + x − 6x + 3', '= 2x² − 5x + 3'], richtig: 1 },
          { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: '2x² − 5x − 3', vereinfacht: true,
            weg: ['(x − 3)(2x + 1)', '= 2x² + x − 6x − 3', '= 2x² − 5x − 3'] },
          { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `x = 1`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'Ausgangsterm:', loesung: -6 },
            { typ: 'zahl', label: 'dein Ergebnis:', loesung: -6 }
          ] }
        ],
        tipps: ['Was ergibt `(−3) · 1`?'],
        variante: {
          text: 'Bjarne vereinfacht `(a − 4)(3a + 2)` so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile',
              zeilen: ['(a − 4)(3a + 2)', '= 3a² + 2a − 12a + 8', '= 3a² − 10a + 8'], richtig: 1 },
            { auftrag: 'Gib das richtige Ergebnis an.', typ: 'term', loesung: '3a² − 10a − 8', vereinfacht: true,
              weg: ['(a − 4)(3a + 2)', '= 3a² + 2a − 12a − 8', '= 3a² − 10a − 8'] },
            { auftrag: 'Prüfe dein Ergebnis durch Einsetzen von `a = 1`: Berechne den Wert des Ausgangsterms und den Wert deines Ergebnisses.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'Ausgangsterm:', loesung: -15 },
              { typ: 'zahl', label: 'dein Ergebnis:', loesung: -15 }
            ] }
          ],
          tipps: ['Was ergibt `(−4) · 2`?'] } }
    ]
  },

  // Laut inhalte/M3.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Ein Rechteck ist `(x + 5)` cm lang und `(x + 2)` cm breit.',
    aufgaben: [
      'Skizziere das Rechteck. Teile es in vier Teilrechtecke und beschrifte alle Seiten und alle Teilflächen. (ca. 6 min)',
      'Erläutere mithilfe deiner Skizze, warum beim Ausmultiplizieren von `(x + 5)(x + 2)` vier Teilprodukte entstehen. Verwende die Fachbegriffe Teilprodukt, Summe und „jedes Glied mit jedem“. (ca. 8 min)',
      'Vereinfache `(x + 5)(x + 2)`. Stelle jeden Schritt in einer neuen Zeile dar und prüfe dein Ergebnis durch Einsetzen von `x = 3`. (ca. 5 min)',
      'Bjarne rechnet `(x + 5)(x + 2) = x² + 10`. Erkläre ihm mithilfe deiner Skizze, welche Teilflächen er vergessen hat. (ca. 6 min)'
    ],
    loesungen: ['3.: `x² + 7x + 10`; `8 · 5 = 40` und `9 + 21 + 10 = 40`', '4.: `2x` und `5x`'],
    satzbausteine: [
      '„Jede Seite des Rechtecks ist eine Summe aus … und …“',
      '„Weil jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer multipliziert wird, entstehen …“',
      '„Für x = 3 ergibt der Ausgangsterm … und mein Ergebnis … Also …“',
      '„In deiner Rechnung fehlen die Teilflächen … und …“'
    ],
    checkliste: ['Skizze mit beschrifteten Seiten und vier Teilflächen', 'Erläuterung mit Teilprodukt, Summe und „jedes Glied mit jedem“',
      'Lösungsweg Zeile für Zeile mit Probe', 'Bjarnes Fehler an der Skizze erklärt', 'ganze Sätze']
  }
});
