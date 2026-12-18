/* M8 – Bruchgleichungen. Aufgaben aus inhalte/M8.md (freigegebene Fassung, Stand 15.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt; Brüche a/b und (Term)/(Term)
   erscheinen mit Bruchstrich.
   Festlegungen der Lehrkraft: Definitionsmenge als D = ℝ \ {0} bzw. D = ℝ \ {0; 2}, steht über dem Lösungsweg; Nenner mit
   mehreren Gliedern in der Umformung in Klammern („| · (x − 2)“), Hauptnenner als Produkt („| · x · (x − 2)“); liegt die
   berechnete Zahl nicht in D, ist L = { }. Über-Kreuz-Multiplizieren kommt bewusst nicht vor (Entscheidung Lehrkraft,
   15.12.2026: verwirrend; Texte in Vorgehen, S2.1-Tipp und S2.4-Tipp entsprechend gekürzt).

   Neu in M8:
     bruch: true          Modul mit Bruchgleichungen: Tastatur mit Bruchstrich „/“ und „;“, Umformungen mit x erlaubt
     typ 'dmenge'         Definitionsmenge D = ℝ \ { … }: loesung: [0, 1] (Reihenfolge egal, mehrere Zahlen mit „;“),
                          fehler: [{ menge: [3], text }] (gezielte Rückmeldung)
     typ 'weg' mit D      D: [0, 1] – steht fest über der Eingabe; jede Zeile muss dieselbe Lösungsmenge innerhalb von D
                          haben. Umformungen „| · x“, „| · (x − 2)“, „| · x · (x − 2)“, „| · 7x“. „| · x − 2“ → Rückmeldung
                          „Setze den Nenner in Klammern: | · (x − 2).“ (kommt aus der Zeilenprüfung, S1.3 b und c)
     typ 'menge' mit D    D: [2] – gibt jemand eine Zahl an, die nicht in D liegt, kommt ein Hinweis (S2.3 d)
     typ 'zahl'           nimmt Dezimalzahl oder Bruch an (S3.2 c: 0,75 oder 3/4)
     Lösungsweg-Zeilen    'D = ℝ \\ {0}' als erste Zeile eines angezeigten Lösungswegs steht über dem Weg
   XP: Stufe 1 = 9 Teilaufgaben + 13 Zeilen = 110 XP, Stufe 2 = 13 + 22 = 175 XP, Stufe 3 = (7 + 6) · 10 = 130 XP.
   Zeitansatz (inhalte/M8.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 34 min, Portfolio ≈ 25 min, Stufe 3 ≈ 18 min.
   Nachträglich mit der Lehrkraft abgestimmt (15.12.2026): S2.4 a) „Was vergleicht der Anteil?“, neue S2.5 (Verhältnis Teil : Teil),
   S3.2 gestuft (neue b: Gleichung nach dem Multiplizieren mit 4x).
   Ergänzt (nicht wörtlich in M8.md): Kurztitel der Aufgaben (aus den Überschriften), Optionen „ja/nein“ in fester Reihenfolge,
   Hinweis „Mehrere Zahlen trennst du mit ;“ bei der D-Eingabe, Musterlösungen der Varianten S2.2, S2.4 b, S3.1 (im selben
   Stil), gezielte Rückmeldung der Variante S2.2 a (analog), falsche Antwortoptionen der Varianten S2.3 c und S2.4 a/c
   (analog zum Original), „`x` steht für die Anzahl aller Kinder des Vereins“ in der Variante S2.4, D im Text der Variante
   S3.3, Lösungstext S3.2 c „0,75 (auch 3/4)“. „(Die Definitionsmenge steht dabei.)“ bei S1.3/S2.2 ist umgesetzt, indem
   D fest über der Lösungsweg-Eingabe steht. */
