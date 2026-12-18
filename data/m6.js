/* M6 – Textaufgaben und Schnittpunkte. Aufgaben aus inhalte/M6.md (freigegebene Fassung, Stand 14.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.
   Nur das Waagemodell (kein Streifenmodell). L = ℝ ist seit M5 bekannt: Der Knopf „L = ℝ“ steht überall (kein ohneR).

   Neu in M6 (Aufgabentypen in js/tasks.js):
     typ 'punkt'     Punkt-Eingabe S( x | y ) mit zwei Zahlenfeldern; x, y, nurX = Rückmeldung, wenn nur x eingegeben wird
     typ 'ordnen'    mit textKarten: true – Text-Karten ohne Umformungen (Lösungsplan, S1.4); \n = Zeilenumbruch in der Karte
     typ 'zeile'     mit textZeilen: true – Zeile antippen in einem Text-Lösungsweg (S3.1)
     auswahl1        rueckmeldung: { Index: 'Text' } – gezielte Rückmeldung zu einer falschen Option (S1.2 a)
     bild 'koordinaten' Koordinatensystem mit Geraden und Schnittpunkt (Einführung)
     Dezimalkomma in Term- und Lösungsweg-Eingabe (Taxi S2.2: 1,5x; 0,5x; „| : 0,5“) – Parser und Tastatur konnten das schon.
   XP: Stufe 1 = 10 Teilaufgaben + 4 Zeilen = 70 XP, Stufe 2 = 16 + 17 = 165 XP, Stufe 3 = (8 + 8) · 10 = 160 XP.
   Zeitansatz (inhalte/M6.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 35 min, Portfolio ≈ 25 min, Stufe 3 ≈ 20 min.
   Ergänzt (nicht wörtlich in M6.md): Kurztitel aus M6.md, Feldbeschriftungen („Taxi A:“, „Bjarnes Alter in Jahren:“ …),
   die Optionen „Alva/Bjarne“ (S2.4 c), die Musterlösungen der Varianten (im selben Stil), Texte und falsche Optionen der
   Varianten S2.1, S3.1, S3.2 (analog zum Original), Frage der Variante S3.1 („Wie alt ist Bjarne?“).
   „(mehrere richtig)“ ist eine Typangabe: Die App zeigt dort „Mehrere Antworten können richtig sein.“ (wie M5). */
