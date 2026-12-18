/* M7 – Lineare Ungleichungen. Aufgaben aus inhalte/M7.md (freigegebene Fassung, Stand 15.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.
   Festlegungen der Lehrkraft: Lösungsmenge als L = {x | x < 4}; Zahlengerade mit Klammern (rund = gehört nicht dazu,
   eckig = gehört dazu), Lösungsmenge farbig AUF der Geraden; Umkehren des Zeichens mit ↻ rechts neben der Umformung.

   Neu in M7 (Aufgabentypen aus M5 erweitert):
     typ 'menge'  loesung: '{x | x > 4}' → L = {x | x [Zeichen] [Zahl]} mit Auswahl des Relationszeichens (<; >; ≤; ≥);
                  Doppelungleichung: loesung: '{x | −2 < x ≤ 3}' → zwei Grenzen und zwei Zeichen (S3.2 b)
     typ 'weg'    start mit Relationszeichen ('x + 3 < 8'): Zeichen je Zeile wählen; Knopf „↻“ neben der Umformung,
                  Pflicht bei Multiplikation/Division mit einer negativen Zahl. Musterlösung: '−2x < 4 | : (−2) ↻'.
                  fehler: [{ zeile: 'x < −2', text }] – das Relationszeichen muss mitpassen.
     typ 'zahl'   bedingung: '2x − 1 ≥ 9' → jede Zahl richtig, die die Ungleichung erfüllt (Prüfung durch Einsetzen), loesungText
     typ 'zeile'  wegZeilen: true → Zeilen eines Lösungswegs mit Umformungen antippen, eine Zeile richtig (S3.3 a)
     Bildauswahl  optionen: [{ bild: {...} }, …] (S1.3 a, S3.2 c)
     bild 'zahlengerade' { von, bis, menge: '{x | x < 4}', fett: [4], titel, notiz, alt }
   XP: Stufe 1 = 9 Teilaufgaben + 8 Zeilen = 85 XP, Stufe 2 = 10 + 16 = 130 XP, Stufe 3 = (8 + 2) · 10 = 100 XP.
   Zeitansatz (inhalte/M7.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 27 min, Portfolio ≈ 25 min, Stufe 3 ≈ 18 min.
   Ergänzt (nicht wörtlich in M7.md): Kurztitel der Aufgaben (aus den Überschriften), Feldbeschriftungen, Optionen „ja/nein“,
   Musterlösungen der Varianten S2.2, S2.4 b, S3.1 b (im selben Stil), gezielte Rückmeldung der Variante S2.2 b (analog),
   Antwortoptionen der Variante S2.4 a/c, Bilder der Variante S3.2 c (analog zum Original), „`x` steht für die Anzahl der Bücher“
   in der Variante S2.4, Beschreibungen (alt) der Zahlengeraden. „(mehrere richtig)“ in S1.2 a und S3.2 a ist eine Typangabe:
   Die App zeigt dort „Mehrere Antworten können richtig sein.“ */
