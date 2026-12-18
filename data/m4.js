/* M4 – Binomische Formeln. Aufgaben aus inhalte/M4.md (freigegebene Fassung, Stand 13.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.
   Fachbegriff für 2ab überall „Mischterm“.

   Aufbau wie data/m3.js. Neu in M4:
     Einführung: Absatz { tabelle: { spalten, zeilen } } · bild: flaeche4 mit quadrat/farben/gesamtFett, beet, pascal, ecke
     teil.typ 'luecken' (eine Termeingabe je Lücke, S3.2) · produkt: true akzeptiert Quadrate wie (x + 5)² (S2.3)
     typ 'pascal' (Dreieck, Zahlen direkt in die leere Zeile, S3.3 b) · typ 'zahl' mit weg (Rechenweg, S3.1).
   XP: Stufe 1 = 13 Teilaufgaben = 65 XP, Stufe 2 = 21 = 105 XP, Stufe 3 = 12 = 120 XP.
   Zeitansatz (inhalte/M4.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 35 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min.
   Ergänzt (nicht wörtlich in M4.md): Kurztitel der Aufgaben, Feldbeschriftungen in S1.2 a, Optionen der Variante S2.1 a
   „entsprechend“, gezielte Rückmeldungen in den Varianten S2.2 a/b, S2.3 c, S2.6 b (analog zum Original),
   Auftrag/Bild der Varianten S2.4, S3.3, S3.4, Lösungswege (weg). „(mehrere richtig)“ in S2.1 c und „(Mehrfachauswahl)“
   in S2.5 c sind Typangaben: Die App zeigt dort „Mehrere Antworten können richtig sein.“ */