TW.modules.push({
  id: 'M6',
  titel: 'Textaufgaben und Schnittpunkte',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'Alva hat 12 Sticker mehr als Bjarne. Zusammen haben sie 48 Sticker. Wie viele Sticker hat Bjarne?',
      'Textaufgaben löst du mit dem **Lösungsplan**:',
      '1. **Frage:** Gesucht ist die Anzahl von Bjarnes Stickern.',
      '2. **Variable:** `x` steht für die Anzahl von Bjarnes Stickern. Dann hat Alva `x + 12` Sticker.',
      '3. **Gleichung:** `x + (x + 12) = 48`',
      '4. **Lösung:**',
      { weg: ['x + (x + 12) = 48', '2x + 12 = 48 | − 12', '2x = 36 | : 2', 'x = 18', 'L = {18}'] },
      { probe: 'Probe am Text: Bjarne hat 18 Sticker, Alva hat 30 Sticker. `30 − 18 = 12` und `18 + 30 = 48`. Beides stimmt.' },
      '5. **Antwortsatz:** Bjarne hat 18 Sticker.',
      'Achte darauf, wofür `x` steht: `x` ist immer eine **Zahl**, zum Beispiel eine Anzahl, ein Alter oder ein Preis, nie eine Person oder ein Gegenstand.',
      'Mit einer Gleichung findest du auch den **Schnittpunkt** zweier Geraden. Im Schnittpunkt haben beide Funktionen denselben y-Wert. Deshalb setzt du die Funktionsterme gleich. Für `f(x) = x + 1` und `g(x) = −x + 5` gilt:',
      { weg: ['x + 1 = −x + 5 | + x', '2x + 1 = 5 | − 1', '2x = 4 | : 2', 'x = 2'] },
      'Den y-Wert berechnest du durch Einsetzen: `f(2) = 2 + 1 = 3`. Der Schnittpunkt ist `S(2 | 3)`.',
      { bild: { typ: 'koordinaten', titel: 'Im Schnittpunkt S(2 | 3) haben f und g denselben y-Wert',
        x: [-1, 6], y: [-1, 6],
        // Beschriftung rechts neben der Geraden bei x = labelX: f oben rechts, g oben links
        geraden: [{ m: 1, b: 1, label: 'f(x) = x + 1', farbe: 1, labelX: 4.3 }, { m: -1, b: 5, label: 'g(x) = −x + 5', farbe: 2, labelX: 0.3 }],
        punkt: { x: 2, y: 3, label: 'S(2 | 3)' },
        alt: 'Koordinatensystem mit Gitter, x von −1 bis 6, y von −1 bis 6. Die Gerade f(x) = x + 1 steigt, die Gerade g(x) = −x + 5 fällt. Sie schneiden sich im Punkt S(2 | 3); gestrichelte Hilfslinien führen zur x-Achse bei 2 und zur y-Achse bei 3.' } },
      'In diesem Modul lernst du, Textaufgaben mit dem Lösungsplan zu lösen und Schnittpunkte von Geraden zu berechnen.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung, weg). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Lösungsplan', 'feste Schritte für Textaufgaben: Frage; Variable; Gleichung; Lösung; Antwortsatz', 'siehe Einführung'],
        ['Variable festlegen', 'aufschreiben, für welche Zahl `x` steht', '„`x` steht für die Anzahl von Bjarnes Stickern.“'],
        ['Probe am Text', 'das Ergebnis mit den Angaben im Text prüfen, nicht nur in der Gleichung', '`30 − 18 = 12` und `18 + 30 = 48` ✓'],
        ['Antwortsatz', 'ganzer Satz, der die Frage des Textes beantwortet, mit Einheit', '„Bjarne hat 18 Sticker.“'],
        ['Schnittpunkt', 'Punkt, in dem sich zwei Geraden schneiden; dort haben beide Funktionen denselben y-Wert', '`S(2 | 3)`'],
        ['Gleichsetzen', 'die beiden Funktionsterme gleichsetzen, um `x` zu berechnen', '`x + 1 = −x + 5`']
      ] }
    ] },
    { titel: 'Vom Text zum Term', bloecke: [
      { typ: 'tabelle', spalten: ['Text', 'Term'], zeilen: [
        ['5 mehr als `x`', '`x + 5`'],
        ['5 weniger als `x`', '`x − 5`'],
        ['dreimal so viele wie `x`', '`3x`'],
        ['die Hälfte von `x`', '`x : 2`'],
        ['zusammen', '`+`'],
        ['gleich viel; kostet dasselbe', '`=`'],
        ['je; pro', '`·`']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', titel: 'Lösungsplan', nummeriert: true, punkte: [
        'Frage: Was ist gesucht?',
        'Variable: „`x` steht für …“ – immer eine Zahl, z. B. eine Anzahl, ein Alter in Jahren, ein Preis in €.',
        'Gleichung: die Angaben aus dem Text übersetzen. Mit einem Zahlenbeispiel prüfen, ob die Gleichung zum Text passt.',
        'Lösung: Lösungsweg nach den Schreibregeln; dann Probe am Text.',
        'Antwortsatz mit Einheit.'
      ] },
      { typ: 'liste', titel: 'Schnittpunkt', nummeriert: true, punkte: [
        'Funktionsterme gleichsetzen: `f(x) = g(x)`.',
        'Die Gleichung nach `x` auflösen (Lösungsweg nach den Schreibregeln).',
        'Den y-Wert berechnen: `x` in `f` einsetzen.',
        'Probe: `x` auch in `g` einsetzen; derselbe y-Wert muss herauskommen.',
        'Schnittpunkt angeben: `S(x | y)`.'
      ] }
    ] },
    { titel: 'Schreibregeln', bloecke: [
      { typ: 'liste', titel: 'Terme', punkte: [
        'Jede Umformung in einer neuen Zeile, „=“ untereinander.',
        '„=“ steht nur zwischen gleichwertigen Termen; keine Rechenketten.'
      ] },
      { typ: 'liste', titel: 'Gleichungen (zusätzlich zu den Schreibregeln für Terme)', punkte: [
        'Eine Gleichung pro Zeile, „=“ untereinander.',
        'Umformung rechts hinter „|“, alle Striche auf gleicher Höhe; die Umformung gilt für beide Seiten.',
        'Am Ende die Lösungsmenge, die Probe getrennt darunter.'
      ] },
      { typ: 'weg', titel: 'Beispiel („=“ und „|“ jeweils untereinander)',
        zeilen: ['x + (x + 12) = 48', '2x + 12 = 48 | − 12', '2x = 36 | : 2', 'x = 18', 'L = {18}'],
        probe: 'Probe am Text: Bjarne hat 18 Sticker, Alva hat 30 Sticker. `30 − 18 = 12` und `18 + 30 = 48`. Beides stimmt.' }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { situation: '„Alva hat dreimal so viele Stifte wie Bjarne“', falsch: '`3a = b`', richtig: '`a = 3b`', text: 'Umkehrfehler; Zahlenbeispiel: Bjarne hat 4, also hat Alva 12' },
        { falsch: '„`x` steht für Bjarne.“', richtig: '„`x` steht für Bjarnes Alter in Jahren.“', text: '`x` ist eine Zahl, keine Person' },
        { falsch: 'Antwort: `x = 18`', richtig: '„Bjarne hat 18 Sticker.“', text: 'die Frage verlangt einen Antwortsatz' },
        { situation: '„Er addiert 7 und multipliziert mit 2“', falsch: '`2x + 7`', richtig: '`2(x + 7)`', text: 'erst die Summe, dann mal 2: Klammer setzen' },
        { situation: 'Schnittpunkt', falsch: '`x = 2`', richtig: '`S(2 | 3)`', text: 'ein Punkt hat zwei Koordinaten: den y-Wert berechnen' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Gesucht ist …“',
        '„x steht für die Anzahl …“; „x steht für das Alter von … in Jahren.“',
        '„Die Gleichung passt, weil …“',
        '„Probe am Text: …“',
        '„Antwort: …“',
        '„Im Schnittpunkt haben beide Funktionen denselben y-Wert.“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Entscheide, welche Gleichung zu „Alva hat 5-mal so viele Murmeln wie Bjarne.“ passt (`a`: Anzahl von Alvas Murmeln; `b`: Anzahl von Bjarnes Murmeln).',
      teile: [{ typ: 'auswahl1', optionen: ['`a = 5b`', '`5a = b`', '`a + 5 = b`'], richtig: [0] }] },
    { auftrag: 'Bjarne denkt sich eine Zahl. Er multipliziert sie mit 4 und subtrahiert 9. Er erhält 23. Bestimme Bjarnes Zahl.',
      teile: [{ typ: 'zahl', loesung: 8 }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Wofür steht x?', baustein: ['Sprache'],
        text: 'Bjarne hat `x` Sticker. Alva hat 5 Sticker mehr als Bjarne.',
        teile: [
          { auftrag: 'Entscheide, welcher Satz passt.', typ: 'auswahl1', optionen: [
            '„`x` steht für die Anzahl von Bjarnes Stickern.“', '„`x` steht für Bjarne.“', '„`x` steht für die Anzahl von Alvas Stickern.“'], richtig: [0] },
          { auftrag: 'Entscheide, welcher Term die Anzahl von Alvas Stickern beschreibt.', typ: 'auswahl1',
            optionen: ['`x + 5`', '`5x`', '`x − 5`'], richtig: [0] },
          { auftrag: 'Es gilt `x = 12`. Entscheide, welcher Antwortsatz zur Frage „Wie viele Sticker hat Alva?“ passt.', typ: 'auswahl1', optionen: [
            '„Alva hat 17 Sticker.“', '„`x = 12`“', '„Alva hat 12 Sticker.“'], richtig: [0] }
        ],
        tipps: ['`x` steht immer für eine Zahl, zum Beispiel eine Anzahl, ein Alter oder einen Preis.'] },

      // S1.2 (ca. 5 min)
      { titel: 'Wer hat mehr?', baustein: ['Prüfen'],
        text: 'Alva hat dreimal so viele Stifte wie Bjarne. `a` steht für die Anzahl von Alvas Stiften, `b` für die Anzahl von Bjarnes Stiften.',
        teile: [
          { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1', optionen: ['`a = 3b`', '`3a = b`', '`a + 3 = b`'], richtig: [0],
            rueckmeldung: { 1: 'Setze a = 12 ein: Dann hätte Bjarne 36 Stifte, also mehr als Alva. Das passt nicht zum Text.' } },
          { auftrag: 'Bjarne hat 4 Stifte. Bestimme, wie viele Stifte Alva hat.', typ: 'zahl', loesung: 12 },
          { auftrag: 'Entscheide, welche Gleichung zu „Bjarne ist 4 Jahre jünger als Alva.“ passt (`a`: Alvas Alter; `b`: Bjarnes Alter in Jahren).', typ: 'auswahl1',
            optionen: ['`b = a − 4`', '`b − 4 = a`', '`a = b − 4`'], richtig: [0] }
        ],
        tipps: ['Setze ein Zahlenbeispiel ein. Wer mehr hat oder älter ist, muss am Ende die größere Zahl haben.'] },

      // S1.3 (ca. 6 min)
      { titel: 'Zahlenrätsel', baustein: ['Situation'],
        text: 'Bjarne denkt sich eine Zahl. Er addiert 7 und multipliziert das Ergebnis mit 2. Er erhält 30.',
        teile: [
          { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1', optionen: ['`2(x + 7) = 30`', '`2x + 7 = 30`', '`x + 7 · 2 = 30`'], richtig: [0] },
          { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
            start: '2(x + 7) = 30', zeilen: 4,
            weg: ['2(x + 7) = 30', '2x + 14 = 30 | − 14', '2x = 16 | : 2', 'x = 8', 'L = {8}'] },
          { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
            '„Bjarne hat sich die Zahl 8 gedacht.“', '„`x = 8`“', '„Bjarne hat sich die Zahl 30 gedacht.“'], richtig: [0] }
        ],
        tipps: ['„Er addiert 7 und multipliziert das Ergebnis mit 2“: erst die Summe, dann mal 2. Setze Klammern.'] },

      // S1.4 (ca. 5 min) – Lösungsplan-Karten ordnen (Reihenfolge der Karten wie in M6.md)
      { titel: 'Lösungsplan ordnen', baustein: ['Umformen'],
        text: 'Alva ist 3 Jahre älter als Bjarne. Zusammen sind sie 27 Jahre alt. Wie alt ist Bjarne?',
        teile: [
          { auftrag: 'Stelle den Lösungsplan in der richtigen Reihenfolge dar.', typ: 'ordnen', textKarten: true,
            karten: [
              'Gleichung: `x + (x + 3) = 27`',
              'Antwortsatz: Bjarne ist 12 Jahre alt.',
              'Frage: Wie alt ist Bjarne?',
              'Lösung:\n`2x + 3 = 27`\n`2x = 24`\n`x = 12`',
              'Variable: `x` steht für Bjarnes Alter in Jahren.'],
            loesung: [
              'Frage: Wie alt ist Bjarne?',
              'Variable: `x` steht für Bjarnes Alter in Jahren.',
              'Gleichung: `x + (x + 3) = 27`',
              'Lösung:\n`2x + 3 = 27`\n`2x = 24`\n`x = 12`',
              'Antwortsatz: Bjarne ist 12 Jahre alt.'] },
          { auftrag: 'Prüfe am Text: Bestimme Alvas Alter.', typ: 'zahl', loesung: 15, einheit: 'Jahre' }
        ],
        tipps: ['Erst klären, was gesucht ist. Dann festlegen, wofür `x` steht.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Gleiche Aufgabe, drei Formulierungen', baustein: ['Sprache'],
        text: '`x` steht für Alvas Geld in €.',
        anzeigeTexte: [
          'A: „Bjarne hat 4 € mehr als Alva. Zusammen haben sie 20 €.“',
          'B: „Alva hat 4 € weniger als Bjarne. Zusammen haben sie 20 €.“',
          'C: „Alva hat 4 € mehr als Bjarne. Zusammen haben sie 20 €.“'],
        teile: [
          { auftrag: 'Entscheide, welche Texte zur Gleichung `x + (x + 4) = 20` passen.', typ: 'auswahlN', fest: true,
            optionen: ['A', 'B', 'C'], richtig: [0, 1] },
          { auftrag: 'Entscheide, welche Gleichung zu Text C passt.', typ: 'auswahl1',
            optionen: ['`x + (x − 4) = 20`', '`x + (x + 4) = 20`', '`x − 4 = 20`'], richtig: [0] },
          { auftrag: 'Entscheide, was „Alva hat 4 € weniger als Bjarne“ bedeutet.', typ: 'auswahl1', optionen: [
            'Alvas Geld = Bjarnes Geld − 4', 'Alvas Geld − 4 = Bjarnes Geld', 'Bjarnes Geld = Alvas Geld − 4'], richtig: [0] }
        ],
        tipps: ['Stell dir ein Zahlenbeispiel vor: Wenn Bjarne 12 € hat, wie viel hat dann Alva?'],
        variante: {
          text: '`x` steht für die Anzahl von Bjarnes Stickern.',
          anzeigeTexte: [
            'A: „Alva hat 6 Sticker mehr als Bjarne. Zusammen haben sie 30.“',
            'B: „Bjarne hat 6 Sticker weniger als Alva. Zusammen haben sie 30.“',
            'C: „Bjarne hat 6 Sticker mehr als Alva. Zusammen haben sie 30.“'],
          teile: [
            { auftrag: 'Entscheide, welche Texte zur Gleichung `x + (x + 6) = 30` passen.', typ: 'auswahlN', fest: true,
              optionen: ['A', 'B', 'C'], richtig: [0, 1] },
            { auftrag: 'Entscheide, welche Gleichung zu Text C passt.', typ: 'auswahl1',
              optionen: ['`x + (x − 6) = 30`', '`x + (x + 6) = 30`', '`x − 6 = 30`'], richtig: [0] },
            { auftrag: 'Entscheide, was „Bjarne hat 6 Sticker weniger als Alva“ bedeutet.', typ: 'auswahl1', optionen: [
              'Bjarnes Anzahl = Alvas Anzahl − 6', 'Bjarnes Anzahl − 6 = Alvas Anzahl', 'Alvas Anzahl = Bjarnes Anzahl − 6'], richtig: [0] }
          ] } },

      // S2.2 (ca. 9 min) – Dezimalkomma in Term- und Lösungsweg-Eingabe
      { titel: 'Taxi', baustein: ['Situation'],
        text: 'Taxi A kostet 4 € Grundgebühr und 2 € je km. Taxi B kostet 10 € Grundgebühr und 1,50 € je km. `x` steht für die Fahrstrecke in km.',
        teile: [
          { auftrag: 'Erstelle für beide Taxis einen Term für die Kosten in €.', typ: 'mehrere', felder: [
            { typ: 'term', label: 'Taxi A:', loesung: '4 + 2x', mussEnthalten: 'x' },
            { typ: 'term', label: 'Taxi B:', loesung: '10 + 1,5x', mussEnthalten: 'x' }] },
          { auftrag: 'Bestimme, bei welcher Strecke beide Taxis gleich viel kosten. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
            start: '4 + 2x = 10 + 1,5x', zeilen: 4,
            weg: ['4 + 2x = 10 + 1,5x | − 1,5x', '4 + 0,5x = 10 | − 4', '0,5x = 6 | : 0,5', 'x = 12', 'L = {12}'] },
          { auftrag: 'Berechne die Kosten für diese Strecke.', typ: 'zahl', loesung: 28, einheit: '€' },
          { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
            '„Bei 12 km kosten beide Taxis 28 €.“', '„Taxi A kostet 12 €.“', '„`x = 12`“'], richtig: [0] },
          { auftrag: 'Entscheide, welches Taxi für eine Fahrt von 20 km günstiger ist.', typ: 'auswahl1', fest: true,
            optionen: ['Taxi A', 'Taxi B', 'beide gleich'], richtig: [1] }
        ],
        tipps: ['Kosten = Grundgebühr + Preis je km · Strecke. „Gleich viel“ bedeutet: Setze beide Terme gleich.'],
        variante: {
          text: 'Taxi A kostet 5 € Grundgebühr und 2 € je km. Taxi B kostet 8 € Grundgebühr und 1,50 € je km. `x` steht für die Fahrstrecke in km.',
          teile: [
            { auftrag: 'Erstelle für beide Taxis einen Term für die Kosten in €.', typ: 'mehrere', felder: [
              { typ: 'term', label: 'Taxi A:', loesung: '5 + 2x', mussEnthalten: 'x' },
              { typ: 'term', label: 'Taxi B:', loesung: '8 + 1,5x', mussEnthalten: 'x' }] },
            { auftrag: 'Bestimme, bei welcher Strecke beide Taxis gleich viel kosten. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
              start: '5 + 2x = 8 + 1,5x', zeilen: 4,
              weg: ['5 + 2x = 8 + 1,5x | − 1,5x', '5 + 0,5x = 8 | − 5', '0,5x = 3 | : 0,5', 'x = 6', 'L = {6}'] },
            { auftrag: 'Berechne die Kosten für diese Strecke.', typ: 'zahl', loesung: 17, einheit: '€' },
            { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
              '„Bei 6 km kosten beide Taxis 17 €.“', '„Taxi A kostet 6 €.“', '„`x = 6`“'], richtig: [0] },
            { auftrag: 'Entscheide, welches Taxi für eine Fahrt von 10 km günstiger ist.', typ: 'auswahl1', fest: true,
              optionen: ['Taxi A', 'Taxi B', 'beide gleich'], richtig: [1] }
          ] } },

      // S2.3 (ca. 8 min) – Punkt-Eingabe
      { titel: 'Schnittpunkt berechnen', baustein: ['Umformen'],
        auftrag: 'Berechne den Schnittpunkt der Geraden.',
        teile: [
          { auftrag: '`f(x) = 2x + 1` und `g(x) = −x + 7`: Setze die Funktionsterme gleich und bestimme `x`.', typ: 'weg',
            start: '2x + 1 = −x + 7', zeilen: 4,
            weg: ['2x + 1 = −x + 7 | + x', '3x + 1 = 7 | − 1', '3x = 6 | : 3', 'x = 2', 'L = {2}'] },
          { auftrag: 'Gib den Schnittpunkt an.', typ: 'punkt', x: 2, y: 5, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
          { auftrag: '`f(x) = 3x − 4` und `g(x) = x + 4`: Setze die Funktionsterme gleich und bestimme `x`.', typ: 'weg',
            start: '3x − 4 = x + 4', zeilen: 4,
            weg: ['3x − 4 = x + 4 | − x', '2x − 4 = 4 | + 4', '2x = 8 | : 2', 'x = 4', 'L = {4}'] },
          { auftrag: 'Gib den Schnittpunkt an.', typ: 'punkt', x: 4, y: 8, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
          { auftrag: 'Prüfe dein Ergebnis aus d) durch Einsetzen: Berechne `g(4)`.', typ: 'zahl', loesung: 8 }
        ],
        tipps: ['Im Schnittpunkt haben beide Funktionen denselben y-Wert. Den y-Wert berechnest du, indem du `x` in einen Funktionsterm einsetzt.'],
        variante: {
          auftrag: 'Berechne den Schnittpunkt der Geraden.',
          teile: [
            { auftrag: '`f(x) = 3x − 2` und `g(x) = −x + 6`: Setze die Funktionsterme gleich und bestimme `x`.', typ: 'weg',
              start: '3x − 2 = −x + 6', zeilen: 4,
              weg: ['3x − 2 = −x + 6 | + x', '4x − 2 = 6 | + 2', '4x = 8 | : 4', 'x = 2', 'L = {2}'] },
            { auftrag: 'Gib den Schnittpunkt an.', typ: 'punkt', x: 2, y: 4, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
            { auftrag: '`f(x) = 2x + 3` und `g(x) = 4x − 5`: Setze die Funktionsterme gleich und bestimme `x`.', typ: 'weg',
              start: '2x + 3 = 4x − 5', zeilen: 4,
              weg: ['2x + 3 = 4x − 5 | − 2x', '3 = 2x − 5 | + 5', '8 = 2x | : 2', '4 = x', 'L = {4}'] },
            { auftrag: 'Gib den Schnittpunkt an.', typ: 'punkt', x: 4, y: 11, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
            { auftrag: 'Prüfe dein Ergebnis aus d) durch Einsetzen: Berechne `g(4)`.', typ: 'zahl', loesung: 11 }
          ] } },

      // S2.4 (ca. 5 min)
      { titel: 'Wer hat recht?', baustein: ['Prüfen'],
        text: 'Im Regal stehen 5-mal so viele Bücher wie DVDs. `B` steht für die Anzahl der Bücher, `D` für die Anzahl der DVDs. Alva schreibt `B = 5D`. Bjarne schreibt `5B = D`.',
        teile: [
          { auftrag: 'Es gilt `D = 10`. Bestimme `B` mit Alvas Gleichung.', typ: 'zahl', loesung: 50 },
          { auftrag: 'Es gilt `D = 10`. Bestimme `B` mit Bjarnes Gleichung.', typ: 'zahl', loesung: 2 },
          { auftrag: 'Entscheide, wer recht hat.', typ: 'auswahl1', fest: true, optionen: ['Alva', 'Bjarne'], richtig: [0] }
        ],
        tipps: ['Im Regal stehen mehr Bücher als DVDs. Welche Gleichung liefert mehr Bücher?'],
        variante: {
          text: 'Im Garten wachsen 4-mal so viele Tulpen wie Rosen. `T` steht für die Anzahl der Tulpen, `R` für die Anzahl der Rosen. Bjarne schreibt `T = 4R`. Alva schreibt `4T = R`.',
          teile: [
            { auftrag: 'Es gilt `R = 6`. Bestimme `T` mit Bjarnes Gleichung.', typ: 'zahl', loesung: 24 },
            { auftrag: 'Es gilt `R = 6`. Bestimme `T` mit Alvas Gleichung.', typ: 'zahl', loesung: 1.5 },
            { auftrag: 'Entscheide, wer recht hat.', typ: 'auswahl1', fest: true, optionen: ['Alva', 'Bjarne'], richtig: [1] }
          ],
          tipps: ['Im Garten wachsen mehr Tulpen als Rosen. Welche Gleichung liefert mehr Tulpen?'] } },

      // S2.5 (ca. 8 min)
      { titel: 'Rechteck', baustein: ['Situation'],
        text: 'Ein Rechteck ist 5 cm länger als breit. Sein Umfang beträgt 38 cm. `x` steht für die Breite in cm.',
        teile: [
          { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
            optionen: ['`2x + 2(x + 5) = 38`', '`x + (x + 5) = 38`', '`2x + 5 = 38`'], richtig: [0] },
          { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
            start: '2x + 2(x + 5) = 38', zeilen: 5,
            weg: ['2x + 2(x + 5) = 38', '2x + 2x + 10 = 38', '4x + 10 = 38 | − 10', '4x = 28 | : 4', 'x = 7', 'L = {7}'] },
          { auftrag: 'Bestimme die Länge des Rechtecks in cm.', typ: 'zahl', loesung: 12, einheit: 'cm' },
          { auftrag: 'Prüfe am Text: Berechne den Umfang mit Breite und Länge in cm.', typ: 'zahl', loesung: 38, einheit: 'cm' }
        ],
        tipps: ['Umfang = 2 · Länge + 2 · Breite. Die Länge ist `x + 5`.'],
        variante: {
          text: 'Ein Rechteck ist 3 cm länger als breit. Sein Umfang beträgt 30 cm. `x` steht für die Breite in cm.',
          teile: [
            { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
              optionen: ['`2x + 2(x + 3) = 30`', '`x + (x + 3) = 30`', '`2x + 3 = 30`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
              start: '2x + 2(x + 3) = 30', zeilen: 5,
              weg: ['2x + 2(x + 3) = 30', '2x + 2x + 6 = 30', '4x + 6 = 30 | − 6', '4x = 24 | : 4', 'x = 6', 'L = {6}'] },
            { auftrag: 'Bestimme die Länge des Rechtecks in cm.', typ: 'zahl', loesung: 9, einheit: 'cm' },
            { auftrag: 'Prüfe am Text: Berechne den Umfang mit Breite und Länge in cm.', typ: 'zahl', loesung: 30, einheit: 'cm' }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe bzw. je richtige Zeile – ca. 20 min ================= */
    3: [
      // S3.1 (ca. 6 min) – Zeile antippen in einem Text-Lösungsweg
      { titel: 'Bjarnes Altersaufgabe', baustein: ['Prüfen'],
        text: 'Alva ist dreimal so alt wie Bjarne. Zusammen sind sie 48 Jahre alt. Wie alt ist Alva? Bjarne rechnet so:',
        teile: [
          { auftrag: 'Entscheide, in welcher Zeile Bjarnes Fehler steht.', typ: 'zeile', textZeilen: true, richtig: 1,
            zeilen: ['`x` steht für Alvas Alter in Jahren.', 'Bjarnes Alter: `3x`', '`x + 3x = 48`', '`4x = 48`  | : 4', '`x = 12`', 'Antwort: Alva ist 12 Jahre alt.'] },
          { auftrag: 'Entscheide, warum Zeile 2 falsch ist.', typ: 'auswahl1', optionen: [
            '„Alva ist älter. Bjarnes Alter ist ein Drittel von Alvas Alter, nicht das Dreifache.“',
            '„`3x` muss `3 + x` heißen.“',
            '„Die Gleichung muss `x − 3x = 48` heißen.“'], richtig: [0] },
          { auftrag: 'Bestimme, wie alt Alva ist.', typ: 'zahl', loesung: 36, einheit: 'Jahre' },
          { auftrag: 'Prüfe am Text: Gib Bjarnes Alter an und berechne, wie alt beide zusammen sind.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'Bjarnes Alter in Jahren:', loesung: 12 },
            { typ: 'zahl', label: 'zusammen in Jahren:', loesung: 48 }] }
        ],
        tipps: ['Prüfe Bjarnes Antwort am Text: Ist Alva dreimal so alt wie Bjarne?', 'Lass `x` für das Alter der jüngeren Person stehen.'],
        variante: {
          text: 'Bjarne ist 4-mal so alt wie Alva. Zusammen sind sie 50 Jahre alt. Wie alt ist Bjarne? Alva rechnet so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Alvas Fehler steht.', typ: 'zeile', textZeilen: true, richtig: 1,
              zeilen: ['`x` steht für Bjarnes Alter in Jahren.', 'Alvas Alter: `4x`', '`x + 4x = 50`', '`5x = 50`  | : 5', '`x = 10`', 'Antwort: Bjarne ist 10 Jahre alt.'] },
            { auftrag: 'Entscheide, warum Zeile 2 falsch ist.', typ: 'auswahl1', optionen: [
              '„Bjarne ist älter. Alvas Alter ist ein Viertel von Bjarnes Alter, nicht das Vierfache.“',
              '„`4x` muss `4 + x` heißen.“',
              '„Die Gleichung muss `x − 4x = 50` heißen.“'], richtig: [0] },
            { auftrag: 'Bestimme, wie alt Bjarne ist.', typ: 'zahl', loesung: 40, einheit: 'Jahre' },
            { auftrag: 'Prüfe am Text: Gib Alvas Alter an und berechne, wie alt beide zusammen sind.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'Alvas Alter in Jahren:', loesung: 10 },
              { typ: 'zahl', label: 'zusammen in Jahren:', loesung: 50 }] }
          ],
          tipps: ['Prüfe Alvas Antwort am Text: Ist Bjarne viermal so alt wie Alva?', 'Lass `x` für das Alter der jüngeren Person stehen.'] } },

      // S3.2 (ca. 6 min)
      { titel: 'Welche Geschichte passt?', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welche Situationen zur Gleichung `4x + 12 = 2x + 30` passen.', typ: 'auswahlN', optionen: [
            '„Alva hat 4 volle Kartons mit je `x` Büchern und 12 einzelne Bücher. Bjarne hat 2 solche Kartons und 30 einzelne Bücher. Beide haben gleich viele Bücher.“',
            '„Taxi A kostet 12 € Grundgebühr und 4 € je km. Taxi B kostet 30 € Grundgebühr und 2 € je km. Beide Fahrten kosten gleich viel.“',
            '„Alva hat 4 Bücher und 12 Hefte. Bjarne hat 2 Bücher und 30 Hefte.“',
            '„Alva hat 4-mal so viele Bücher wie Bjarne. Zusammen haben sie 42 Bücher.“'], richtig: [0, 1] },
          { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
            start: '4x + 12 = 2x + 30', zeilen: 4,
            weg: ['4x + 12 = 2x + 30 | − 2x', '2x + 12 = 30 | − 12', '2x = 18 | : 2', 'x = 9', 'L = {9}'] },
          { auftrag: 'Entscheide, welcher Antwortsatz zur Bücher-Situation passt.', typ: 'auswahl1', optionen: [
            '„In jedem Karton sind 9 Bücher.“', '„Alva hat 9 Bücher.“', '„`x = 9`“'], richtig: [0] }
        ],
        tipps: ['Achte auf „je“ oder „pro“: Das gehört zum `x`.', '„=“ bedeutet: Beide haben gleich viel oder beide kosten gleich viel.'],
        variante: {
          teile: [
            { auftrag: 'Entscheide, welche Situationen zur Gleichung `3x + 20 = 5x + 8` passen.', typ: 'auswahlN', optionen: [
              '„Alva hat 3 Tüten mit je `x` Murmeln und 20 einzelne Murmeln. Bjarne hat 5 solche Tüten und 8 einzelne Murmeln. Beide haben gleich viele Murmeln.“',
              '„Tarif A kostet 20 € Grundgebühr und 3 € je GB, Tarif B kostet 8 € Grundgebühr und 5 € je GB. Beide kosten gleich viel.“',
              '„Alva hat 3 Murmeln und 20 Steine. Bjarne hat 5 Murmeln und 8 Steine.“',
              '„Alva hat 3-mal so viele Murmeln wie Bjarne. Zusammen haben sie 28 Murmeln.“'], richtig: [0, 1] },
            { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
              start: '3x + 20 = 5x + 8', zeilen: 4,
              weg: ['3x + 20 = 5x + 8 | − 3x', '20 = 2x + 8 | − 8', '12 = 2x | : 2', '6 = x', 'L = {6}'] },
            { auftrag: 'Entscheide, welcher Antwortsatz zur Murmel-Situation passt.', typ: 'auswahl1', optionen: [
              '„In jeder Tüte sind 6 Murmeln.“', '„Alva hat 6 Murmeln.“', '„`x = 6`“'], richtig: [0] }
          ] } },

      // S3.3 (ca. 6 min) – Punkt-Eingabe
      { titel: 'Sparen bis zum Schnittpunkt', baustein: ['Situation'],
        text: 'Alva hat 40 € gespart und spart jede Woche 5 € dazu. Bjarne hat 10 € und spart jede Woche 8 € dazu. `x` steht für die Anzahl der Wochen. Alvas Geld: `f(x) = 5x + 40`; Bjarnes Geld: `g(x) = 8x + 10`.',
        teile: [
          { auftrag: 'Berechne, nach wie vielen Wochen beide gleich viel Geld haben. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
            start: '5x + 40 = 8x + 10', zeilen: 4,
            weg: ['5x + 40 = 8x + 10 | − 5x', '40 = 3x + 10 | − 10', '30 = 3x | : 3', '10 = x', 'L = {10}'] },
          { auftrag: 'Gib den Schnittpunkt der beiden Geraden an.', typ: 'punkt', x: 10, y: 90, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
          { auftrag: 'Entscheide, wer nach 15 Wochen mehr Geld hat.', typ: 'auswahl1', fest: true,
            optionen: ['Alva', 'Bjarne', 'beide gleich viel'], richtig: [1] }
        ],
        tipps: ['„Gleich viel Geld“ bedeutet `f(x) = g(x)`.', 'Der Schnittpunkt hat die Koordinaten (Anzahl der Wochen | Geld in €).'],
        variante: {
          text: 'Alva hat 30 € gespart und spart jede Woche 4 € dazu. Bjarne hat 6 € und spart jede Woche 7 € dazu. `x` steht für die Anzahl der Wochen. Alvas Geld: `f(x) = 4x + 30`; Bjarnes Geld: `g(x) = 7x + 6`.',
          teile: [
            { auftrag: 'Berechne, nach wie vielen Wochen beide gleich viel Geld haben. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.', typ: 'weg',
              start: '4x + 30 = 7x + 6', zeilen: 4,
              weg: ['4x + 30 = 7x + 6 | − 4x', '30 = 3x + 6 | − 6', '24 = 3x | : 3', '8 = x', 'L = {8}'] },
            { auftrag: 'Gib den Schnittpunkt der beiden Geraden an.', typ: 'punkt', x: 8, y: 62, nurX: 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.' },
            { auftrag: 'Entscheide, wer nach 12 Wochen mehr Geld hat.', typ: 'auswahl1', fest: true,
              optionen: ['Alva', 'Bjarne', 'beide gleich viel'], richtig: [1] }
          ] } }
    ]
  },

  // Laut inhalte/M6.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Für alle gleich. Gegeben ist die Gleichung `4x + 6 = 50`.',
    aufgaben: [
      'Erstelle zu der Gleichung eine eigene Textaufgabe mit einer Frage. Gib an, wofür `x` steht. (ca. 8 min)',
      'Bestimme die Lösungsmenge. Stelle den Lösungsweg nach den Schreibregeln dar. (ca. 5 min)',
      'Prüfe dein Ergebnis am Text deiner Aufgabe. Beantworte deine Frage in einem ganzen Satz. (ca. 5 min)',
      'Bjarne hat zu der Gleichung diese Aufgabe erstellt: „Alva kauft 4 Hefte und 6 Stifte. Sie bezahlt 50 €.“ Erkläre, warum seine Aufgabe nicht zur Gleichung passt. (ca. 7 min)'
    ],
    loesungen: ['2.: `4x + 6 = 50 | − 6`; `4x = 44 | : 4`; `x = 11`; `L = {11}`',
      '4.: 6 steht in der Gleichung allein, bei Bjarne sind es 6 Stifte mit unbekanntem Preis; es fehlt die Frage; es ist nicht klar, wofür `x` steht'],
    satzbausteine: [
      '„x steht für …“',
      '„Gesucht ist …“',
      '„Probe am Text: …“',
      '„Antwort: …“',
      '„Bjarnes Aufgabe passt nicht zur Gleichung, weil …“'
    ],
    checkliste: ['Textaufgabe mit Frage', '„x steht für …“ (eine Zahl, keine Sache)', 'Lösungsweg nach den Schreibregeln', 'Probe am Text',
      'Antwortsatz mit Einheit', 'Bjarnes Fehler erklärt', 'ganze Sätze']
  }
});