(function () {
  // Zahlengerade als Bild (Lösungsmenge farbig auf der Geraden, mit Klammern)
  function zg(menge, von, bis, fett, alt) {
    return { bild: { typ: 'zahlengerade', von: von, bis: bis, menge: menge, fett: fett, alt: alt } };
  }

  TW.modules.push({
    id: 'M7',
    titel: 'Lineare Ungleichungen',

    // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
    einfuehrung: {
      absaetze: [
        'Bjarne denkt sich eine Zahl. Er verdoppelt sie und addiert 3. Das Ergebnis ist kleiner als 11. Welche Zahlen kann er sich gedacht haben?',
        'Für die Zahl schreibst du `x`. Dann gilt `2x + 3 < 11`. Das ist eine **Ungleichung**. Statt „=“ steht ein **Relationszeichen**:',
        { zeilen: ['`<` (kleiner als)', '`>` (größer als)', '`≤` (kleiner oder gleich)', '`≥` (größer oder gleich)'] },
        'Du formst um wie bei Gleichungen:',
        { weg: ['2x + 3 < 11 | − 3', '2x < 8 | : 2', 'x < 4', 'L = {x | x < 4}'] },
        'Die **Lösungsmenge** enthält alle Zahlen, die kleiner als 4 sind. Du liest: „L ist die Menge aller x mit x kleiner als 4.“ Die 4 selbst gehört nicht dazu: `2 · 4 + 3 = 11`, und 11 ist nicht kleiner als 11.',
        'An der **Zahlengeraden** stellst du die Lösungsmenge so dar: Eine runde Klammer bedeutet, die Zahl gehört nicht dazu. Eine eckige Klammer bedeutet, die Zahl gehört dazu.',
        { bild: { typ: 'zahlengerade', von: -1, bis: 7, menge: '{x | x < 4}', fett: [4],
          titel: 'L = {x | x < 4}: alle Zahlen links von 4, die 4 gehört nicht dazu',
          notiz: 'runde Klammer: 4 gehört nicht dazu',
          alt: 'Zahlengerade von −1 bis 7. Die Lösungsmenge liegt als dicker farbiger Strahl auf der Geraden, von 4 nach links mit Pfeilspitze; bei 4 eine runde Klammer.' } },
        '**Achtung:** Multiplizierst oder dividierst du beide Seiten mit einer negativen Zahl, kehrt sich das Relationszeichen um. Es gilt `2 < 5`, aber `−2 > −5`. Deshalb markierst du das Umkehren rechts neben der Umformung:',
        { weg: ['−3x < 12 | : (−3) ↻', 'x > −4', 'L = {x | x > −4}'] },
        'In diesem Modul lernst du, Ungleichungen umzuformen, ihre Lösungsmengen anzugeben und an der Zahlengeraden darzustellen.'
      ],
      videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
    },

    // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung, weg). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
    wissen: [
      { titel: 'Fachbegriffe', bloecke: [
        { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
          ['Ungleichung', 'zwei Terme, verbunden durch `<`, `>`, `≤` oder `≥`', '`2x + 3 < 11`'],
          ['Relationszeichen', '`<` kleiner als; `>` größer als; `≤` kleiner oder gleich (höchstens); `≥` größer oder gleich (mindestens)', '`x ≤ 5`: `x` ist höchstens 5'],
          ['Lösungsmenge', 'alle Zahlen, die die Ungleichung erfüllen', '`L = {x | x < 4}`: alle `x` mit `x` kleiner als 4'],
          ['Zahlengerade', 'Darstellung der Lösungsmenge: runde Klammer = Zahl gehört nicht dazu; eckige Klammer = Zahl gehört dazu', '`x < 4`: runde Klammer bei 4, Pfeil nach links'],
          ['Zeichen umkehren', 'beim Multiplizieren oder Dividieren mit einer negativen Zahl dreht sich das Relationszeichen um', '`−2x < 6 | : (−2) ↻`; `x > −3`']
        ] }
      ] },
      { titel: 'Vorgehen', bloecke: [
        { typ: 'liste', nummeriert: true, punkte: [
          'Umformen wie bei Gleichungen: jede Seite vereinfachen; `x` auf eine Seite; Zahlen auf die andere Seite.',
          'Addieren, Subtrahieren, Multiplizieren und Dividieren mit einer positiven Zahl: Das Zeichen bleibt.',
          'Multiplizieren oder Dividieren mit einer negativen Zahl: Zeichen umkehren und rechts markieren.',
          'Tipp: Bringe die `x` auf die Seite, auf der mehr `x` stehen. Dann musst du nicht durch eine negative Zahl dividieren.',
          'Lösungsmenge angeben, z. B. `L = {x | x ≥ 5}`.',
          'Probe mit einer Zahl aus der Lösungsmenge (Aussage wahr) und einer Zahl außerhalb (Aussage falsch).'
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
        { typ: 'liste', titel: 'Ungleichungen (zusätzlich zu den Schreibregeln für Terme und Gleichungen)', punkte: [
          'Wie bei Gleichungen: eine Ungleichung pro Zeile; Zeichen untereinander; Umformung rechts hinter „|“.',
          'Kehrt sich das Zeichen um, steht rechts neben der Umformung ein runder Pfeil ↻.'
        ] },
        { typ: 'weg', titel: 'Beispiel',
          zeilen: ['5 − 3x ≤ 11 | − 5', '−3x ≤ 6 | : (−3) ↻', 'x ≥ −2', 'L = {x | x ≥ −2}'],
          probe: 'Probe: `x = 0` liegt in L: `5 − 0 = 5 ≤ 11` ist wahr. `x = −3` liegt nicht in L: `5 + 9 = 14 ≤ 11` ist falsch.' }
      ] },
      { titel: 'Typische Fehler', bloecke: [
        { typ: 'fehler', eintraege: [
          { falsch: '`−2x < 4`, also `x < −2`', richtig: '`x > −2`', text: 'durch eine negative Zahl dividiert: Zeichen umkehren' },
          { falsch: '`x + 3 < 8 | − 3`, dann `x > 5`', richtig: '`x < 5`', text: 'beim Subtrahieren bleibt das Zeichen' },
          { falsch: '„`x` ist höchstens 5“: `x < 5`', richtig: '`x ≤ 5`', text: '„höchstens“ schließt die 5 ein' },
          { falsch: '`x < 4`, also `L = {4}`', richtig: '`L = {x | x < 4}`', text: 'L enthält alle Zahlen kleiner als 4, nicht die 4' },
          { falsch: '`x < 4`: eckige Klammer bei 4', richtig: 'runde Klammer bei 4', text: '4 gehört nicht zur Lösungsmenge' }
        ] }
      ] },
      { titel: 'Satzbausteine', bloecke: [
        { typ: 'liste', punkte: [
          '„x ist größer als …“; „x ist höchstens …“; „x ist mindestens …“',
          '„Ich dividiere durch eine negative Zahl, deshalb kehre ich das Zeichen um.“',
          '„Die Lösungsmenge enthält alle Zahlen, die …“',
          '„Probe: … liegt in L und erfüllt die Ungleichung; … liegt nicht in L und erfüllt sie nicht.“'
        ] }
      ] }
    ],

    videos: [],

    // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
    einstieg: [
      { auftrag: 'Entscheide, welche Ungleichung zu „`x` ist höchstens 7“ passt.',
        teile: [{ typ: 'auswahl1', optionen: ['`x ≤ 7`', '`x < 7`', '`x ≥ 7`'], richtig: [0] }] },
      { auftrag: 'Bestimme die Lösungsmenge von `3x + 2 > 14`.', teile: [{ typ: 'menge', loesung: '{x | x > 4}' }] }
    ],

    stufen: {
      /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 20 min ================= */
      1: [
        // S1.1 (ca. 4 min)
        { titel: 'Relationszeichen', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Entscheide, welche Ungleichung zu „`x` ist höchstens 5“ passt.', typ: 'auswahl1',
              optionen: ['`x ≤ 5`', '`x < 5`', '`x ≥ 5`'], richtig: [0] },
            { auftrag: 'Entscheide, welche Ungleichung zu „`x` ist mindestens −2“ passt.', typ: 'auswahl1',
              optionen: ['`x ≥ −2`', '`x > −2`', '`x ≤ −2`'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Satz zu `x > 3` passt.', typ: 'auswahl1',
              optionen: ['„`x` ist größer als 3.“', '„`x` ist mindestens 3.“', '„`x` ist kleiner als 3.“'], richtig: [0] }
          ],
          tipps: ['„höchstens“ heißt kleiner oder gleich. „mindestens“ heißt größer oder gleich.'] },

        // S1.2 (ca. 4 min)
        { titel: 'Zahlen prüfen', baustein: ['Prüfen'],
          teile: [
            { auftrag: 'Entscheide, welche Zahlen die Ungleichung `x + 3 < 8` erfüllen.', typ: 'auswahlN',
              optionen: ['`0`', '`4`', '`−7`', '`5`', '`9`'], richtig: [0, 1, 2] },
            { auftrag: 'Gib eine Zahl an, die die Ungleichung `2x − 1 ≥ 9` erfüllt.', typ: 'zahl',
              bedingung: '2x − 1 ≥ 9', loesung: 5, loesungText: 'zum Beispiel `5` (jede Zahl ab 5)' },
            { auftrag: 'Entscheide, ob `x = 5` die Ungleichung `2x − 1 > 9` erfüllt.', typ: 'auswahl1', fest: true,
              optionen: ['ja', 'nein'], richtig: [1], rueckmeldung: { 0: '2 · 5 − 1 = 9. Ist 9 größer als 9?' } }
          ],
          tipps: ['Setze die Zahl für `x` ein und prüfe, ob die Aussage wahr ist. Bei > und < muss es echt größer oder echt kleiner sein.'] },

        // S1.3 (ca. 5 min) – Bildauswahl mit Zahlengeraden
        { titel: 'Zahlengerade', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Entscheide, welche Zahlengerade zu `x < 2` passt.', typ: 'auswahl1', optionen: [
              zg('{x | x < 2}', -2, 5, [2], 'Zahlengerade: runde Klammer bei 2, Pfeil nach links'),
              zg('{x | x ≤ 2}', -2, 5, [2], 'Zahlengerade: eckige Klammer bei 2, Pfeil nach links'),
              zg('{x | x > 2}', -2, 5, [2], 'Zahlengerade: runde Klammer bei 2, Pfeil nach rechts')], richtig: [0] },
            { auftrag: 'Entscheide, welche Ungleichung zur Zahlengeraden passt.', typ: 'auswahl1',
              bild: zg('{x | x ≥ −1}', -4, 4, [-1], 'Zahlengerade: eckige Klammer bei −1, Pfeil nach rechts').bild,
              optionen: ['`x ≥ −1`', '`x > −1`', '`x ≤ −1`'], richtig: [0] },
            { auftrag: 'Entscheide, welche Lösungsmenge zu `x < 2` gehört.', typ: 'auswahl1',
              optionen: ['`L = {x | x < 2}`', '`L = {2}`', '`L = {x | x ≤ 2}`'], richtig: [0] }
          ],
          tipps: ['Eckige Klammer: Die Zahl gehört dazu (≤ oder ≥). Runde Klammer: Die Zahl gehört nicht dazu (< oder >).'] },

        // S1.4 (ca. 7 min) – Lösungsweg-Eingabe, XP je richtige Zeile
        { titel: 'Einfache Ungleichungen', baustein: ['Umformen'],
          auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
          teile: [
            { auftrag: '`x + 3 < 8`', typ: 'weg', start: 'x + 3 < 8', zeilen: 2,
              weg: ['x + 3 < 8 | − 3', 'x < 5', 'L = {x | x < 5}'],
              fehler: [{ zeile: 'x > 5', text: 'Beim Subtrahieren bleibt das Zeichen gleich.' }] },
            { auftrag: '`2x − 5 ≥ 7`', typ: 'weg', start: '2x − 5 ≥ 7', zeilen: 3,
              weg: ['2x − 5 ≥ 7 | + 5', '2x ≥ 12 | : 2', 'x ≥ 6', 'L = {x | x ≥ 6}'] },
            { auftrag: '`4x + 1 < 13`', typ: 'weg', start: '4x + 1 < 13', zeilen: 3,
              weg: ['4x + 1 < 13 | − 1', '4x < 12 | : 4', 'x < 3', 'L = {x | x < 3}'] }
          ],
          tipps: ['Du formst um wie bei Gleichungen. Addieren, Subtrahieren und Dividieren durch eine positive Zahl ändern das Zeichen nicht.'] }
      ],

      /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 27 min ================= */
      2: [
        // S2.1 (ca. 6 min)
        { titel: 'Warum kehrt sich das Zeichen um?', baustein: ['Sprache'],
          text: 'Es gilt `2 < 5`.',
          teile: [
            { auftrag: 'Berechne `(−1) · 2` und `(−1) · 5`.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: '`(−1) · 2`:', loesung: -2 }, { typ: 'zahl', label: '`(−1) · 5`:', loesung: -5 }] },
            { auftrag: 'Entscheide, welches Zeichen zwischen −2 und −5 gehört.', typ: 'auswahl1',
              optionen: ['`>`', '`<`', '`=`'], richtig: [0] },
            { auftrag: 'Entscheide, welche Regel daraus folgt.', typ: 'auswahl1', optionen: [
              '„Beim Multiplizieren oder Dividieren mit einer negativen Zahl kehrt sich das Relationszeichen um.“',
              '„Beim Subtrahieren einer Zahl kehrt sich das Zeichen um.“',
              '„Das Zeichen kehrt sich nie um.“'], richtig: [0] }
          ],
          tipps: ['Stell dir die Zahlengerade vor: −5 liegt weiter links als −2.'],
          variante: {
            text: 'Es gilt `3 < 4`.',
            teile: [
              { auftrag: 'Berechne `(−2) · 3` und `(−2) · 4`.', typ: 'mehrere', felder: [
                { typ: 'zahl', label: '`(−2) · 3`:', loesung: -6 }, { typ: 'zahl', label: '`(−2) · 4`:', loesung: -8 }] },
              { auftrag: 'Entscheide, welches Zeichen zwischen −6 und −8 gehört.', typ: 'auswahl1',
                optionen: ['`>`', '`<`', '`=`'], richtig: [0] },
              { auftrag: 'Entscheide, welche Regel daraus folgt.', typ: 'auswahl1', optionen: [
                '„Beim Multiplizieren oder Dividieren mit einer negativen Zahl kehrt sich das Relationszeichen um.“',
                '„Beim Subtrahieren einer Zahl kehrt sich das Zeichen um.“',
                '„Das Zeichen kehrt sich nie um.“'], richtig: [0] }
            ] } },

        // S2.2 (ca. 8 min) – Lösungsweg-Eingabe mit Knopf „↻“
        { titel: 'Ungleichungen umformen', baustein: ['Umformen'],
          auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar, gib rechts die Umformung an und markiere, wenn sich das Zeichen umkehrt.',
          teile: [
            { auftrag: '`3x − 4 ≥ 11`', typ: 'weg', start: '3x − 4 ≥ 11', zeilen: 3,
              weg: ['3x − 4 ≥ 11 | + 4', '3x ≥ 15 | : 3', 'x ≥ 5', 'L = {x | x ≥ 5}'] },
            { auftrag: '`−2x + 5 < 9`', typ: 'weg', start: '−2x + 5 < 9', zeilen: 3,
              weg: ['−2x + 5 < 9 | − 5', '−2x < 4 | : (−2) ↻', 'x > −2', 'L = {x | x > −2}'],
              fehler: [{ zeile: 'x < −2', text: 'Du hast durch −2 dividiert. Dann kehrt sich das Zeichen um.' }] },
            // c): Umformung „| : (−4)“ ohne Markierung → „Markiere, dass sich das Zeichen umkehrt.“ (kommt aus der Zeilenprüfung)
            { auftrag: '`1 − 4x ≤ 13`', typ: 'weg', start: '1 − 4x ≤ 13', zeilen: 3,
              weg: ['1 − 4x ≤ 13 | − 1', '−4x ≤ 12 | : (−4) ↻', 'x ≥ −3', 'L = {x | x ≥ −3}'] },
            { auftrag: '`4x + 7 > 6x − 1`', typ: 'weg', start: '4x + 7 > 6x − 1', zeilen: 4,
              weg: ['4x + 7 > 6x − 1 | − 4x', '7 > 2x − 1 | + 1', '8 > 2x | : 2', '4 > x', 'L = {x | x < 4}'] }
          ],
          tipps: ['Dividierst du durch eine negative Zahl, kehrt sich das Zeichen um. Markiere das rechts neben der Umformung. Bei d) kannst du das vermeiden: Bringe die `x` auf die Seite, auf der mehr `x` stehen.'],
          variante: {
            auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar, gib rechts die Umformung an und markiere, wenn sich das Zeichen umkehrt.',
            teile: [
              { auftrag: '`4x − 3 ≥ 9`', typ: 'weg', start: '4x − 3 ≥ 9', zeilen: 3,
                weg: ['4x − 3 ≥ 9 | + 3', '4x ≥ 12 | : 4', 'x ≥ 3', 'L = {x | x ≥ 3}'] },
              { auftrag: '`−3x + 2 < 14`', typ: 'weg', start: '−3x + 2 < 14', zeilen: 3,
                weg: ['−3x + 2 < 14 | − 2', '−3x < 12 | : (−3) ↻', 'x > −4', 'L = {x | x > −4}'],
                fehler: [{ zeile: 'x < −4', text: 'Du hast durch −3 dividiert. Dann kehrt sich das Zeichen um.' }] },
              { auftrag: '`2 − 3x ≤ 14`', typ: 'weg', start: '2 − 3x ≤ 14', zeilen: 3,
                weg: ['2 − 3x ≤ 14 | − 2', '−3x ≤ 12 | : (−3) ↻', 'x ≥ −4', 'L = {x | x ≥ −4}'] },
              { auftrag: '`2x + 11 > 5x − 4`', typ: 'weg', start: '2x + 11 > 5x − 4', zeilen: 4,
                weg: ['2x + 11 > 5x − 4 | − 2x', '11 > 3x − 4 | + 4', '15 > 3x | : 3', '5 > x', 'L = {x | x < 5}'] }
            ] } },

        // S2.3 (ca. 6 min)
        { titel: 'Probe mit zwei Zahlen', baustein: ['Prüfen'],
          text: 'Alva gibt für `−3x + 1 ≤ 10` die Lösungsmenge `L = {x | x ≤ −3}` an.',
          teile: [
            { auftrag: 'Setze `x = 0` ein und berechne die linke Seite.', typ: 'zahl', loesung: 1 },
            { auftrag: 'Entscheide, ob `x = 0` die Ungleichung erfüllt.', typ: 'auswahl1', fest: true, optionen: ['ja', 'nein'], richtig: [0] },
            { auftrag: 'Entscheide, ob Alvas Lösungsmenge stimmt.', typ: 'auswahl1', optionen: [
              'nein, denn 0 erfüllt die Ungleichung, liegt aber nicht in Alvas L', 'ja', 'nein, denn 0 erfüllt die Ungleichung nicht'], richtig: [0] },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: '{x | x ≥ −3}' },
            { auftrag: 'Prüfe dein Ergebnis durch Einsetzen: Berechne die linke Seite für `x = 1` (liegt in L) und für `x = −4` (liegt nicht in L).', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'linke Seite für `x = 1`:', loesung: -2 }, { typ: 'zahl', label: 'linke Seite für `x = −4`:', loesung: 13 }] }
          ],
          tipps: ['Eine Zahl aus der Lösungsmenge muss die Ungleichung erfüllen, eine Zahl außerhalb darf sie nicht erfüllen.'],
          variante: {
            text: 'Bjarne gibt für `−4x + 2 ≤ 14` die Lösungsmenge `L = {x | x ≤ −3}` an.',
            teile: [
              { auftrag: 'Setze `x = 0` ein und berechne die linke Seite.', typ: 'zahl', loesung: 2 },
              { auftrag: 'Entscheide, ob `x = 0` die Ungleichung erfüllt.', typ: 'auswahl1', fest: true, optionen: ['ja', 'nein'], richtig: [0] },
              { auftrag: 'Entscheide, ob Bjarnes Lösungsmenge stimmt.', typ: 'auswahl1', optionen: [
                'nein, denn 0 erfüllt die Ungleichung, liegt aber nicht in Bjarnes L', 'ja', 'nein, denn 0 erfüllt die Ungleichung nicht'], richtig: [0] },
              { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: '{x | x ≥ −3}' },
              { auftrag: 'Prüfe dein Ergebnis durch Einsetzen: Berechne die linke Seite für `x = 1` (liegt in L) und für `x = −4` (liegt nicht in L).', typ: 'mehrere', felder: [
                { typ: 'zahl', label: 'linke Seite für `x = 1`:', loesung: -2 }, { typ: 'zahl', label: 'linke Seite für `x = −4`:', loesung: 18 }] }
            ] } },

        // S2.4 (ca. 7 min)
        { titel: 'Hefte kaufen', baustein: ['Situation'],
          text: 'Bjarne hat 50 €. Ein Heft kostet 4 €. Er will mindestens 14 € übrig behalten. `x` steht für die Anzahl der Hefte.',
          teile: [
            { auftrag: 'Entscheide, welche Ungleichung passt.', typ: 'auswahl1',
              optionen: ['`50 − 4x ≥ 14`', '`50 − 4x ≤ 14`', '`4x − 50 ≥ 14`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar, gib rechts die Umformung an und markiere, wenn sich das Zeichen umkehrt.',
              typ: 'weg', start: '50 − 4x ≥ 14', zeilen: 3,
              weg: ['50 − 4x ≥ 14 | − 50', '−4x ≥ −36 | : (−4) ↻', 'x ≤ 9', 'L = {x | x ≤ 9}'] },
            { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
              '„Bjarne kann höchstens 9 Hefte kaufen.“', '„Bjarne kann mindestens 9 Hefte kaufen.“', '„`x ≤ 9`“'], richtig: [0] }
          ],
          tipps: ['„Mindestens 14 € übrig“ bedeutet: Das Restgeld ist größer oder gleich 14 €.'],
          variante: {
            text: 'Alva hat 40 €. Ein Buch kostet 6 €. Sie will mindestens 10 € übrig behalten. `x` steht für die Anzahl der Bücher.',
            teile: [
              { auftrag: 'Entscheide, welche Ungleichung passt.', typ: 'auswahl1',
                optionen: ['`40 − 6x ≥ 10`', '`40 − 6x ≤ 10`', '`6x − 40 ≥ 10`'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar, gib rechts die Umformung an und markiere, wenn sich das Zeichen umkehrt.',
                typ: 'weg', start: '40 − 6x ≥ 10', zeilen: 3,
                weg: ['40 − 6x ≥ 10 | − 40', '−6x ≥ −30 | : (−6) ↻', 'x ≤ 5', 'L = {x | x ≤ 5}'] },
              { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
                '„Alva kann höchstens 5 Bücher kaufen.“', '„Alva kann mindestens 5 Bücher kaufen.“', '„`x ≤ 5`“'], richtig: [0] }
            ] } }
      ],

      /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe bzw. je richtige Zeile – ca. 18 min ================= */
      3: [
        // S3.1 (ca. 7 min) – Dezimalzahlen in der Lösungsweg-Eingabe
        { titel: 'Lohnt sich die Monatskarte?', baustein: ['Situation'],
          text: 'Eine Einzelfahrt mit dem Bus kostet 2,80 €. Eine Monatskarte kostet 49 €. `x` steht für die Anzahl der Fahrten in einem Monat.',
          teile: [
            { auftrag: 'Entscheide, welche Ungleichung beschreibt, dass die Einzelfahrten zusammen teurer sind als die Monatskarte.', typ: 'auswahl1',
              optionen: ['`2,8x > 49`', '`2,8x < 49`', '`49x > 2,8`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
              typ: 'weg', start: '2,8x > 49', zeilen: 2,
              weg: ['2,8x > 49 | : 2,8', 'x > 17,5', 'L = {x | x > 17,5}'] },
            { auftrag: 'Bestimme, ab wie vielen Fahrten sich die Monatskarte lohnt.', typ: 'zahl', loesung: 18 }
          ],
          tipps: ['Die Monatskarte lohnt sich, wenn die Einzelfahrten zusammen mehr kosten als die Monatskarte.', 'Die Anzahl der Fahrten ist eine ganze Zahl.'],
          variante: {
            text: 'Eine Einzelfahrt mit dem Bus kostet 3,20 €. Eine Monatskarte kostet 60 €. `x` steht für die Anzahl der Fahrten in einem Monat.',
            teile: [
              { auftrag: 'Entscheide, welche Ungleichung beschreibt, dass die Einzelfahrten zusammen teurer sind als die Monatskarte.', typ: 'auswahl1',
                optionen: ['`3,2x > 60`', '`3,2x < 60`', '`60x > 3,2`'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
                typ: 'weg', start: '3,2x > 60', zeilen: 2,
                weg: ['3,2x > 60 | : 3,2', 'x > 18,75', 'L = {x | x > 18,75}'] },
              { auftrag: 'Bestimme, ab wie vielen Fahrten sich die Monatskarte lohnt.', typ: 'zahl', loesung: 19 }
            ] } },

        // S3.2 (ca. 6 min) – Doppelungleichung: Lösungsmenge mit zwei Grenzen und zwei Zeichen, Bildauswahl
        { titel: 'Doppelungleichung', baustein: ['Umformen'],
          text: '`−1 < 2x + 3 ≤ 9`',
          teile: [
            { auftrag: 'Entscheide, welche Zahlen die Doppelungleichung erfüllen.', typ: 'auswahlN',
              optionen: ['`−2`', '`−1`', '`0`', '`3`', '`4`'], richtig: [1, 2, 3] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: '{x | −2 < x ≤ 3}' },
            { auftrag: 'Entscheide, welche Zahlengerade passt.', typ: 'auswahl1', optionen: [
              zg('{x | −2 < x ≤ 3}', -4, 5, [-2, 3], 'Zahlengerade: runde Klammer bei −2, eckige Klammer bei 3, Strecke dazwischen'),
              zg('{x | −2 ≤ x < 3}', -4, 5, [-2, 3], 'Zahlengerade: eckige Klammer bei −2, runde Klammer bei 3, Strecke dazwischen'),
              zg('{x | x > −2}', -4, 5, [-2, 3], 'Zahlengerade: runde Klammer bei −2, Pfeil nach rechts')], richtig: [0] }
          ],
          tipps: ['Forme alle drei Teile gleichzeitig um: Subtrahiere überall 3.', 'Dividiere dann überall durch 2.'],
          variante: {
            text: '`−3 ≤ 3x − 6 < 6`',
            teile: [
              { auftrag: 'Entscheide, welche Zahlen die Doppelungleichung erfüllen.', typ: 'auswahlN',
                optionen: ['`0`', '`1`', '`3`', '`4`'], richtig: [1, 2] },
              { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: '{x | 1 ≤ x < 4}' },
              { auftrag: 'Entscheide, welche Zahlengerade passt.', typ: 'auswahl1', optionen: [
                zg('{x | 1 ≤ x < 4}', -2, 6, [1, 4], 'Zahlengerade: eckige Klammer bei 1, runde Klammer bei 4, Strecke dazwischen'),
                zg('{x | 1 < x ≤ 4}', -2, 6, [1, 4], 'Zahlengerade: runde Klammer bei 1, eckige Klammer bei 4, Strecke dazwischen'),
                zg('{x | x ≥ 1}', -2, 6, [1, 4], 'Zahlengerade: eckige Klammer bei 1, Pfeil nach rechts')], richtig: [0] }
            ] } },

        // S3.3 (ca. 5 min) – Zeile antippen
        { titel: 'Bjarnes Fehler', baustein: ['Prüfen'],
          text: 'Bjarne rechnet so:',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile', wegZeilen: true,
              zeilen: ['4 − 2x > 10 | − 4', '−2x > 6 | : (−2)', 'x > −3', 'L = {x | x > −3}'], richtig: 2 },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: '{x | x < −3}' },
            { auftrag: 'Prüfe dein Ergebnis mit `x = −4`: Berechne die linke Seite.', typ: 'zahl', loesung: 12 }
          ],
          tipps: ['Prüfe Bjarnes Ergebnis mit `x = 0`.', 'Durch welche Zahl wurde in Zeile 2 dividiert?'],
          variante: {
            text: 'Bjarne rechnet so:',
            teile: [
              { auftrag: 'Entscheide, in welcher Zeile Bjarnes erster Fehler steht.', typ: 'zeile', wegZeilen: true,
                zeilen: ['6 − 3x ≥ 12 | − 6', '−3x ≥ 6 | : (−3)', 'x ≥ −2', 'L = {x | x ≥ −2}'], richtig: 2 },
              { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: '{x | x ≤ −2}' },
              { auftrag: 'Prüfe dein Ergebnis mit `x = −3`: Berechne die linke Seite.', typ: 'zahl', loesung: 15 }
            ] } }
      ]
    },

    // Laut inhalte/M7.md keine Reserve-Aufgaben.
    reserve: [],

    // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
    portfolio: {
      zeit: 'ca. 25 min',
      einleitung: '',
      aufgaben: [
        'Wähle zwei Zahlen a und b mit a < b. Berechne (−2) · a und (−2) · b. Stelle alle vier Zahlen an einer Zahlengeraden dar und vergleiche. (ca. 6 min)',
        'Untersuche auf dieselbe Weise ein zweites Zahlenpaar, bei dem mindestens eine Zahl negativ ist. (ca. 5 min)',
        'Begründe mithilfe deiner beiden Beispiele, warum sich das Relationszeichen beim Multiplizieren mit einer negativen Zahl umkehrt. Verwende die Fachbegriffe Relationszeichen, größer und kleiner. (ca. 8 min)',
        'Bestimme die Lösungsmenge von 7 − 3x > 1. Stelle den Lösungsweg nach den Schreibregeln dar, markiere das Umkehren des Zeichens und stelle die Lösungsmenge an einer Zahlengeraden dar. (ca. 6 min)'
      ],
      loesungen: ['4.: `7 − 3x > 1 | − 7`; `−3x > −6 | : (−3) ↻`; `x < 2`; `L = {x | x < 2}`; runde Klammer bei 2, Pfeil nach links'],
      satzbausteine: [
        '„Es gilt … < …, aber nach dem Multiplizieren mit −2 gilt … > …“',
        '„An der Zahlengeraden sieht man, dass …“',
        '„Das Relationszeichen kehrt sich um, weil …“'
      ],
      checkliste: ['zwei Zahlenbeispiele, eins mit einer negativen Zahl', 'Zahlen an der Zahlengeraden',
        'Begründung mit Relationszeichen, größer und kleiner', 'Lösungsweg nach den Schreibregeln mit markiertem Umkehren (↻)',
        'Lösungsmenge an der Zahlengeraden mit runder Klammer', 'ganze Sätze']
    }
  });
})();