TW.modules.push({
  id: 'M4',
  titel: 'Binomische Formeln',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      // Aufbau wie M3: erster Satz, Bild ohne Überschrift, dann die Teilflächen und „Zusammen …“
      'Ein Quadrat hat die Seitenlänge `(x + 3)` cm.',
      { bild: { typ: 'flaeche4', quadrat: true, farben: [1, 2, 2, 4], gesamtFett: true,
        spalten: ['x', '3'], zeilen: ['x', '3'],
        flaechen: ['x · x = x²', 'x · 3 = 3x', '3 · x = 3x', '3 · 3 = 9'], gesamt: ['x + 3', 'x + 3'],
        alt: 'Quadrat, nicht maßstäblich, Seitenlänge x + 3, geteilt in vier Teilflächen: großes Quadrat x · x = x², zwei Rechtecke x · 3 = 3x und 3 · x = 3x, kleines Quadrat 3 · 3 = 9' } },
      'Teilst du es auf, entstehen ein großes Quadrat, ein kleines Quadrat und zwei gleich große Rechtecke:',
      { zeilen: ['`x · x = x²`', '`x · 3 = 3x`', '`3 · x = 3x`', '`3 · 3 = 9`.'] },
      'Zusammen ergibt das `(x + 3)² = x² + 3x + 3x + 9 = x² + 6x + 9`.',
      '`(x + 3)²` bedeutet `(x + 3)(x + 3)`. Du multiplizierst also wie in M3 **jedes Glied mit jedem**. Weil beide Klammern gleich sind, kommt das Teilprodukt `3x` zweimal vor. Zusammen bilden die beiden den **Mischterm** `2 · x · 3 = 6x`.',
      'So entstehen die drei **binomischen Formeln**:',
      { tabelle: { spalten: ['Formel', 'Name', 'Beispiel'], zeilen: [
        ['`(a + b)² = a² + 2ab + b²`', '1. binomische Formel (Quadrat einer Summe)', '`(x + 3)² = x² + 6x + 9`'],
        ['`(a − b)² = a² − 2ab + b²`', '2. binomische Formel (Quadrat einer Differenz)', '`(x − 3)² = x² − 6x + 9`'],
        ['`(a + b)(a − b) = a² − b²`', '3. binomische Formel (Summe mal Differenz)', '`(x + 3)(x − 3) = x² − 9`']
      ] } },
      'Bei der 3. binomischen Formel heben sich die beiden Teilprodukte `−3x` und `+3x` auf. Deshalb bleibt kein Mischterm übrig.',
      '**Achtung:** `(x + 3)²` ist nicht `x² + 9`. Es fehlen die beiden Rechtecke `3x`.',
      'Die Formeln gelten in beide Richtungen: Du kannst `(x + 3)²` ausmultiplizieren und `x² + 6x + 9` wieder als Produkt `(x + 3)²` darstellen.',
      'In diesem Modul lernst du die drei binomischen Formeln kennen und wendest sie in beide Richtungen an.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Quadrat einer Summe', 'eine Summe wird mit sich selbst multipliziert', '`(x + 3)² = (x + 3)(x + 3)`'],
        ['Quadrat einer Differenz', 'eine Differenz wird mit sich selbst multipliziert', '`(x − 4)² = (x − 4)(x − 4)`'],
        ['Mischterm', 'das Glied `2ab`; es entsteht aus den beiden gleichen Teilprodukten `a · b`', 'bei `(x + 3)²` ist `6x` der Mischterm'],
        ['binomische Formeln', 'drei Formeln, mit denen du Quadrate von Summen und Differenzen und das Produkt aus Summe und Differenz schnell ausmultiplizierst',
          '`(a + b)² = a² + 2ab + b²`; `(a − b)² = a² − 2ab + b²`; `(a + b)(a − b) = a² − b²`']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', titel: 'Vorwärts (ausmultiplizieren)', nummeriert: true, punkte: [
        'Formel erkennen: Quadrat einer Summe (1.); Quadrat einer Differenz (2.); Summe mal Differenz (3.).',
        'a und b bestimmen. Bei `(2x + 3)²` ist `a = 2x` und `b = 3`.',
        'In die Formel einsetzen, a und b in Klammern: `(2x)² + 2 · 2x · 3 + 3²`.',
        'Vereinfachen: `4x² + 12x + 9`.'
      ] },
      { typ: 'liste', titel: 'Rückwärts (als Produkt darstellen)', nummeriert: true, punkte: [
        'Die beiden Quadrate suchen: Bei `x² + 10x + 25` sind das `x²` und `25 = 5²`, also `a = x` und `b = 5`.',
        'Mischterm prüfen: `2 · x · 5 = 10x` passt, also `x² + 10x + 25 = (x + 5)²`.',
        'Zwei Quadrate mit Minus dazwischen und kein Mischterm: 3. Formel, z. B. `x² − 49 = (x + 7)(x − 7)`.'
      ] }
    ] },
    { titel: 'Schreibregeln (Terme)', bloecke: [
      { typ: 'liste', punkte: [
        'Jede Umformung in einer neuen Zeile, „=“ untereinander.',
        '„=“ steht nur zwischen gleichwertigen Termen; keine Rechenketten.'
      ] },
      { typ: 'rechnung', titel: 'Beispiel', zeilen: ['(2x − 5)²', '= (2x)² − 2 · 2x · 5 + 5²', '= 4x² − 20x + 25'] }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { falsch: '`(x + 3)² = x² + 9`', richtig: '`(x + 3)² = x² + 6x + 9`', text: 'der Mischterm `2 · x · 3 = 6x` fehlt' },
        { falsch: '`(x + 5)² = x² + 5x + 25`', richtig: '`(x + 5)² = x² + 10x + 25`', text: 'der Mischterm ist `2 · x · 5`, nicht `x · 5`' },
        { falsch: '`(x − 4)² = x² − 8x − 16`', richtig: '`(x − 4)² = x² − 8x + 16`', text: '`(−4)² = +16`; das letzte Glied ist immer positiv' },
        { falsch: '`(2x + 1)² = 2x² + 4x + 1`', richtig: '`(2x + 1)² = 4x² + 4x + 1`', text: '`(2x)² = 4x²`; der Faktor 2 wird mitquadriert' },
        { falsch: '`(x + 6)(x − 6) = x² + 36`', richtig: '`(x + 6)(x − 6) = x² − 36`', text: '`6 · (−6) = −36`' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Der Term ist das Quadrat einer Summe. Deshalb verwende ich die 1. binomische Formel mit a = … und b = …“',
        '„Der Mischterm ist 2 · … · … = …“',
        '„(a + b)² ist nicht a² + b², weil der Mischterm 2ab fehlt.“',
        '„Bei (x + …)(x − …) heben sich die Teilprodukte … und … auf.“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Vereinfache `(x + 6)²`, indem du ausmultiplizierst.', teile: [{ typ: 'term', loesung: 'x² + 12x + 36', vereinfacht: true }] },
    { auftrag: 'Vereinfache `(a − 4)²`, indem du ausmultiplizierst.', teile: [{ typ: 'term', loesung: 'a² − 8a + 16', vereinfacht: true }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Formeln erkennen', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche binomische Formel zu `(x − 7)²` passt.', typ: 'auswahl1', fest: true,
            optionen: ['1. binomische Formel', '2. binomische Formel', '3. binomische Formel'], richtig: [1] },
          { auftrag: 'Entscheide, welche binomische Formel zu `(y + 2)(y − 2)` passt.', typ: 'auswahl1', fest: true,
            optionen: ['1. binomische Formel', '2. binomische Formel', '3. binomische Formel'], richtig: [2] },
          { auftrag: 'Entscheide, wie der Mischterm bei `(x + 9)²` lautet.', typ: 'auswahl1',
            optionen: ['`9x`', '`18x`', '`81`', '`2x`'], richtig: [1] }
        ],
        tipps: ['Quadrat einer Summe → 1. Formel; Quadrat einer Differenz → 2. Formel; Summe mal Differenz → 3. Formel. Der Mischterm ist `2 · a · b`.'] },

      // S1.2 (ca. 5 min)
      { titel: 'Quadrat am Flächenmodell', baustein: ['Situation'],
        bild: { typ: 'flaeche4', quadrat: true, farben: [1, 2, 2, 4], spalten: ['x', '5'], zeilen: ['x', '5'], gesamt: ['x + 5', 'x + 5'],
          alt: 'Quadrat, nicht maßstäblich, Seitenlänge x + 5 (geteilt in x und 5), vier Teilflächen' },
        teile: [
          { auftrag: 'Bestimme die Flächeninhalte der vier Teilflächen.', typ: 'mehrere', felder: [
            { typ: 'term', label: 'oben links:', loesung: 'x²', vereinfacht: true },
            { typ: 'term', label: 'oben rechts:', loesung: '5x', vereinfacht: true },
            { typ: 'term', label: 'unten links:', loesung: '5x', vereinfacht: true },
            { typ: 'term', label: 'unten rechts:', loesung: '25', vereinfacht: true }
          ] },
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des ganzen Quadrats als Summe der Teilflächen.', typ: 'term', loesung: 'x² + 5x + 5x + 25',
            summanden: 4, summandenText: 'Noch nicht ganz richtig. Schreibe den Term erst als Summe aller Teilflächen auf.' },
          { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² + 10x + 25', vereinfacht: true,
            weg: ['x² + 5x + 5x + 25', '= x² + 10x + 25'],
            fehler: [{ gleich: ['x² + 25'], text: 'Die beiden Rechtecke 5x fehlen.' },
              { gleich: ['x² + 5x + 25'], text: 'Es gibt zwei Rechtecke mit dem Flächeninhalt 5x.' }] }
        ],
        tipps: ['Flächeninhalt eines Rechtecks = Länge · Breite.'] },

      // S1.3 (ca. 6 min)
      { titel: 'Ausmultiplizieren mit Formel', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du eine binomische Formel anwendest.',
        teile: [
          { auftrag: '`(x + 2)²`', typ: 'term', loesung: 'x² + 4x + 4', vereinfacht: true,
            weg: ['(x + 2)²', '= x² + 2 · x · 2 + 2²', '= x² + 4x + 4'],
            fehler: [{ gleich: ['x² + 4'], text: 'Der Mischterm 2 · x · 2 = 4x fehlt.' }] },
          { auftrag: '`(a − 3)²`', typ: 'term', loesung: 'a² − 6a + 9', vereinfacht: true,
            weg: ['(a − 3)²', '= a² − 2 · a · 3 + 3²', '= a² − 6a + 9'],
            fehler: [{ gleich: ['a² − 6a − 9'], text: '(−3)² ergibt +9.' },
              { gleich: ['a² + 9'], text: 'Der Mischterm −6a fehlt.' }] },
          { auftrag: '`(y + 7)(y − 7)`', typ: 'term', loesung: 'y² − 49', vereinfacht: true,
            weg: ['(y + 7)(y − 7)', '= y² − 7²', '= y² − 49'] },
          { auftrag: '`(b − 1)²`', typ: 'term', loesung: 'b² − 2b + 1', vereinfacht: true,
            weg: ['(b − 1)²', '= b² − 2 · b · 1 + 1²', '= b² − 2b + 1'] }
        ],
        tipps: ['Bestimme zuerst a und b. Der Mischterm ist `2 · a · b`.'] },

      // S1.4 (ca. 5 min)
      { titel: 'Richtig oder falsch', baustein: ['Prüfen'],
        auftrag: 'Entscheide, ob die Umformung richtig ist. Gib bei falschen Umformungen das richtige Ergebnis an.',
        teile: [
          { auftrag: '`(x + 4)² = x² + 16`', typ: 'richtigFalsch', richtig: false, korrektur: 'x² + 8x + 16' },
          { auftrag: '`(a − 5)² = a² − 10a + 25`', typ: 'richtigFalsch', richtig: true },
          { auftrag: '`(y + 3)(y − 3) = y² − 6y − 9`', typ: 'richtigFalsch', richtig: false, korrektur: 'y² − 9' }
        ],
        tipps: ['Setze für die Variable eine Zahl ein, z. B. 1, und vergleiche beide Seiten.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Quadrat einer Summe oder Summe der Quadrate?', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Beschreibung zu `(x + 3)²` passt.', typ: 'auswahl1', optionen: [
            '„das Quadrat einer Summe“', '„die Summe zweier Quadrate“', '„das Produkt aus Summe und Differenz“'], richtig: [0] },
          { auftrag: 'Entscheide, welcher Term „die Summe der Quadrate von x und 3“ ist.', typ: 'auswahl1',
            optionen: ['`x² + 9`', '`(x + 3)²`', '`x² + 6x`'], richtig: [0] },
          { auftrag: 'Bjarne behauptet: „`(x + 3)²` ist dasselbe wie `x² + 9`.“ Entscheide, welche Begründungen zeigen, dass er sich irrt.', typ: 'auswahlN', optionen: [
            '„Der Mischterm `2 · x · 3 = 6x` fehlt.“',
            '„Für `x = 1` ergibt `(1 + 3)² = 16`, aber `1 + 9 = 10`.“',
            '„Die 3 darf nicht quadriert werden.“'], richtig: [0, 1] }
        ],
        tipps: ['Achte auf die Reihenfolge: Beim Quadrat einer Summe wird erst addiert, dann quadriert. Bei der Summe der Quadrate wird erst quadriert, dann addiert.'],
        variante: {
          teile: [
            { auftrag: 'Entscheide, welche Beschreibung zu `(y − 5)²` passt.', typ: 'auswahl1', optionen: [
              '„das Quadrat einer Differenz“', '„die Differenz zweier Quadrate“', '„das Produkt aus Summe und Differenz“'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Term „die Differenz der Quadrate von a und 4“ ist.', typ: 'auswahl1',
              optionen: ['`a² − 16`', '`(a − 4)²`', '`a² − 8a`'], richtig: [0] },
            { auftrag: 'Alva behauptet: „`(a − 2)²` ist dasselbe wie `a² − 4`.“ Entscheide, welche Begründungen zeigen, dass sie sich irrt.', typ: 'auswahlN', optionen: [
              '„Es fehlt der Mischterm `−4a`, und das letzte Glied ist `+4`.“',
              '„Für `a = 1` ergibt `(1 − 2)² = 1`, aber `1 − 4 = −3`.“',
              '„Die 2 darf nicht quadriert werden.“'], richtig: [0, 1] }
          ] } },

      // S2.2 (ca. 7 min)
      { titel: 'Ausmultiplizieren mit Koeffizienten', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme, indem du eine binomische Formel anwendest.',
        teile: [
          { auftrag: '`(2x + 3)²`', typ: 'term', loesung: '4x² + 12x + 9', vereinfacht: true,
            weg: ['(2x + 3)²', '= (2x)² + 2 · 2x · 3 + 3²', '= 4x² + 12x + 9'],
            fehler: [{ gleich: ['2x² + 12x + 9'], text: '(2x)² = 2x · 2x = 4x².' },
              { gleich: ['4x² + 6x + 9'], text: 'Der Mischterm ist 2 · 2x · 3 = 12x.' }] },
          { auftrag: '`(3a − 1)²`', typ: 'term', loesung: '9a² − 6a + 1', vereinfacht: true,
            weg: ['(3a − 1)²', '= (3a)² − 2 · 3a · 1 + 1²', '= 9a² − 6a + 1'],
            fehler: [{ gleich: ['9a² − 6a − 1'], text: '(−1)² ergibt +1.' }] },
          { auftrag: '`(x − 2y)²`', typ: 'term', loesung: 'x² − 4xy + 4y²', vereinfacht: true,
            weg: ['(x − 2y)²', '= x² − 2 · x · 2y + (2y)²', '= x² − 4xy + 4y²'] },
          { auftrag: '`(3a + 4b)(3a − 4b)`', typ: 'term', loesung: '9a² − 16b²', vereinfacht: true,
            weg: ['(3a + 4b)(3a − 4b)', '= (3a)² − (4b)²', '= 9a² − 16b²'] }
        ],
        tipps: ['Setze a und b in Klammern ein, z. B. `(5y)² = 25y²`.'],
        variante: {
          auftrag: 'Vereinfache die Terme, indem du eine binomische Formel anwendest.',
          teile: [
            { auftrag: '`(3x + 2)²`', typ: 'term', loesung: '9x² + 12x + 4', vereinfacht: true,
              weg: ['(3x + 2)²', '= (3x)² + 2 · 3x · 2 + 2²', '= 9x² + 12x + 4'],
              fehler: [{ gleich: ['3x² + 12x + 4'], text: '(3x)² = 3x · 3x = 9x².' },
                { gleich: ['9x² + 6x + 4'], text: 'Der Mischterm ist 2 · 3x · 2 = 12x.' }] },
            { auftrag: '`(2a − 5)²`', typ: 'term', loesung: '4a² − 20a + 25', vereinfacht: true,
              weg: ['(2a − 5)²', '= (2a)² − 2 · 2a · 5 + 5²', '= 4a² − 20a + 25'],
              fehler: [{ gleich: ['4a² − 20a − 25'], text: '(−5)² ergibt +25.' }] },
            { auftrag: '`(a − 3b)²`', typ: 'term', loesung: 'a² − 6ab + 9b²', vereinfacht: true,
              weg: ['(a − 3b)²', '= a² − 2 · a · 3b + (3b)²', '= a² − 6ab + 9b²'] },
            { auftrag: '`(2x + 5y)(2x − 5y)`', typ: 'term', loesung: '4x² − 25y²', vereinfacht: true,
              weg: ['(2x + 5y)(2x − 5y)', '= (2x)² − (5y)²', '= 4x² − 25y²'] }
          ] } },

      // S2.3 (ca. 7 min) – geprüft: gleichwertig und als Produkt; (x + 5)² zählt als Produkt, Reihenfolge egal
      { titel: 'Rückwärts: als Produkt darstellen', baustein: ['Umformen'],
        auftrag: 'Stelle die Terme als Produkt dar.',
        teile: [
          { auftrag: '`x² + 10x + 25`', typ: 'term', loesung: '(x + 5)²', produkt: true },
          { auftrag: '`a² − 12a + 36`', typ: 'term', loesung: '(a − 6)²', produkt: true },
          { auftrag: '`y² − 81`', typ: 'term', loesung: '(y + 9)(y − 9)', produkt: true,
            fehler: [{ gleich: ['(y − 9)²'], text: '(y − 9)² ergibt ausmultipliziert y² − 18y + 81. Bei y² − 81 gibt es keinen Mischterm.' }] },
          { auftrag: '`4x² + 4x + 1`', typ: 'term', loesung: '(2x + 1)²', produkt: true }
        ],
        tipps: ['Suche zuerst die beiden Quadrate a² und b². Prüfe dann, ob der Mischterm `2ab` passt.'],
        variante: {
          auftrag: 'Stelle die Terme als Produkt dar.',
          teile: [
            { auftrag: '`x² + 14x + 49`', typ: 'term', loesung: '(x + 7)²', produkt: true },
            { auftrag: '`b² − 8b + 16`', typ: 'term', loesung: '(b − 4)²', produkt: true },
            { auftrag: '`a² − 64`', typ: 'term', loesung: '(a + 8)(a − 8)', produkt: true,
              fehler: [{ gleich: ['(a − 8)²'], text: '(a − 8)² ergibt ausmultipliziert a² − 16a + 64. Bei a² − 64 gibt es keinen Mischterm.' }] },
            { auftrag: '`9y² + 6y + 1`', typ: 'term', loesung: '(3y + 1)²', produkt: true }
          ] } },

      // S2.4 (ca. 5 min)
      { titel: 'Alvas Beet', baustein: ['Situation'],
        text: 'Alvas quadratisches Beet hat die Seitenlänge x m. Sie verlängert beide Seiten um 2 m.',
        bild: { typ: 'beet', vorher: 'x', nachher: 'x + 2' },
        teile: [
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des neuen Beets.', typ: 'term', loesung: '(x + 2)²', mussEnthalten: 'x' },
          { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² + 4x + 4', vereinfacht: true,
            weg: ['(x + 2)²', '= x² + 2 · x · 2 + 2²', '= x² + 4x + 4'] },
          { auftrag: 'Erstelle einen vereinfachten Term dafür, um wie viele m² der Flächeninhalt zunimmt.', typ: 'term', loesung: '4x + 4', vereinfacht: true,
            weg: ['x² + 4x + 4 − x²', '= 4x + 4'] }
        ],
        tipps: ['Die Zunahme ist der neue Flächeninhalt minus der alte Flächeninhalt.'],
        variante: {
          text: 'Bjarnes quadratische Terrasse hat die Seitenlänge x m. Er verlängert beide Seiten um 3 m.',
          bild: { typ: 'beet', vorher: 'x', nachher: 'x + 3', alt: 'Quadratische Terrasse vorher mit der Seitenlänge x, nachher mit der Seitenlänge x + 3, nicht maßstäblich' },
          teile: [
            { auftrag: 'Erstelle einen Term für den Flächeninhalt der neuen Terrasse.', typ: 'term', loesung: '(x + 3)²', mussEnthalten: 'x' },
            { auftrag: 'Vereinfache deinen Term.', typ: 'term', loesung: 'x² + 6x + 9', vereinfacht: true,
              weg: ['(x + 3)²', '= x² + 2 · x · 3 + 3²', '= x² + 6x + 9'] },
            { auftrag: 'Erstelle einen vereinfachten Term dafür, um wie viele m² der Flächeninhalt zunimmt.', typ: 'term', loesung: '6x + 9', vereinfacht: true,
              weg: ['x² + 6x + 9 − x²', '= 6x + 9'] }
          ] } },

      // S2.5 (ca. 5 min)
      { titel: 'Wer hat recht?', baustein: ['Prüfen'],
        text: 'Bjarne rechnet `(x − 6)² = x² − 36`. Alva rechnet `(x − 6)² = x² − 12x + 36`.',
        teile: [
          { auftrag: 'Berechne für `x = 2` die Werte von `(x − 6)²`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle',
            terme: ['(x − 6)²', 'x² − 36', 'x² − 12x + 36'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [2] },
          { auftrag: 'Entscheide, wer richtig gerechnet hat.', typ: 'auswahl1', fest: true,
            optionen: ['Alva', 'Bjarne'], richtig: [0] },
          { auftrag: 'Erkläre, welche Fehler Bjarne gemacht hat.', typ: 'auswahlN', optionen: [
            'Der Mischterm `−12x` fehlt.',
            'Das letzte Glied muss `+36` heißen, weil `(−6)² = 36` ist.',
            'Er hat die 6 nicht quadriert.'], richtig: [0, 1] }
        ],
        tipps: ['Ein einziger abweichender Wert zeigt, dass zwei Terme nicht gleichwertig sind.'],
        variante: {
          text: 'Bjarne rechnet `(a + 7)² = a² + 49`. Alva rechnet `(a + 7)² = a² + 14a + 49`.',
          teile: [
            { auftrag: 'Berechne für `a = 1` die Werte von `(a + 7)²`, von Bjarnes Term und von Alvas Term.', typ: 'tabelle', variable: 'a',
              terme: ['(a + 7)²', 'a² + 49', 'a² + 14a + 49'], zusaetze: ['', 'Bjarne', 'Alva'], werte: [1] },
            { auftrag: 'Entscheide, wer richtig gerechnet hat.', typ: 'auswahl1', fest: true,
              optionen: ['Alva', 'Bjarne'], richtig: [0] },
            { auftrag: 'Erkläre, welche Fehler Bjarne gemacht hat.', typ: 'auswahlN', optionen: [
              'Der Mischterm `14a` fehlt.',
              'Er hat die 7 nicht quadriert.',
              'Er hat das Vorzeichen falsch gesetzt.'], richtig: [0] }
          ] } },

      // S2.6 (ca. 6 min)
      { titel: 'Ausmultiplizieren und zusammenfassen', baustein: ['Umformen'],
        auftrag: 'Vereinfache die Terme.',
        teile: [
          { auftrag: '`(x + 3)² − x²`', typ: 'term', loesung: '6x + 9', vereinfacht: true,
            weg: ['(x + 3)² − x²', '= x² + 6x + 9 − x²', '= 6x + 9'] },
          { auftrag: '`(a + 4)² + (a − 4)²`', typ: 'term', loesung: '2a² + 32', vereinfacht: true,
            weg: ['(a + 4)² + (a − 4)²', '= a² + 8a + 16 + a² − 8a + 16', '= 2a² + 32'],
            fehler: [{ gleich: ['2a² + 16a + 32'], text: 'Bei (a − 4)² ist der Mischterm −8a.' }] },
          { auftrag: '`(y + 5)(y − 5) + 25`', typ: 'term', loesung: 'y²', vereinfacht: true,
            weg: ['(y + 5)(y − 5) + 25', '= y² − 25 + 25', '= y²'] },
          { auftrag: '`(2x + 1)² − 4x²`', typ: 'term', loesung: '4x + 1', vereinfacht: true,
            weg: ['(2x + 1)² − 4x²', '= 4x² + 4x + 1 − 4x²', '= 4x + 1'] }
        ],
        tipps: ['Wende zuerst die binomischen Formeln an. Fasse dann gleichartige Glieder zusammen. Jeder Schritt in eine neue Zeile.'],
        variante: {
          auftrag: 'Vereinfache die Terme.',
          teile: [
            { auftrag: '`(x − 2)² − x²`', typ: 'term', loesung: '−4x + 4', vereinfacht: true,
              weg: ['(x − 2)² − x²', '= x² − 4x + 4 − x²', '= −4x + 4'] },
            { auftrag: '`(b + 3)² + (b − 3)²`', typ: 'term', loesung: '2b² + 18', vereinfacht: true,
              weg: ['(b + 3)² + (b − 3)²', '= b² + 6b + 9 + b² − 6b + 9', '= 2b² + 18'],
              fehler: [{ gleich: ['2b² + 12b + 18'], text: 'Bei (b − 3)² ist der Mischterm −6b.' }] },
            { auftrag: '`(x + 8)(x − 8) + 64`', typ: 'term', loesung: 'x²', vereinfacht: true,
              weg: ['(x + 8)(x − 8) + 64', '= x² − 64 + 64', '= x²'] },
            { auftrag: '`(3a − 1)² − 9a²`', typ: 'term', loesung: '−6a + 1', vereinfacht: true,
              weg: ['(3a − 1)² − 9a²', '= 9a² − 6a + 1 − 9a²', '= −6a + 1'] }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 5 min)
      { titel: 'Geschickt rechnen', baustein: ['Umformen'],
        text: 'Mit den binomischen Formeln kannst du im Kopf rechnen, z. B. `31² = (30 + 1)² = 900 + 60 + 1 = 961`.',
        auftrag: 'Berechne, indem du eine binomische Formel anwendest.',
        teile: [
          { auftrag: '`49²`', typ: 'zahl', loesung: 2401,
            weg: ['49²', '= (50 − 1)²', '= 50² − 2 · 50 · 1 + 1²', '= 2500 − 100 + 1', '= 2401'] },
          { auftrag: '`101 · 99`', typ: 'zahl', loesung: 9999,
            weg: ['101 · 99', '= (100 + 1)(100 − 1)', '= 100² − 1²', '= 10000 − 1', '= 9999'] },
          { auftrag: '`52 · 48`', typ: 'zahl', loesung: 2496,
            weg: ['52 · 48', '= (50 + 2)(50 − 2)', '= 50² − 2²', '= 2500 − 4', '= 2496'] }
        ],
        tipps: ['Zerlege die Zahl in eine runde Zahl und einen kleinen Rest, z. B. `29 = 30 − 1`.',
          'Haben zwei Zahlen denselben Abstand zu einer runden Zahl, hilft die 3. Formel, z. B. `21 · 19 = (20 + 1)(20 − 1) = 400 − 1 = 399`.'],
        variante: {
          auftrag: 'Berechne, indem du eine binomische Formel anwendest.',
          teile: [
            { auftrag: '`61²`', typ: 'zahl', loesung: 3721,
              weg: ['61²', '= (60 + 1)²', '= 60² + 2 · 60 · 1 + 1²', '= 3600 + 120 + 1', '= 3721'] },
            { auftrag: '`203 · 197`', typ: 'zahl', loesung: 39991,
              weg: ['203 · 197', '= (200 + 3)(200 − 3)', '= 200² − 3²', '= 40000 − 9', '= 39991'] },
            { auftrag: '`35 · 25`', typ: 'zahl', loesung: 875,
              weg: ['35 · 25', '= (30 + 5)(30 − 5)', '= 30² − 5²', '= 900 − 25', '= 875'] }
          ] } },

      // S3.2 (ca. 5 min) – Lückenaufgabe: eine Termeingabe je Lücke, richtig, wenn beide Lücken stimmen
      { titel: 'Fehlende Glieder', baustein: ['Umformen'],
        auftrag: 'Bestimme die fehlenden Glieder.',
        teile: [
          { typ: 'luecken', vorlage: '(□ + 3)² = 4x² + □ + 9', luecken: [{ loesung: '2x' }, { loesung: '12x' }] },
          { typ: 'luecken', vorlage: '(x − □)² = x² − 14x + □', luecken: [{ loesung: '7' }, { loesung: '49' }] },
          { typ: 'luecken', vorlage: '(□ − 4)² = 25a² − □ + 16', luecken: [{ loesung: '5a' }, { loesung: '40a' }] }
        ],
        tipps: ['Das erste und das letzte Glied sind Quadrate.', 'Der Mischterm ist `2 · a · b`.'],
        variante: {
          auftrag: 'Bestimme die fehlenden Glieder.',
          teile: [
            { typ: 'luecken', vorlage: '(□ + 5)² = 9x² + □ + 25', luecken: [{ loesung: '3x' }, { loesung: '30x' }] },
            { typ: 'luecken', vorlage: '(a − □)² = a² − 18a + □', luecken: [{ loesung: '9' }, { loesung: '81' }] },
            { typ: 'luecken', vorlage: '(□ − 2)² = 49y² − □ + 4', luecken: [{ loesung: '7y' }, { loesung: '28y' }] }
          ] } },

      // S3.3 (ca. 6 min) – a²b, ab², Exponenten 3 und 4
      { titel: 'Pascalsches Dreieck', baustein: ['Prüfen'],
        text: '`(a + b)³ = (a + b)² · (a + b)`',
        teile: [
          { auftrag: 'Vereinfache `(a + b)³`, indem du ausmultiplizierst.', typ: 'term', loesung: 'a³ + 3a²b + 3ab² + b³', vereinfacht: true,
            weg: ['(a + b)³', '= (a + b)² · (a + b)', '= (a² + 2ab + b²)(a + b)', '= a³ + a²b + 2a²b + 2ab² + ab² + b³', '= a³ + 3a²b + 3ab² + b³'] },
          { auftrag: 'Die Koeffizienten von `(a + b)²` sind 1; 2; 1, die von `(a + b)³` sind 1; 3; 3; 1. Bestimme die Koeffizienten von `(a + b)⁴`.',
            typ: 'pascal', zeilen: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]], loesung: [1, 4, 6, 4, 1] },
          { auftrag: 'Entscheide, wie die Zahlen im Pascalschen Dreieck entstehen.', typ: 'auswahl1', optionen: [
            'Jede Zahl ist die Summe der beiden Zahlen schräg darüber.',
            'Jede Zahl ist das Doppelte der Zahl darüber.',
            'In jeder Zeile werden die Zahlen um 1 größer.'], richtig: [0] }
        ],
        tipps: ['Ersetze `(a + b)²` durch `a² + 2ab + b²` und multipliziere dann jedes Glied mit jedem.',
          'In der Zeile 1; 2; 1 ergibt `1 + 2 = 3`.'],
        variante: {
          text: '`(x + 1)³ = (x + 1)² · (x + 1)`',
          teile: [
            { auftrag: 'Vereinfache `(x + 1)³`, indem du ausmultiplizierst.', typ: 'term', loesung: 'x³ + 3x² + 3x + 1', vereinfacht: true,
              weg: ['(x + 1)³', '= (x + 1)² · (x + 1)', '= (x² + 2x + 1)(x + 1)', '= x³ + x² + 2x² + 2x + x + 1', '= x³ + 3x² + 3x + 1'] },
            { auftrag: 'Bestimme die Koeffizienten von `(a + b)⁵`.',
              typ: 'pascal', zeilen: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]], loesung: [1, 5, 10, 10, 5, 1] },
            { auftrag: 'Entscheide, welche Zahl in der Zeile von `(a + b)⁶` an dritter Stelle steht.', typ: 'auswahl1',
              optionen: ['15', '10', '20'], richtig: [0] }
          ] } },

      // S3.4 (ca. 5 min)
      { titel: 'Ausgeschnittene Ecke', baustein: ['Situation'],
        text: 'Ein quadratisches Blatt hat die Seitenlänge a cm. Alva schneidet in einer Ecke ein Quadrat mit der Seitenlänge b cm heraus (`b < a`). Den Rest schneidet sie in zwei Rechtecke und legt sie zu einem langen Rechteck zusammen.',
        bild: { typ: 'ecke', a: 'a', b: 'b', differenz: 'a − b', summe: 'a + b' },
        teile: [
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des Rests als Differenz.', typ: 'term', loesung: 'a² − b²' },
          { auftrag: 'Erstelle einen Term für den Flächeninhalt des neuen Rechtecks als Produkt.', typ: 'term', loesung: '(a + b)(a − b)', produkt: true },
          { auftrag: 'Entscheide, welche binomische Formel das Bild zeigt.', typ: 'auswahl1', fest: true,
            optionen: ['1. binomische Formel', '2. binomische Formel', '3. binomische Formel'], richtig: [2] }
        ],
        tipps: ['Der Rest ist das große Quadrat ohne das kleine Quadrat.', 'Lies die Seitenlängen des neuen Rechtecks am Bild ab.'],
        variante: {
          text: 'Ein quadratisches Blatt hat die Seitenlänge x cm. Alva schneidet in einer Ecke ein Quadrat mit der Seitenlänge 4 cm heraus (`x > 4`). Den Rest schneidet sie in zwei Rechtecke und legt sie zu einem langen Rechteck zusammen.',
          bild: { typ: 'ecke', a: 'x', b: '4', differenz: 'x − 4', summe: 'x + 4' },
          teile: [
            { auftrag: 'Erstelle einen Term für den Flächeninhalt des Rests als Differenz.', typ: 'term', loesung: 'x² − 16' },
            { auftrag: 'Erstelle einen Term für den Flächeninhalt des neuen Rechtecks als Produkt.', typ: 'term', loesung: '(x + 4)(x − 4)', produkt: true },
            { auftrag: 'Entscheide, welche binomische Formel das Bild zeigt.', typ: 'auswahl1', fest: true,
              optionen: ['1. binomische Formel', '2. binomische Formel', '3. binomische Formel'], richtig: [2] }
          ] } }
    ]
  },

  // Laut inhalte/M4.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Bjarne behauptet: „`(a + b)² = a² + b²`. Man quadriert einfach jedes Glied.“',
    aufgaben: [
      'Skizziere ein Quadrat mit der Seitenlänge `(a + b)`. Teile es in vier Teilflächen und beschrifte alle Seiten und alle Teilflächen. (ca. 6 min)',
      'Erläutere mithilfe deiner Skizze, warum `(a + b)² = a² + 2ab + b²` gilt. Verwende die Fachbegriffe Quadrat einer Summe und Mischterm. (ca. 7 min)',
      'Widerlege Bjarnes Behauptung mit einem Zahlenbeispiel. (ca. 4 min)',
      'Vereinfache `(x − 5)²` und `(x + 5)(x − 5)`. Stelle jeden Schritt in einer neuen Zeile dar. Erkläre, warum bei `(x + 5)(x − 5)` kein Mischterm übrig bleibt. (ca. 8 min)'
    ],
    loesungen: ['3.: z. B. `a = 3`, `b = 4`: `(3 + 4)² = 49`, aber `3² + 4² = 25`',
      '4.: `x² − 10x + 25`; `x² − 25`; die Teilprodukte `−5x` und `+5x` heben sich auf'],
    satzbausteine: [
      '„(a + b)² ist nicht a² + b², weil …“',
      '„Das Quadrat besteht aus …“',
      '„Für a = … und b = … ergibt (a + b)² …, aber a² + b² …“',
      '„Bei (x + 5)(x − 5) heben sich … und … auf.“'
    ],
    checkliste: ['Skizze mit beschrifteten Seiten und vier Teilflächen', 'Erläuterung mit Quadrat einer Summe und Mischterm',
      'Zahlenbeispiel, das Bjarne widerlegt', 'beide Lösungswege Zeile für Zeile', 'Erklärung zur 3. binomischen Formel', 'ganze Sätze']
  }
});