(function () {
  var AUFTRAG_WEG = 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.';

  TW.modules.push({
    id: 'M8',
    titel: 'Bruchgleichungen',
    bruch: true,

    // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
    einfuehrung: {
      absaetze: [
        'Bjarne verteilt 24 Sticker gleichmäßig an eine Gruppe. Jedes Kind bekommt 6 Sticker. Wie viele Kinder sind in der Gruppe?',
        'Die Anzahl der Kinder wird mit `x` bezeichnet. Dann gilt `24/x = 6`. Die Variable steht im **Nenner**. Eine solche Gleichung heißt **Bruchgleichung**.',
        'Durch 0 darf man nicht dividieren. Für `x` darfst du also nicht 0 einsetzen. Die Zahlen, die du einsetzen darfst, bilden die **Definitionsmenge** D. Du schreibst `D = ℝ \\ {0}` und liest: „D ist ℝ ohne 0.“',
        'Dann multiplizierst du beide Seiten mit dem Nenner. Der Bruch verschwindet, und du formst die Gleichung wie bekannt weiter um:',
        { weg: ['D = ℝ \\ {0}', '24/x = 6 | · x', '24 = 6x | : 6', '4 = x', 'L = {4}'] },
        'Die 4 ist Teil der Definitionsmenge. In der Gruppe sind 4 Kinder.',
        'Stehen auf beiden Seiten Brüche, multiplizierst du mit dem Produkt der Nenner, dem **Hauptnenner**. Jeder Nenner kürzt sich dann weg:',
        { weg: ['D = ℝ \\ {0; −2}', '3/x = 5/(x + 2) | · x · (x + 2)', '3(x + 2) = 5x', '3x + 6 = 5x | − 3x', '6 = 2x | : 2', '3 = x', 'L = {3}'] },
        '**Achtung:** Liegt die berechnete Zahl nicht in D, ist sie keine Lösung. Dann gilt `L = { }`.',
        'In diesem Modul lernst du, Bruchgleichungen mit einem Bruch und mit Brüchen auf beiden Seiten umzuformen und die Lösung mit der Definitionsmenge zu prüfen.'
      ],
      videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
    },

    // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung, weg). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
    wissen: [
      { titel: 'Fachbegriffe', bloecke: [
        { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
          ['Bruchgleichung', 'Gleichung, bei der `x` im Nenner steht', '`24/x = 6`'],
          ['Zähler; Nenner', 'Zahl oder Term über bzw. unter dem Bruchstrich', '`5/(x + 2)`: Zähler 5; Nenner `x + 2`'],
          ['Definitionsmenge D', 'alle Zahlen, die du für `x` einsetzen darfst; kein Nenner darf 0 werden', '`5/(x + 2)`: `D = ℝ \\ {−2}`'],
          ['Hauptnenner', 'Term, durch den jeder Nenner teilbar ist; hier meist das Produkt der Nenner', '`3/x` und `5/(x + 2)`: `x · (x + 2)`'],
          ['Verhältnisgleichung', 'zwei gleiche Verhältnisse oder Anteile', '`12/x = 3/7`']
        ] }
      ] },
      { titel: 'Vorgehen', bloecke: [
        { typ: 'liste', nummeriert: true, punkte: [
          'Definitionsmenge bestimmen: Für welche Zahl wird ein Nenner 0? Diese Zahl ausschließen.',
          'Beide Seiten mit dem Nenner multiplizieren; bei Brüchen auf beiden Seiten mit dem Hauptnenner. Die Nenner kürzen sich weg.',
          'Weiter umformen wie bei linearen Gleichungen.',
          'Prüfen, ob die Lösung in D liegt. Liegt sie nicht in D: `L = { }`.',
          'Lösungsmenge angeben und Probe durch Einsetzen.'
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
        { typ: 'liste', titel: 'Bruchgleichungen (zusätzlich zu den Schreibregeln für Terme und Gleichungen)', punkte: [
          'Wie bei Gleichungen: eine Gleichung pro Zeile; „=“ untereinander; Umformung rechts hinter „|“.',
          'Die Definitionsmenge steht über dem Lösungsweg.',
          'Hat der Nenner mehrere Glieder, steht er in der Umformung in Klammern: `| · (x − 1)`.'
        ] },
        { typ: 'weg', titel: 'Beispiel',
          zeilen: ['D = ℝ \\ {0; 1}', '6/(x − 1) = 4/x | · x · (x − 1)', '6x = 4(x − 1)', '6x = 4x − 4 | − 4x', '2x = −4 | : 2', 'x = −2', 'L = {−2}'],
          probe: 'Probe: −2 liegt in D. Links: `6/(−3) = −2`. Rechts: `4/(−2) = −2`. Beide Seiten sind gleich.' }
      ] },
      { titel: 'Typische Fehler', bloecke: [
        { typ: 'fehler', eintraege: [
          { falsch: '`12/x = 3 | · x`, dann `12 = 3`', richtig: '`12 = 3x`', text: 'beide Seiten mit `x` multiplizieren' },
          { falsch: '`5/(x + 2) = 1 | · x + 2`', richtig: '`| · (x + 2)`', text: 'Nenner mit mehreren Gliedern in Klammern' },
          { falsch: '`5/(x + 2)`: `D = ℝ \\ {2}`', richtig: '`D = ℝ \\ {−2}`', text: '`−2 + 2 = 0`' },
          { falsch: '`D = ℝ \\ {2}`, Rechnung ergibt `x = 2`, also `L = {2}`', richtig: '`L = { }`', text: '2 liegt nicht in D' },
          { falsch: '`4/x = 3/(x − 1) | · x · (x − 1)`, dann `4x = 3(x − 1)`', richtig: '`4(x − 1) = 3x`', text: 'links kürzt sich `x` weg, übrig bleibt `(x − 1)`' }
        ] }
      ] },
      { titel: 'Satzbausteine', bloecke: [
        { typ: 'liste', punkte: [
          '„Der Nenner darf nicht 0 sein, deshalb …“',
          '„Ich multipliziere beide Seiten mit …“',
          '„Die Zahl liegt (nicht) in der Definitionsmenge.“',
          '„Probe: Links ergibt sich …, rechts …“'
        ] }
      ] }
    ],

    videos: [],

    // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
    einstieg: [
      { auftrag: 'Bestimme die Definitionsmenge von `6/(x − 3) = 2`.', teile: [{ typ: 'dmenge', loesung: [3] }] },
      { auftrag: 'Bestimme die Lösungsmenge von `20/x = 4`.', teile: [{ typ: 'menge', loesung: 5 }] }
    ],

    stufen: {
      /* ================= Stufe 1 (Grundlagen: Bruch auf einer Seite) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 20 min ================= */
      1: [
        // S1.1 (ca. 4 min)
        { titel: 'Bruchgleichungen erkennen', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Entscheide, welche Gleichung eine Bruchgleichung ist.', typ: 'auswahl1',
              optionen: ['`12/x = 4`', '`x/3 = 4`', '`3x + 1 = 7`'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Term in `8/(x + 1) = 2` der Nenner ist.', typ: 'auswahl1',
              optionen: ['`x + 1`', '`8`', '`2`'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Satz zu `15/x = 3` passt.', typ: 'auswahl1',
              optionen: ['„15 geteilt durch eine Zahl ergibt 3.“', '„Eine Zahl geteilt durch 15 ergibt 3.“', '„15 mal eine Zahl ergibt 3.“'], richtig: [0] }
          ],
          tipps: ['Bei einer Bruchgleichung steht `x` im Nenner, also unter dem Bruchstrich.'] },

        // S1.2 (ca. 5 min) – Auswahl und Definitionsmenge
        { titel: 'Definitionsmenge', baustein: ['Prüfen'],
          teile: [
            { auftrag: 'Entscheide, welche Zahl du in `6/x = 2` nicht für `x` einsetzen darfst.', typ: 'auswahl1',
              optionen: ['`0`', '`2`', '`6`'], richtig: [0] },
            { auftrag: 'Bestimme die Definitionsmenge von `4/(x − 5) = 1`.', typ: 'dmenge', loesung: [5] },
            { auftrag: 'Bestimme die Definitionsmenge von `9/(x + 3) = 3`.', typ: 'dmenge', loesung: [-3],
              fehler: [{ menge: [3], text: 'Setze 3 ein: 3 + 3 = 6. Für welche Zahl wird x + 3 null?' }] }
          ],
          tipps: ['Durch 0 darf man nicht dividieren. Suche die Zahl, für die der Nenner 0 wird.'] },

        // S1.3 (ca. 8 min) – Lösungsweg-Eingabe, D steht fest darüber, XP je richtige Zeile
        { titel: 'Bruch auf einer Seite', baustein: ['Umformen'],
          auftrag: AUFTRAG_WEG,
          teile: [
            { auftrag: '`18/x = 6`', typ: 'weg', start: '18/x = 6', D: [0], zeilen: 3,
              weg: ['18/x = 6 | · x', '18 = 6x | : 6', '3 = x', 'L = {3}'],
              fehler: [{ zeile: '18 = 6', text: 'Du hast nur die linke Seite mit x multipliziert. Multipliziere beide Seiten.' }] },
            // b) Umformung „| · x − 2“ → „Setze den Nenner in Klammern: | · (x − 2).“ (kommt aus der Zeilenprüfung)
            { auftrag: '`10/(x − 2) = 5`', typ: 'weg', start: '10/(x − 2) = 5', D: [2], zeilen: 5,
              weg: ['10/(x − 2) = 5 | · (x − 2)', '10 = 5(x − 2)', '10 = 5x − 10 | + 10', '20 = 5x | : 5', '4 = x', 'L = {4}'] },
            { auftrag: '`12/(x + 1) = 4`', typ: 'weg', start: '12/(x + 1) = 4', D: [-1], zeilen: 5,
              weg: ['12/(x + 1) = 4 | · (x + 1)', '12 = 4(x + 1)', '12 = 4x + 4 | − 4', '8 = 4x | : 4', '2 = x', 'L = {2}'] }
          ],
          tipps: ['Multipliziere beide Seiten mit dem Nenner. Hat der Nenner mehrere Glieder, setze ihn in Klammern, z. B. `| · (x + 7)`.'] },

        // S1.4 (ca. 3 min)
        { titel: 'Alvas Lösung prüfen', baustein: ['Prüfen'],
          text: 'Alva rechnet so:',
          anzeigeWeg: ['24/(x + 2) = 4 | · x + 2', '24 = 4x + 2 | − 2', '22 = 4x | : 4', '5,5 = x'],
          teile: [
            { auftrag: 'Setze `x = 5,5` in die linke Seite ein und berechne.', typ: 'zahl', loesung: 3.2 },
            { auftrag: 'Entscheide, ob Alvas Lösung stimmt.', typ: 'auswahl1', fest: true, optionen: ['ja', 'nein'], richtig: [1] },
            { auftrag: 'Entscheide, welchen Fehler Alva gemacht hat.', typ: 'auswahl1', optionen: [
              '„Sie hat den Nenner nicht in Klammern gesetzt.“', '„Sie hat nur eine Seite multipliziert.“', '„Sie hat durch 0 dividiert.“'], richtig: [0] }
          ],
          tipps: ['Ist die Lösung richtig, ergibt die linke Seite genau 4.'] }
      ],

      /* ================= Stufe 2 (Mindestniveau: Brüche auf beiden Seiten) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 34 min ================= */
      2: [
        // S2.1 (ca. 5 min)
        { titel: 'Mit dem Hauptnenner multiplizieren', baustein: ['Sprache'],
          text: '`4/x = 3/(x − 1)`',
          teile: [
            { auftrag: 'Bestimme die Definitionsmenge.', typ: 'dmenge', loesung: [0, 1] },
            { auftrag: 'Entscheide, mit welchem Term du beide Seiten multiplizierst, damit beide Nenner wegfallen.', typ: 'auswahl1',
              optionen: ['`x · (x − 1)`', '`x + (x − 1)`', '`x`'], richtig: [0] },
            { auftrag: 'Entscheide, welche Gleichung nach dem Multiplizieren entsteht.', typ: 'auswahl1',
              optionen: ['`4(x − 1) = 3x`', '`4x = 3(x − 1)`', '`4 = 3`'], richtig: [0] }
          ],
          tipps: ['Multiplizierst du mit `x · (x − 1)`, kürzt sich im linken Bruch `x` weg und im rechten Bruch `x − 1`. Übrig bleibt jeweils der andere Faktor.'],
          variante: {
            text: '`5/x = 2/(x + 3)`',
            teile: [
              { auftrag: 'Bestimme die Definitionsmenge.', typ: 'dmenge', loesung: [0, -3] },
              { auftrag: 'Entscheide, mit welchem Term du beide Seiten multiplizierst, damit beide Nenner wegfallen.', typ: 'auswahl1',
                optionen: ['`x · (x + 3)`', '`x + (x + 3)`', '`x + 3`'], richtig: [0] },
              { auftrag: 'Entscheide, welche Gleichung nach dem Multiplizieren entsteht.', typ: 'auswahl1',
                optionen: ['`5(x + 3) = 2x`', '`5x = 2(x + 3)`', '`5 = 2`'], richtig: [0] }
            ] } },

        // S2.2 (ca. 10 min) – Lösungsweg-Eingabe
        { titel: 'Brüche auf beiden Seiten', baustein: ['Umformen'],
          auftrag: AUFTRAG_WEG,
          teile: [
            { auftrag: '`5/x = 4/(x − 1)`', typ: 'weg', start: '5/x = 4/(x − 1)', D: [0, 1], zeilen: 5,
              weg: ['5/x = 4/(x − 1) | · x · (x − 1)', '5(x − 1) = 4x', '5x − 5 = 4x | − 4x', 'x − 5 = 0 | + 5', 'x = 5', 'L = {5}'],
              fehler: [{ zeile: '5x = 4(x − 1)', text: 'Im linken Bruch kürzt sich x weg. Übrig bleibt der Faktor (x − 1).' }] },
            { auftrag: '`6/(x + 2) = 3/x`', typ: 'weg', start: '6/(x + 2) = 3/x', D: [-2, 0], zeilen: 5,
              weg: ['6/(x + 2) = 3/x | · x · (x + 2)', '6x = 3(x + 2)', '6x = 3x + 6 | − 3x', '3x = 6 | : 3', 'x = 2', 'L = {2}'] },
            { auftrag: '`5/(x − 3) = 2/(x + 3)`', typ: 'weg', start: '5/(x − 3) = 2/(x + 3)', D: [3, -3], zeilen: 6,
              weg: ['5/(x − 3) = 2/(x + 3) | · (x − 3) · (x + 3)', '5(x + 3) = 2(x − 3)', '5x + 15 = 2x − 6 | − 2x', '3x + 15 = −6 | − 15', '3x = −21 | : 3', 'x = −7', 'L = {−7}'] }
          ],
          tipps: ['Multipliziere beide Seiten mit dem Produkt der beiden Nenner. Dann multiplizierst du die Klammern aus und formst weiter um wie in M5.'],
          variante: {
            auftrag: AUFTRAG_WEG,
            teile: [
              { auftrag: '`6/x = 4/(x − 1)`', typ: 'weg', start: '6/x = 4/(x − 1)', D: [0, 1], zeilen: 6,
                weg: ['6/x = 4/(x − 1) | · x · (x − 1)', '6(x − 1) = 4x', '6x − 6 = 4x | − 4x', '2x − 6 = 0 | + 6', '2x = 6 | : 2', 'x = 3', 'L = {3}'],
                fehler: [{ zeile: '6x = 4(x − 1)', text: 'Im linken Bruch kürzt sich x weg. Übrig bleibt der Faktor (x − 1).' }] },
              { auftrag: '`8/(x + 3) = 4/x`', typ: 'weg', start: '8/(x + 3) = 4/x', D: [-3, 0], zeilen: 5,
                weg: ['8/(x + 3) = 4/x | · x · (x + 3)', '8x = 4(x + 3)', '8x = 4x + 12 | − 4x', '4x = 12 | : 4', 'x = 3', 'L = {3}'] },
              { auftrag: '`3/(x − 2) = 1/(x + 2)`', typ: 'weg', start: '3/(x − 2) = 1/(x + 2)', D: [2, -2], zeilen: 6,
                weg: ['3/(x − 2) = 1/(x + 2) | · (x − 2) · (x + 2)', '3(x + 2) = x − 2', '3x + 6 = x − 2 | − x', '2x + 6 = −2 | − 6', '2x = −8 | : 2', 'x = −4', 'L = {−4}'] }
            ] } },

        // S2.3 (ca. 6 min) – Definitionsmenge, Zahl, Auswahl und Lösungsmenge
        { titel: 'Liegt die Lösung in D?', baustein: ['Prüfen'],
          text: 'Bjarne rechnet so:',
          anzeigeWeg: ['x/(x − 2) = 2/(x − 2) | · (x − 2)', 'x = 2', 'L = {2}'],
          teile: [
            { auftrag: 'Bestimme die Definitionsmenge.', typ: 'dmenge', loesung: [2] },
            { auftrag: 'Berechne den Nenner `x − 2` für `x = 2`.', typ: 'zahl', loesung: 0 },
            { auftrag: 'Entscheide, ob Bjarnes Lösungsmenge stimmt.', typ: 'auswahl1', optionen: [
              'nein, denn 2 liegt nicht in D', 'ja', 'nein, denn Bjarne hat falsch umgeformt'], richtig: [0] },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: 'keine', D: [2] }
          ],
          tipps: ['Liegt die berechnete Zahl nicht in der Definitionsmenge, ist sie keine Lösung.'],
          variante: {
            text: 'Alva rechnet so:',
            anzeigeWeg: ['x/(x + 1) = −1/(x + 1) | · (x + 1)', 'x = −1', 'L = {−1}'],
            teile: [
              { auftrag: 'Bestimme die Definitionsmenge.', typ: 'dmenge', loesung: [-1] },
              { auftrag: 'Berechne den Nenner `x + 1` für `x = −1`.', typ: 'zahl', loesung: 0 },
              { auftrag: 'Entscheide, ob Alvas Lösungsmenge stimmt.', typ: 'auswahl1', optionen: [
                'nein, denn −1 liegt nicht in D', 'ja', 'nein, denn Alva hat falsch umgeformt'], richtig: [0] },
              { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: 'keine', D: [-1] }
            ] } },

        // S2.4 (ca. 6 min)
        { titel: 'Mädchen in Alvas Klasse', baustein: ['Situation'],
          text: 'In Alvas Klasse sind 12 Mädchen. Der Anteil der Mädchen an allen Kindern der Klasse ist `3/7`. `x` steht für die Anzahl aller Kinder der Klasse.',
          teile: [
            { auftrag: 'Entscheide, was der Anteil `3/7` miteinander vergleicht.', typ: 'auswahl1', optionen: [
              'die Anzahl der Mädchen mit der Anzahl aller Kinder', 'die Anzahl der Mädchen mit der Anzahl der Jungen', '3 Mädchen mit 7 Kindern'], richtig: [0] },
            { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
              optionen: ['`12/x = 3/7`', '`x/12 = 3/7`', '`12/7 = 3/x`'], richtig: [0] },
            { auftrag: AUFTRAG_WEG, typ: 'weg', start: '12/x = 3/7', D: [0], zeilen: 3,
              weg: ['12/x = 3/7 | · 7x', '84 = 3x | : 3', '28 = x', 'L = {28}'] },
            { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
              '„In Alvas Klasse sind 28 Kinder.“', '„In Alvas Klasse sind 28 Mädchen.“', '„`x = 28`“'], richtig: [0] }
          ],
          tipps: ['Anteil = Teil : Ganzes. Der Hauptnenner von `x` und 7 ist `7x`.'],
          variante: {
            text: 'In Bjarnes Sportverein sind 18 Kinder im Schwimmkurs. Ihr Anteil an allen Kindern des Vereins ist `2/5`. `x` steht für die Anzahl aller Kinder des Vereins.',
            teile: [
              { auftrag: 'Entscheide, was der Anteil `2/5` miteinander vergleicht.', typ: 'auswahl1', optionen: [
                'die Anzahl der Kinder im Schwimmkurs mit der Anzahl aller Kinder im Verein',
                'die Anzahl der Kinder im Schwimmkurs mit der Anzahl der anderen Kinder im Verein', '2 Kinder mit 5 Kindern'], richtig: [0] },
              { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
                optionen: ['`18/x = 2/5`', '`x/18 = 2/5`', '`18/5 = 2/x`'], richtig: [0] },
              { auftrag: AUFTRAG_WEG, typ: 'weg', start: '18/x = 2/5', D: [0], zeilen: 3,
                weg: ['18/x = 2/5 | · 5x', '90 = 2x | : 2', '45 = x', 'L = {45}'] },
              { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
                '„Im Verein sind 45 Kinder.“', '„Im Schwimmkurs sind 45 Kinder.“', '„`x = 45`“'], richtig: [0] }
            ] } },

        // S2.5 (ca. 7 min, Lösungsweg-Eingabe in c) – Verhältnis Teil : Teil (Gegenstück zum Anteil Teil : Ganzes in S2.4)
        { titel: 'Farbe mischen', baustein: ['Situation'],
          text: 'Bjarne mischt grüne Farbe aus blauer und gelber Farbe im Verhältnis 2 : 5 (blau : gelb). Er hat 150 ml blaue Farbe. `x` steht für die Menge der gelben Farbe in ml.',
          teile: [
            { auftrag: 'Entscheide, was das Verhältnis 2 : 5 miteinander vergleicht.', typ: 'auswahl1', optionen: [
              'die blaue Farbe mit der gelben Farbe', 'die blaue Farbe mit der ganzen grünen Farbe', 'die gelbe Farbe mit der ganzen grünen Farbe'], richtig: [0] },
            { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
              optionen: ['`150/x = 2/5`', '`x/150 = 2/5`', '`150/x = 5/2`'], richtig: [0] },
            { auftrag: AUFTRAG_WEG, typ: 'weg', start: '150/x = 2/5', D: [0], zeilen: 3,
              weg: ['150/x = 2/5 | · 5x', '750 = 2x | : 2', '375 = x', 'L = {375}'] },
            { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
              '„Bjarne braucht 375 ml gelbe Farbe.“', '„Bjarne braucht 375 ml grüne Farbe.“', '„`x = 375`“'], richtig: [0] }
          ],
          tipps: ['Schau, welche zwei Mengen das Verhältnis vergleicht. Ihre Mengen stehen in derselben Reihenfolge im Bruch.'],
          variante: {
            text: 'Alva backt einen Teig aus Zucker und Mehl im Verhältnis 2 : 5 (Zucker : Mehl). Sie hat 120 g Zucker. `x` steht für die Menge des Mehls in g.',
            teile: [
              { auftrag: 'Entscheide, was das Verhältnis 2 : 5 miteinander vergleicht.', typ: 'auswahl1', optionen: [
                'den Zucker mit dem Mehl', 'den Zucker mit dem ganzen Teig', 'das Mehl mit dem ganzen Teig'], richtig: [0] },
              { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1',
                optionen: ['`120/x = 2/5`', '`x/120 = 2/5`', '`120/x = 5/2`'], richtig: [0] },
              { auftrag: AUFTRAG_WEG, typ: 'weg', start: '120/x = 2/5', D: [0], zeilen: 3,
                weg: ['120/x = 2/5 | · 5x', '600 = 2x | : 2', '300 = x', 'L = {300}'] },
              { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
                '„Alva braucht 300 g Mehl.“', '„Alva braucht 300 g Teig.“', '„`x = 300`“'], richtig: [0] }
            ] } }
      ],

      /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe bzw. je richtige Zeile – ca. 18 min ================= */
      3: [
        // S3.1 (ca. 6 min) – Lösungsweg-Eingabe
        { titel: 'x auch im Zähler', baustein: ['Umformen'],
          auftrag: 'Bestimme die Lösungsmenge von `(x + 1)/(x − 1) = 3`. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
          teile: [
            { typ: 'weg', start: '(x + 1)/(x − 1) = 3', D: [1], zeilen: 6,
              weg: ['(x + 1)/(x − 1) = 3 | · (x − 1)', 'x + 1 = 3(x − 1)', 'x + 1 = 3x − 3 | − x', '1 = 2x − 3 | + 3', '4 = 2x | : 2', '2 = x', 'L = {2}'] }
          ],
          tipps: ['Multipliziere beide Seiten mit `(x − 1)`.', 'Multipliziere die 3 mit jedem Glied der Klammer.'],
          variante: {
            auftrag: 'Bestimme die Lösungsmenge von `(x + 3)/(x − 2) = 2`. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
            teile: [
              { typ: 'weg', start: '(x + 3)/(x − 2) = 2', D: [2], zeilen: 5,
                weg: ['(x + 3)/(x − 2) = 2 | · (x − 2)', 'x + 3 = 2(x − 2)', 'x + 3 = 2x − 4 | − x', '3 = x − 4 | + 4', '7 = x', 'L = {7}'] }
            ] } },

        // S3.2 (ca. 6 min) – gestuft: Hauptnenner, Gleichung nach dem Multiplizieren, Lösungsmenge, Probe (Dezimalzahl oder Bruch)
        { titel: 'Zwei Brüche auf einer Seite', baustein: ['Umformen'],
          text: '`1/x + 1/(2x) = 3/4`; `D = ℝ \\ {0}`',
          teile: [
            { auftrag: 'Entscheide, welcher Hauptnenner passt.', typ: 'auswahl1', optionen: ['`4x`', '`2x`', '`4 + 2x`'], richtig: [0] },
            { auftrag: 'Entscheide, welche Gleichung entsteht, wenn du beide Seiten mit `4x` multiplizierst.', typ: 'auswahl1',
              optionen: ['`4 + 2 = 3x`', '`4x + 2x = 3x`', '`4 + 4 = 3x`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 2 },
            { auftrag: 'Prüfe dein Ergebnis: Setze deine Lösung in die linke Seite ein und berechne.', typ: 'zahl', loesung: 0.75,
              loesungText: '`0,75` (auch `3/4`)' }
          ],
          tipps: ['Der Hauptnenner muss durch `x`, `2x` und 4 teilbar sein.', '`1/(2x) · 4x = 2`, denn `2x` passt zweimal in `4x`.'],
          variante: {
            text: '`2/x + 1/(2x) = 5/4`; `D = ℝ \\ {0}`',
            teile: [
              { auftrag: 'Entscheide, welcher Hauptnenner passt.', typ: 'auswahl1', optionen: ['`4x`', '`2x`', '`4 + 2x`'], richtig: [0] },
              { auftrag: 'Entscheide, welche Gleichung entsteht, wenn du beide Seiten mit `4x` multiplizierst.', typ: 'auswahl1',
                optionen: ['`8 + 2 = 5x`', '`8x + 2x = 5x`', '`8 + 4 = 5x`'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 2 },
              { auftrag: 'Prüfe dein Ergebnis: Setze deine Lösung in die linke Seite ein und berechne.', typ: 'zahl', loesung: 1.25,
                loesungText: '`1,25` (auch `5/4`)' }
            ] } },

        // S3.3 (ca. 6 min) – Zeile antippen, Lösungsmenge und Zahl
        { titel: 'Alvas Fehler', baustein: ['Prüfen'],
          text: 'Alva rechnet so (`D = ℝ \\ {0; 2}`):',
          teile: [
            { auftrag: 'Entscheide, in welcher Zeile Alvas erster Fehler steht.', typ: 'zeile', wegZeilen: true,
              zeilen: ['6/x = 3/(x − 2) | · x · (x − 2)', '6(x − 2) = 3x', '6x − 2 = 3x | − 3x', '3x − 2 = 0 | + 2', '3x = 2 | : 3', 'x = 2/3', 'L = {2/3}'], richtig: 2 },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: 4 },
            { auftrag: 'Prüfe dein Ergebnis: Berechne die linke Seite für `x = 4`.', typ: 'zahl', loesung: 1.5 }
          ],
          tipps: ['Prüfe in jeder Zeile, ob jedes Glied der Klammer multipliziert wurde.', 'Wie viel ist 6 · 2?'],
          variante: {
            text: 'Alva rechnet so (`D = ℝ \\ {0; 1}`):',
            teile: [
              { auftrag: 'Entscheide, in welcher Zeile Alvas erster Fehler steht.', typ: 'zeile', wegZeilen: true,
                zeilen: ['10/x = 5/(x − 1) | · x · (x − 1)', '10(x − 1) = 5x', '10x − 1 = 5x | − 5x', '5x − 1 = 0 | + 1', '5x = 1 | : 5', 'x = 1/5', 'L = {1/5}'], richtig: 2 },
              { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: 2 },
              { auftrag: 'Prüfe dein Ergebnis: Berechne die linke Seite für `x = 2`.', typ: 'zahl', loesung: 5 }
            ] } }
      ]
    },

    // Laut inhalte/M8.md keine Reserve-Aufgaben.
    reserve: [],

    // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
    portfolio: {
      zeit: 'ca. 25 min',
      einleitung: 'Alva mischt eine Apfelschorle aus 150 ml Apfelsaft und Wasser. Der Anteil des Apfelsafts an der Schorle soll 1/4 sein.',
      aufgaben: [
        'Erstelle eine Bruchgleichung zu der Situation. Gib an, wofür x steht. (ca. 4 min)',
        'Gib die Definitionsmenge an und begründe sie. Bestimme die Lösungsmenge. Stelle den Lösungsweg nach den Schreibregeln dar. (ca. 6 min)',
        'Berechne, wie viel Wasser Alva braucht. Beantworte die Frage in einem ganzen Satz. (ca. 3 min)',
        'Bjarne nimmt 200 ml Apfelsaft. Auch seine Schorle soll zu 1/4 aus Saft bestehen. Er rechnet: 200/x = 1/4 | · x; 200 = 1/4. Erkläre Bjarnes Fehler. Bestimme die richtige Lösungsmenge. (ca. 6 min)',
        'Erstelle eine eigene Verhältnisaufgabe aus dem Alltag, die zu einer Bruchgleichung mit x im Nenner führt. Bestimme die Lösungsmenge. (ca. 6 min)'
      ],
      loesungen: [
        '1.: `150/x = 1/4`; `x` steht für das Volumen der Schorle in ml',
        '2.: `D = ℝ \\ {0}`, weil der Nenner nicht 0 sein darf; `150/x = 1/4 | · 4x`; `600 = x`; `L = {600}`',
        '3.: `600 − 150 = 450`; „Alva braucht 450 ml Wasser.“',
        '4.: Er hat nur die linke Seite mit `x` multipliziert; richtig: `200/x = 1/4 | · 4x`; `800 = x`; `L = {800}`'
      ],
      satzbausteine: [
        '„x steht für …“',
        '„Der Nenner darf nicht 0 sein, deshalb …“',
        '„Bjarne hat nur … multipliziert. Richtig ist …“',
        '„Antwort: …“'
      ],
      checkliste: ['Bruchgleichung mit „x steht für …“ (eine Zahl, keine Sache)', 'Definitionsmenge mit Begründung',
        'Lösungsweg nach den Schreibregeln', 'Antwortsatz mit Einheit', 'Bjarnes Fehler erklärt und richtig gerechnet',
        'eigene Verhältnisaufgabe mit Lösung', 'ganze Sätze']
    }
  });
})();
