/* M5 – Lineare Gleichungen. Aufgaben aus inhalte/M5.md (freigegebene Fassung, Stand 14.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt.
   Nur das Waagemodell (kein Streifenmodell). Unendlich viele Lösungen: L = ℝ (Entscheidung der Lehrkraft, ersetzt „L: unendlich viele Lösungen“ aus M5.md); keine Lösung: L = { }.

   Neu in M5:
     typ 'menge'     Lösungsmenge-Eingabe L = { … } (Klammern fest um das Feld, leeres Feld = { }) oder Knopf „L = ℝ“; loesung: Zahl | 'keine' | 'alle'
     typ 'weg'       Lösungsweg-Eingabe Zeile für Zeile, Umformung rechts hinter „|“; start, zeilen (= Zeilen der Musterlösung
                     = Höchstwert, XP je richtige Zeile), weg (Musterlösung), fehler: [{ zeile } | { seite }] gezielte Rückmeldung je Zeile
     typ 'ordnen'    Zeilen und Umformungen als Karten (S1.3)
     typ 'detektiv'  Zeilen antippen, mehrere richtig (S2.5 a)
     typ 'gleichung' Gleichungseingabe mit beiden Seiten (S3.1); ziel: Zahl | 'keine' | 'alle', klammern: auf beiden Seiten eine Klammer
     anzeigeWeg      vorgegebener Lösungsweg im Aufgabentext (S2.1) · Einführung: { weg } und { probe } · Wissensspeicher: Block 'weg'
     erklaerung      kurze Erklärung über dem Auftrag (S2.7)
     bild: waage2 (Einführung), waage (S1.2, S3.3)
   Änderung 15.12.2026 (Lehrkraft): Die frühere S3.1 „Keine, eine oder unendlich viele Lösungen“ steht jetzt als S2.7 in Stufe 2,
   mit Erklärung oben; S3.2–S3.4 heißen jetzt S3.1–S3.3.
   XP: Stufe 1 = 10 Teilaufgaben + 8 Zeilen = 90 XP, Stufe 2 = 17 + 28 = 225 XP, Stufe 3 = 5 + 10 = 150 XP (je 10 XP).
   Zeitansatz (inhalte/M5.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 41 min, Portfolio ≈ 25 min, Stufe 3 ≈ 14 min.
   Ergänzt (nicht wörtlich in M5.md): Kurztitel der Aufgaben, Feldbeschriftungen („linke Seite:“ …), Optionen „erfüllt/nicht erfüllt“
   und „ja/nein“, Musterlösungen der Varianten S2.2, S2.3, S3.2 (im selben Stil), gezielte Rückmeldungen der Varianten S2.3 a/c
   (analog zum Original), Optionen der Varianten S2.6 a und S3.3 a/c, Tipps der Variante S3.1 (analog), Beispielgleichungen
   der Variante S3.1 (Nummern seit 15.12.2026). „(mehrere richtig)“ in S2.5 a ist eine Typangabe: Die App zeigt dort „Mehrere können richtig sein.“ */
TW.modules.push({
  id: 'M5',
  titel: 'Lineare Gleichungen',

  // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
  einfuehrung: {
    absaetze: [
      'Alva denkt sich eine Zahl. Sie multipliziert die Zahl mit 3 und addiert 5. Sie erhält 17.',
      'Für die gesuchte Zahl schreibst du `x`. Dann gilt `3x + 5 = 17`. Das ist eine **Gleichung**. Hier ist `x` eine **Unbekannte**: `x` steht für eine bestimmte Zahl, die du noch nicht kennst.',
      { bild: { typ: 'waage2', titel: 'Auf beiden Seiten 5 wegnehmen: Die Waage bleibt im Gleichgewicht', schritt: '| − 5',
        vorher: { links: [{ x: 3 }, { g: '5' }], rechts: [{ g: '17' }], unter: '3x + 5 = 17' },
        nachher: { links: [{ x: 3 }], rechts: [{ g: '12' }], unter: '3x = 12' },
        alt: 'Zwei Balkenwaagen im Gleichgewicht. Links: auf der linken Seite drei Kästchen x und ein Gewicht 5, auf der rechten Seite ein Gewicht 17, darunter 3x + 5 = 17. Pfeil mit „| − 5“. Rechts: links drei Kästchen x, rechts ein Gewicht 12, darunter 3x = 12.' } },
      'Am Waagemodell siehst du: Links liegen drei gleiche Kästchen `x` und eine 5, rechts liegt 17. Nimmst du auf beiden Seiten 5 weg, bleiben links die drei Kästchen und rechts 12. Also steht ein Kästchen für 4.',
      'Eine Gleichung ist wie eine Waage im Gleichgewicht. Sie bleibt im Gleichgewicht, wenn du auf beiden Seiten dasselbe tust. Solche Schritte heißen **Äquivalenzumformungen**. Du schreibst sie rechts hinter einen senkrechten Strich:',
      { weg: ['3x + 5 = 17 | − 5', '3x = 12 | : 3', 'x = 4', 'L = {4}'] },
      'Die **Lösungsmenge** `L` enthält alle Zahlen, die die Gleichung erfüllen. Mit der **Probe** prüfst du dein Ergebnis. Du setzt 4 in die Ausgangsgleichung ein und schreibst die Probe getrennt unter den Lösungsweg:',
      { probe: 'Probe: linke Seite `3 · 4 + 5 = 17`; rechte Seite `17`. Beide Seiten sind gleich.' },
      'In diesem Modul lernst du, Gleichungen mit Äquivalenzumformungen zu lösen, den Lösungsweg sauber darzustellen und dein Ergebnis durch eine Probe zu prüfen.'
    ],
    videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
  },

  // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung, weg). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
  wissen: [
    { titel: 'Fachbegriffe', bloecke: [
      { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Gleichung', 'zwei Terme, verbunden durch „=“', '`3x + 5 = 17`'],
        ['Unbekannte', 'in einer Gleichung steht `x` für eine bestimmte, noch unbekannte Zahl', 'in `3x + 5 = 17` steht `x` für 4'],
        ['Lösung', 'eine Zahl, die die Gleichung erfüllt: Beide Seiten haben denselben Wert', '4 ist Lösung von `3x + 5 = 17`'],
        ['Lösungsmenge', 'alle Lösungen einer Gleichung, in geschweiften Klammern', '`L = {4}`'],
        ['Äquivalenzumformung', 'auf beiden Seiten dasselbe tun; die Lösungsmenge ändert sich dabei nicht', '`| − 5`; `| : 3`; `| − 2x`'],
        ['Probe', 'die Lösung in die Ausgangsgleichung einsetzen und beide Seiten vergleichen', '`3 · 4 + 5 = 17` ✓']
      ] }
    ] },
    { titel: 'Vorgehen', bloecke: [
      { typ: 'liste', nummeriert: true, punkte: [
        'Jede Seite vereinfachen: Klammern ausmultiplizieren; gleichartige Glieder zusammenfassen.',
        'Alle `x` auf eine Seite bringen, z. B. mit `| − 2x`.',
        'Alle Zahlen ohne `x` auf die andere Seite bringen, z. B. mit `| + 7`.',
        'Durch die Zahl vor dem `x` dividieren, z. B. mit `| : 3`.',
        'Lösungsmenge angeben. Fällt `x` ganz weg: Bleibt eine falsche Aussage (z. B. `6 = 1`), gibt es keine Lösung, `L = { }`. Bleibt eine wahre Aussage (z. B. `0 = 0`), gibt es unendlich viele Lösungen. Du schreibst dann: `L = ℝ` (alle Zahlen sind Lösungen).',
        'Probe in der Ausgangsgleichung.'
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
        zeilen: ['6x − 5 = 2x + 11 | − 2x', '4x − 5 = 11 | + 5', '4x = 16 | : 4', 'x = 4', 'L = {4}'],
        probe: 'Probe: linke Seite `6 · 4 − 5 = 19`; rechte Seite `2 · 4 + 11 = 19`. Beide Seiten sind gleich.' }
    ] },
    { titel: 'Typische Fehler', bloecke: [
      { typ: 'fehler', eintraege: [
        { falsch: '`3x = 12`, also `x = 9`', richtig: '`3x = 12`, also `x = 4`', text: '`3x` bedeutet `3 · x`: Du dividierst durch 3, du subtrahierst nicht 3' },
        { falsch: '`2x + 3 = 11 | − 3`, dann `2x = 11`', richtig: '`2x = 8`', text: 'die Umformung gilt für beide Seiten' },
        { falsch: '`3x + 5 = 17 | − 5`, dann `3x = 22`', richtig: '`3x = 12`', text: '`+5` machst du mit `−5` rückgängig, auf beiden Seiten' },
        { falsch: '`−x = 5`, also `x = 5`', richtig: '`x = −5`', text: '`−x = 5 | · (−1)`' },
        { falsch: '`3(x − 2) = 9`, dann `3x − 2 = 9`', richtig: '`3x − 6 = 9`', text: 'die 3 wird mit beiden Gliedern multipliziert' },
        { falsch: '`3x + 5 = 17 − 5 = 12 : 3 = 4`', richtig: 'Schritt für Schritt untereinander', text: 'Rechenkette: „=“ steht nur zwischen gleichwertigen Termen' }
      ] }
    ] },
    { titel: 'Satzbausteine', bloecke: [
      { typ: 'liste', punkte: [
        '„Auf beiden Seiten subtrahiere ich …, damit …“',
        '„Ich dividiere beide Seiten durch …“',
        '„Die Lösungsmenge ist L = {…}.“',
        '„Probe: Die linke Seite ergibt …, die rechte Seite ergibt … Beide Seiten sind gleich, also stimmt die Lösung.“'
      ] }
    ] }
  ],

  videos: [],

  // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
  einstieg: [
    { auftrag: 'Bestimme die Lösungsmenge von `4x − 3 = 21`.', teile: [{ typ: 'menge', loesung: 6 }] },
    { auftrag: 'Bestimme die Lösungsmenge von `7 + 2x = 1`.', teile: [{ typ: 'menge', loesung: -3 }] }
  ],

  stufen: {
    /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 20 min ================= */
    1: [
      // S1.1 (ca. 4 min)
      { titel: 'Gleichung und Lösung', baustein: ['Sprache'],
        teile: [
          { auftrag: 'Entscheide, welcher Satz zu `3x + 5 = 17` passt.', typ: 'auswahl1', optionen: [
            '„`x` steht für eine bestimmte, noch unbekannte Zahl.“',
            '„Für `x` darf man jede Zahl einsetzen, die Gleichung stimmt immer.“',
            '„`3x` ist die Zahl 35, wenn `x = 5` ist.“'], richtig: [0] },
          { auftrag: 'Entscheide, welche Umformung zu „Auf beiden Seiten subtrahiere ich 5.“ passt.', typ: 'auswahl1',
            optionen: ['`| − 5`', '`| + 5`', '`| : 5`'], richtig: [0] },
          { auftrag: 'Entscheide, was `L = {4}` bedeutet.', typ: 'auswahl1', optionen: [
            '„Die Gleichung hat genau eine Lösung, die Zahl 4.“',
            '„Die Gleichung hat 4 Lösungen.“',
            '„`x` ist kleiner als 4.“'], richtig: [0] }
        ],
        tipps: ['Eine Gleichung ist wie eine Waage im Gleichgewicht. Was du auf einer Seite tust, tust du auch auf der anderen.'] },

      // S1.2 (ca. 4 min)
      { titel: 'Waagemodell', baustein: ['Situation'],
        text: 'Alva denkt sich eine Zahl. Sie multipliziert die Zahl mit 4 und addiert 7. Sie erhält 31.',
        bild: { typ: 'waage', links: [{ x: 4 }, { g: '7' }], rechts: [{ g: '31' }],
          alt: 'Balkenwaage im Gleichgewicht: links vier gleiche Kästchen x und ein Gewicht 7, rechts ein Gewicht 31' },
        teile: [
          { auftrag: 'Entscheide, welche Gleichung zu Alvas Zahlenrätsel passt.', typ: 'auswahl1',
            optionen: ['`4x + 7 = 31`', '`4 + 7x = 31`', '`4(x + 7) = 31`'], richtig: [0] },
          { auftrag: 'Bestimme, was rechts übrig bleibt, wenn du auf beiden Seiten 7 wegnimmst.', typ: 'zahl', loesung: 24 },
          { auftrag: 'Bestimme Alvas Zahl.', typ: 'zahl', loesung: 6 }
        ],
        tipps: ['Nimm auf beiden Seiten 7 weg. Dann sind die vier Kästchen `x` zusammen so schwer wie der Rest auf der rechten Seite.'] },

      // S1.3 (ca. 4 min) – Zeilen und Umformungen als Karten (Reihenfolge der Karten wie in M5.md)
      { titel: 'Zeilen ordnen', baustein: ['Umformen'],
        auftrag: 'Stelle den Lösungsweg in der richtigen Reihenfolge dar. Die Umformungen gehören rechts an die passenden Zeilen.',
        teile: [
          { typ: 'ordnen', karten: ['5x = 30', 'L = {6}', '5x − 4 = 26', 'x = 6'], umformungen: ['| : 5', '| + 4'],
            loesung: ['5x − 4 = 26 | + 4', '5x = 30 | : 5', 'x = 6', 'L = {6}'] },
          { typ: 'ordnen', karten: ['x = −4', '2x + 9 = 1', 'L = {−4}', '2x = −8'], umformungen: ['| − 9', '| : 2'],
            loesung: ['2x + 9 = 1 | − 9', '2x = −8 | : 2', 'x = −4', 'L = {−4}'] }
        ],
        tipps: ['Die Ausgangsgleichung steht oben, die Lösungsmenge unten. Mache zuerst + und − rückgängig, dann · und :.'] },

      // S1.4 (ca. 5 min) – Lösungsweg-Eingabe, XP je richtige Zeile
      { titel: 'Einfache Gleichungen', baustein: ['Umformen'],
        auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
        teile: [
          { auftrag: '`6x = 42`', typ: 'weg', start: '6x = 42', zeilen: 2,
            weg: ['6x = 42 | : 6', 'x = 7', 'L = {7}'],
            fehler: [{ zeile: 'x = 36', text: '6x bedeutet 6 · x. Dividiere beide Seiten durch 6.' }] },
          { auftrag: '`3x − 5 = 16`', typ: 'weg', start: '3x − 5 = 16', zeilen: 3,
            weg: ['3x − 5 = 16 | + 5', '3x = 21 | : 3', 'x = 7', 'L = {7}'],
            fehler: [{ zeile: '3x = 11', text: '−5 machst du mit + 5 rückgängig, auf beiden Seiten.' }] },
          { auftrag: '`2x + 11 = 5`', typ: 'weg', start: '2x + 11 = 5', zeilen: 3,
            weg: ['2x + 11 = 5 | − 11', '2x = −6 | : 2', 'x = −3', 'L = {−3}'] }
        ],
        tipps: ['Mache die letzte Rechnung zuerst rückgängig: erst + und −, dann · und :.'] },

      // S1.5 (ca. 3 min)
      { titel: 'Probe', baustein: ['Prüfen'],
        teile: [
          { auftrag: 'Prüfe, ob `x = 4` die Gleichung `2x − 3 = 5` erfüllt. Berechne die linke Seite für `x = 4` und entscheide.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'linke Seite:', loesung: 5 },
            { typ: 'auswahl1', label: 'Die Gleichung ist für `x = 4` …', fest: true, optionen: ['erfüllt', 'nicht erfüllt'], richtig: [0] }
          ] },
          { auftrag: 'Prüfe, ob `x = 3` die Gleichung `4x + 1 = 15` erfüllt. Berechne die linke Seite für `x = 3` und entscheide.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'linke Seite:', loesung: 13 },
            { typ: 'auswahl1', label: 'Die Gleichung ist für `x = 3` …', fest: true, optionen: ['erfüllt', 'nicht erfüllt'], richtig: [1] }
          ] }
        ],
        tipps: ['Setze die Zahl für `x` ein und berechne die linke Seite. Vergleiche mit der rechten Seite.'] }
    ],

    /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 35 min ================= */
    2: [
      // S2.1 (ca. 5 min)
      { titel: 'Äquivalenzumformungen beschreiben', baustein: ['Sprache'],
        text: 'Bjarne hat diesen Lösungsweg aufgeschrieben:',
        anzeigeWeg: ['7x − 4 = 3x + 8 | − 3x', '4x − 4 = 8 | + 4', '4x = 12 | : 4', 'x = 3'],
        teile: [
          { auftrag: 'Entscheide, welcher Satz die erste Umformung beschreibt.', typ: 'auswahl1', optionen: [
            '„Auf beiden Seiten subtrahiere ich `3x`.“', '„Ich subtrahiere `3x` nur auf der rechten Seite.“', '„Auf beiden Seiten addiere ich `3x`.“'], richtig: [0] },
          { auftrag: 'Entscheide, warum im zweiten Schritt 4 addiert wird.', typ: 'auswahl1', optionen: [
            '„damit auf der linken Seite nur noch `4x` steht“', '„damit die rechte Seite kleiner wird“', '„weil man immer zuerst addiert“'], richtig: [0] },
          { auftrag: 'Entscheide, wie die Lösungsmenge richtig angegeben wird.', typ: 'auswahl1',
            optionen: ['`L = {3}`', '`L = 3`', '`x = {3}`'], richtig: [0] }
        ],
        tipps: ['Eine Äquivalenzumformung macht auf beiden Seiten dasselbe. Ziel: `x` allein auf einer Seite.'],
        variante: {
          text: 'Bjarne hat diesen Lösungsweg aufgeschrieben:',
          anzeigeWeg: ['6x − 5 = 2x + 7 | − 2x', '4x − 5 = 7 | + 5', '4x = 12 | : 4', 'x = 3'],
          teile: [
            { auftrag: 'Entscheide, welcher Satz die erste Umformung beschreibt.', typ: 'auswahl1', optionen: [
              '„Auf beiden Seiten subtrahiere ich `2x`.“', '„Ich subtrahiere `2x` nur auf der rechten Seite.“', '„Auf beiden Seiten addiere ich `2x`.“'], richtig: [0] },
            { auftrag: 'Entscheide, warum im zweiten Schritt 5 addiert wird.', typ: 'auswahl1', optionen: [
              '„damit auf der linken Seite nur noch `4x` steht“', '„damit die rechte Seite kleiner wird“', '„weil man immer zuerst addiert“'], richtig: [0] },
            { auftrag: 'Entscheide, wie die Lösungsmenge richtig angegeben wird.', typ: 'auswahl1',
              optionen: ['`L = {3}`', '`L = 3`', '`x = {3}`'], richtig: [0] }
          ] } },

      // S2.2 (ca. 7 min)
      { titel: 'x auf beiden Seiten', baustein: ['Umformen'],
        auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
        teile: [
          { auftrag: '`5x − 7 = 2x + 8`', typ: 'weg', start: '5x − 7 = 2x + 8', zeilen: 4,
            weg: ['5x − 7 = 2x + 8 | − 2x', '3x − 7 = 8 | + 7', '3x = 15 | : 3', 'x = 5', 'L = {5}'] },
          { auftrag: '`4x + 9 = 7x − 3`', typ: 'weg', start: '4x + 9 = 7x − 3', zeilen: 4,
            weg: ['4x + 9 = 7x − 3 | − 4x', '9 = 3x − 3 | + 3', '12 = 3x | : 3', '4 = x', 'L = {4}'],
            fehler: [{ zeile: 'x = −4', text: '(−12) : (−3) = 4.' }] },
          { auftrag: '`2x − 6 = 5x + 9`', typ: 'weg', start: '2x − 6 = 5x + 9', zeilen: 4,
            weg: ['2x − 6 = 5x + 9 | − 2x', '−6 = 3x + 9 | − 9', '−15 = 3x | : 3', '−5 = x', 'L = {−5}'] }
        ],
        tipps: ['Bringe zuerst alle `x` auf die Seite, auf der mehr `x` stehen. Dann bleibt vor dem `x` eine positive Zahl.'],
        variante: {
          auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
          teile: [
            { auftrag: '`6x − 5 = 3x + 10`', typ: 'weg', start: '6x − 5 = 3x + 10', zeilen: 4,
              weg: ['6x − 5 = 3x + 10 | − 3x', '3x − 5 = 10 | + 5', '3x = 15 | : 3', 'x = 5', 'L = {5}'] },
            { auftrag: '`3x + 10 = 7x − 6`', typ: 'weg', start: '3x + 10 = 7x − 6', zeilen: 4,
              weg: ['3x + 10 = 7x − 6 | − 3x', '10 = 4x − 6 | + 6', '16 = 4x | : 4', '4 = x', 'L = {4}'],
              fehler: [{ zeile: 'x = −4', text: '(−16) : (−4) = 4.' }] },
            { auftrag: '`3x − 4 = 7x + 8`', typ: 'weg', start: '3x − 4 = 7x + 8', zeilen: 4,
              weg: ['3x − 4 = 7x + 8 | − 3x', '−4 = 4x + 8 | − 8', '−12 = 4x | : 4', '−3 = x', 'L = {−3}'] }
          ] } },

      // S2.3 (ca. 8 min)
      { titel: 'Gleichungen mit Klammern', baustein: ['Umformen'],
        auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
        teile: [
          { auftrag: '`3(x − 2) = 2(x + 1) − 4`', typ: 'weg', start: '3(x − 2) = 2(x + 1) − 4', zeilen: 4,
            weg: ['3(x − 2) = 2(x + 1) − 4', '3x − 6 = 2x − 2 | − 2x', 'x − 6 = −2 | + 6', 'x = 4', 'L = {4}'],
            fehler: [{ seite: '3x − 2', text: '3(x − 2) = 3x − 6: Die 3 wird mit beiden Gliedern multipliziert.' }] },
          { auftrag: '`4(x + 3) = 2x + 18`', typ: 'weg', start: '4(x + 3) = 2x + 18', zeilen: 5,
            weg: ['4(x + 3) = 2x + 18', '4x + 12 = 2x + 18 | − 2x', '2x + 12 = 18 | − 12', '2x = 6 | : 2', 'x = 3', 'L = {3}'] },
          { auftrag: '`5x − (2x − 7) = 25`', typ: 'weg', start: '5x − (2x − 7) = 25', zeilen: 4,
            weg: ['5x − (2x − 7) = 25', '3x + 7 = 25 | − 7', '3x = 18 | : 3', 'x = 6', 'L = {6}'],
            fehler: [{ seite: '3x − 7', text: 'Minusklammer: −(2x − 7) = −2x + 7.' }] },
          { auftrag: '`3(x + 2) = 3x + 1`', typ: 'weg', start: '3(x + 2) = 3x + 1', zeilen: 3,
            weg: ['3(x + 2) = 3x + 1', '3x + 6 = 3x + 1 | − 3x', '6 = 1', 'L = { }'] }
        ],
        tipps: ['Vereinfache zuerst jede Seite für sich: Klammern ausmultiplizieren, gleichartige Glieder zusammenfassen. Dann weiter wie gewohnt. Fällt `x` ganz weg und bleibt eine falsche Aussage wie `6 = 1` übrig, hat die Gleichung keine Lösung: `L = { }`.'],
        variante: {
          auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
          teile: [
            { auftrag: '`2(x − 3) = 3(x − 1) − 5`', typ: 'weg', start: '2(x − 3) = 3(x − 1) − 5', zeilen: 4,
              weg: ['2(x − 3) = 3(x − 1) − 5', '2x − 6 = 3x − 8 | − 2x', '−6 = x − 8 | + 8', '2 = x', 'L = {2}'],
              fehler: [{ seite: '2x − 3', text: '2(x − 3) = 2x − 6: Die 2 wird mit beiden Gliedern multipliziert.' }] },
            { auftrag: '`5(x + 2) = 3x + 16`', typ: 'weg', start: '5(x + 2) = 3x + 16', zeilen: 5,
              weg: ['5(x + 2) = 3x + 16', '5x + 10 = 3x + 16 | − 3x', '2x + 10 = 16 | − 10', '2x = 6 | : 2', 'x = 3', 'L = {3}'] },
            { auftrag: '`7x − (3x − 5) = 29`', typ: 'weg', start: '7x − (3x − 5) = 29', zeilen: 4,
              weg: ['7x − (3x − 5) = 29', '4x + 5 = 29 | − 5', '4x = 24 | : 4', 'x = 6', 'L = {6}'],
              fehler: [{ seite: '4x − 5', text: 'Minusklammer: −(3x − 5) = −3x + 5.' }] },
            { auftrag: '`2(x − 1) = 2x + 3`', typ: 'weg', start: '2(x − 1) = 2x + 3', zeilen: 3,
              weg: ['2(x − 1) = 2x + 3', '2x − 2 = 2x + 3 | − 2x', '−2 = 3', 'L = { }'] }
          ] } },

      // S2.4 (ca. 5 min)
      { titel: 'Probe durch Einsetzen', baustein: ['Prüfen'],
        text: 'Bjarne gibt für `6x + 4 = 2x − 8` die Lösungsmenge `L = {1}` an.',
        teile: [
          { auftrag: 'Berechne für `x = 1` die linke und die rechte Seite.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'linke Seite:', loesung: 10 }, { typ: 'zahl', label: 'rechte Seite:', loesung: -6 }] },
          { auftrag: 'Entscheide, ob `L = {1}` stimmt.', typ: 'auswahl1', fest: true, optionen: ['ja', 'nein'], richtig: [1] },
          { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: -3 },
          { auftrag: 'Prüfe dein Ergebnis durch Einsetzen: Berechne die linke und die rechte Seite für deine Lösung.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: 'linke Seite:', loesung: -14 }, { typ: 'zahl', label: 'rechte Seite:', loesung: -14 }] }
        ],
        tipps: ['Bei der Probe setzt du die Zahl in die Ausgangsgleichung ein, nicht in eine spätere Zeile.'],
        variante: {
          text: 'Bjarne gibt für `5x + 3 = 2x − 9` die Lösungsmenge `L = {2}` an.',
          teile: [
            { auftrag: 'Berechne für `x = 2` die linke und die rechte Seite.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'linke Seite:', loesung: 13 }, { typ: 'zahl', label: 'rechte Seite:', loesung: -5 }] },
            { auftrag: 'Entscheide, ob `L = {2}` stimmt.', typ: 'auswahl1', fest: true, optionen: ['ja', 'nein'], richtig: [1] },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: -4 },
            { auftrag: 'Prüfe dein Ergebnis durch Einsetzen: Berechne die linke und die rechte Seite für deine Lösung.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: 'linke Seite:', loesung: -17 }, { typ: 'zahl', label: 'rechte Seite:', loesung: -17 }] }
          ] } },

      // S2.5 (ca. 5 min)
      { titel: 'Notations-Detektiv', baustein: ['Prüfen'],
        text: 'Alva hat `4x + 6 = x + 15` so aufgeschrieben:',
        teile: [
          { auftrag: 'Entscheide, in welchen Zeilen Alva gegen eine Schreibregel verstößt.', typ: 'detektiv',
            zeilen: ['4x + 6 = x + 15 | − x', '3x + 6 = 15 − 6', '3x = 9 | : 3', 'x = 3 = 4 · 3 + 6 = 18'], richtig: [1, 3] },
          { auftrag: 'Entscheide, gegen welche Regel Zeile 2 verstößt.', typ: 'auswahl1', optionen: [
            '„Umformung rechts hinter ‚|‘; die Umformung gilt für beide Seiten.“',
            '„Am Ende die Lösungsmenge, die Probe getrennt darunter.“',
            '„Eine Gleichung pro Zeile.“'], richtig: [0] },
          { auftrag: 'Entscheide, gegen welche Regeln Zeile 4 verstößt.', typ: 'auswahlN', optionen: [
            '„Am Ende die Lösungsmenge, die Probe getrennt darunter.“',
            '„Umformung rechts hinter ‚|‘.“',
            '„=“ untereinander.'], richtig: [0, 2] }
        ],
        tipps: ['Vergleiche jede Zeile mit den Schreibregeln im Wissensspeicher.'],
        variante: {
          text: 'Bjarne hat `5x − 2 = 2x + 10` so aufgeschrieben:',
          teile: [
            { auftrag: 'Entscheide, in welchen Zeilen Bjarne gegen eine Schreibregel verstößt.', typ: 'detektiv',
              zeilen: ['5x − 2 = 2x + 10 | − 2x', '3x − 2 = 10 + 2', '3x = 12 | : 3', 'x = 4 = 5 · 4 − 2 = 18'], richtig: [1, 3] },
            { auftrag: 'Entscheide, gegen welche Regel Zeile 2 verstößt.', typ: 'auswahl1', optionen: [
              '„Umformung rechts hinter ‚|‘; die Umformung gilt für beide Seiten.“',
              '„Am Ende die Lösungsmenge, die Probe getrennt darunter.“',
              '„Eine Gleichung pro Zeile.“'], richtig: [0] },
            { auftrag: 'Entscheide, gegen welche Regeln Zeile 4 verstößt.', typ: 'auswahlN', optionen: [
              '„Am Ende die Lösungsmenge, die Probe getrennt darunter.“',
              '„Umformung rechts hinter ‚|‘.“',
              '„=“ untereinander.'], richtig: [0, 2] }
          ] } },

      // S2.6 (ca. 5 min)
      { titel: 'Zahlenrätsel', baustein: ['Situation'],
        text: 'Bjarne denkt sich eine Zahl. Er multipliziert sie mit 3 und subtrahiert 4. Er erhält dasselbe, als wenn er 10 zur Zahl addiert.',
        teile: [
          { auftrag: 'Entscheide, welche Gleichung zu Bjarnes Zahlenrätsel passt.', typ: 'auswahl1',
            optionen: ['`3x − 4 = x + 10`', '`3(x − 4) = x + 10`', '`3x − 4 = 10x`'], richtig: [0] },
          { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 7 },
          { auftrag: 'Prüfe dein Ergebnis am Text: Berechne `3 · 7 − 4` und `7 + 10`.', typ: 'mehrere', felder: [
            { typ: 'zahl', label: '`3 · 7 − 4`:', loesung: 17 }, { typ: 'zahl', label: '`7 + 10`:', loesung: 17 }] }
        ],
        tipps: ['„Er erhält dasselbe“ bedeutet: Beide Terme stehen links und rechts vom „=“.'],
        variante: {
          text: 'Alva verdoppelt eine Zahl und addiert 9. Sie erhält dasselbe, als wenn sie 6 vom Fünffachen der Zahl subtrahiert.',
          teile: [
            { auftrag: 'Entscheide, welche Gleichung zu Alvas Zahlenrätsel passt.', typ: 'auswahl1',
              optionen: ['`2x + 9 = 5x − 6`', '`2(x + 9) = 5x − 6`', '`2x + 9 = 6 − 5x`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 5 },
            { auftrag: 'Prüfe dein Ergebnis am Text: Berechne `2 · 5 + 9` und `5 · 5 − 6`.', typ: 'mehrere', felder: [
              { typ: 'zahl', label: '`2 · 5 + 9`:', loesung: 19 }, { typ: 'zahl', label: '`5 · 5 − 6`:', loesung: 19 }] }
          ] } },

      // S2.7 (ca. 6 min; bis 15.12.2026 S3.1, auf Wunsch der Lehrkraft in Stufe 2). erklaerung steht über dem Auftrag.
      { titel: 'Keine, eine oder unendlich viele Lösungen', baustein: ['Prüfen'],
        erklaerung: 'Eine lineare Gleichung hat **genau eine Lösung**, **keine Lösung** oder **unendlich viele Lösungen**. ' +
          'Bleibt beim Umformen `x` stehen, gibt es genau eine Lösung, z. B. `L = {4}`. ' +
          'Fällt `x` ganz weg, kommt es auf die Aussage an, die übrig bleibt: Ist sie falsch, z. B. `6 = 1`, gibt es keine Lösung: `L = { }`. ' +
          'Ist sie wahr, z. B. `0 = 0`, ist jede Zahl eine Lösung: `L = ℝ`.',
        auftrag: 'Untersuche, wie viele Lösungen die Gleichung hat.',
        teile: [
          { auftrag: '`2x + 5 = 2x + 7`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [0] },
          { auftrag: '`3(x + 2) = 3x + 6`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [2] },
          { auftrag: '`4x − 1 = 2x + 5`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [1] },
          { auftrag: 'Entscheide, welche Lösungsmenge zu a) gehört.', typ: 'auswahl1',
            optionen: ['`L = { }`', '`L = {0}`', '`L = ℝ`'], richtig: [0] }
        ],
        tipps: ['Bringe alle `x` auf eine Seite. Was bleibt übrig?', 'Eine Aussage wie `0 = 2` ist immer falsch, `0 = 0` ist immer wahr.'],
        variante: {
          auftrag: 'Untersuche, wie viele Lösungen die Gleichung hat.',
          teile: [
            { auftrag: '`5x − 1 = 5x + 4`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [0] },
            { auftrag: '`2(x − 4) = 2x − 8`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [2] },
            { auftrag: '`3x + 2 = x + 8`', typ: 'auswahl1', fest: true, optionen: ['keine Lösung', 'genau eine Lösung', 'unendlich viele Lösungen'], richtig: [1] },
            { auftrag: 'Entscheide, welche Lösungsmenge zu a) gehört.', typ: 'auswahl1',
              optionen: ['`L = { }`', '`L = {0}`', '`L = ℝ`'], richtig: [0] }
          ] } }
    ],

    /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe bzw. je richtige Zeile – ca. 14 min ================= */
    3: [
      // S3.1 (ca. 5 min, bis 15.12.2026 S3.2) – Gleichungseingabe: beide Seiten mit dem Term-Parser
      { titel: 'Gleichungen erstellen', baustein: ['Umformen'],
        teile: [
          { auftrag: 'Erstelle eine Gleichung mit Klammern auf beiden Seiten, die die Lösungsmenge `L = {−2}` hat.', typ: 'gleichung',
            ziel: -2, klammern: true, beispiel: '2(x + 3) = 3(x + 4) − 4' },
          { auftrag: 'Erstelle eine Gleichung, die keine Lösung hat.', typ: 'gleichung', ziel: 'keine', beispiel: '2(x + 1) = 2x + 5' }
        ],
        tipps: ['Setze `x = −2` in deine Gleichung ein und prüfe, ob beide Seiten gleich sind.', 'Keine Lösung: auf beiden Seiten gleich viele `x`, aber verschiedene Zahlen.'],
        variante: {
          teile: [
            { auftrag: 'Erstelle eine Gleichung mit Klammern auf beiden Seiten, die die Lösungsmenge `L = {3}` hat.', typ: 'gleichung',
              ziel: 3, klammern: true, beispiel: '2(x + 1) = 3(x − 1) + 2' },
            { auftrag: 'Erstelle eine Gleichung, die unendlich viele Lösungen hat.', typ: 'gleichung', ziel: 'alle', beispiel: '2(x + 3) = 2x + 6' }
          ],
          tipps: ['Setze `x = 3` in deine Gleichung ein und prüfe, ob beide Seiten gleich sind.', 'Unendlich viele Lösungen: Beide Seiten ergeben vereinfacht denselben Term.'] } },

      // S3.2 (ca. 5 min, bis 15.12.2026 S3.3)
      { titel: 'Anspruchsvolle Klammern', baustein: ['Umformen'],
        auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
        teile: [
          { auftrag: '`2(3x − 4) − (x + 2) = 3(x − 2)`', typ: 'weg', start: '2(3x − 4) − (x + 2) = 3(x − 2)', zeilen: 6,
            weg: ['2(3x − 4) − (x + 2) = 3(x − 2)', '6x − 8 − x − 2 = 3x − 6', '5x − 10 = 3x − 6 | − 3x', '2x − 10 = −6 | + 10', '2x = 4 | : 2', 'x = 2', 'L = {2}'] },
          { auftrag: '`4(2x − 1) = 3(x + 2) + 5(x − 2)`', typ: 'weg', start: '4(2x − 1) = 3(x + 2) + 5(x − 2)', zeilen: 4,
            weg: ['4(2x − 1) = 3(x + 2) + 5(x − 2)', '8x − 4 = 3x + 6 + 5x − 10', '8x − 4 = 8x − 4 | − 8x', '−4 = −4', 'L = ℝ'] }
        ],
        tipps: ['Vereinfache zuerst jede Seite.', 'Vor einer Klammer mit Minus drehen sich alle Vorzeichen in der Klammer um.'],
        variante: {
          auftrag: 'Bestimme die Lösungsmenge. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.',
          teile: [
            { auftrag: '`3(2x − 1) − (x + 4) = 2(x + 1)`', typ: 'weg', start: '3(2x − 1) − (x + 4) = 2(x + 1)', zeilen: 6,
              weg: ['3(2x − 1) − (x + 4) = 2(x + 1)', '6x − 3 − x − 4 = 2x + 2', '5x − 7 = 2x + 2 | − 2x', '3x − 7 = 2 | + 7', '3x = 9 | : 3', 'x = 3', 'L = {3}'] },
            { auftrag: '`2(3x + 1) = 4(x − 1) + 2(x + 3)`', typ: 'weg', start: '2(3x + 1) = 4(x − 1) + 2(x + 3)', zeilen: 4,
              weg: ['2(3x + 1) = 4(x − 1) + 2(x + 3)', '6x + 2 = 4x − 4 + 2x + 6', '6x + 2 = 6x + 2 | − 6x', '2 = 2', 'L = ℝ'] }
          ] } },

      // S3.3 (ca. 4 min, bis 15.12.2026 S3.4)
      { titel: 'Waage', baustein: ['Situation'],
        text: 'Auf einer Waage liegen links 5 gleich schwere Kugeln und ein 30-g-Stück, rechts 2 solche Kugeln und 120 g. Die Waage ist im Gleichgewicht. `x` steht für die Masse einer Kugel in g.',
        bild: { typ: 'waage', titel: 'Die Waage ist im Gleichgewicht', links: [{ kugel: 5 }, { g: '30 g' }], rechts: [{ kugel: 2 }, { g: '120 g' }],
          labels: ['5 Kugeln und 30 g', '2 Kugeln und 120 g'],
          alt: 'Balkenwaage im Gleichgewicht: links 5 Kugeln und ein Gewicht 30 g, rechts 2 Kugeln und ein Gewicht 120 g' },
        teile: [
          { auftrag: 'Entscheide, welche Gleichung zur Waage passt.', typ: 'auswahl1',
            optionen: ['`5x + 30 = 2x + 120`', '`5x + 2x = 30 + 120`', '`5 + 30x = 2 + 120x`'], richtig: [0] },
          { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 30 },
          { auftrag: 'Entscheide, welche Umformung zu „Ich nehme auf beiden Seiten 2 Kugeln weg.“ passt.', typ: 'auswahl1',
            optionen: ['`| − 2x`', '`| − 2`', '`| : 2`'], richtig: [0] }
        ],
        tipps: ['Was du auf einer Seite der Waage wegnimmst, nimmst du auch auf der anderen Seite weg.', 'Nimm zuerst die Kugeln weg, dann die Gramm-Stücke.'],
        variante: {
          text: 'Auf einer Waage liegen links 4 gleich schwere Kugeln und ein 50-g-Stück, rechts 1 solche Kugel und 110 g. Die Waage ist im Gleichgewicht. `x` steht für die Masse einer Kugel in g.',
          bild: { typ: 'waage', titel: 'Die Waage ist im Gleichgewicht', links: [{ kugel: 4 }, { g: '50 g' }], rechts: [{ kugel: 1 }, { g: '110 g' }],
            labels: ['4 Kugeln und 50 g', '1 Kugel und 110 g'],
            alt: 'Balkenwaage im Gleichgewicht: links 4 Kugeln und ein Gewicht 50 g, rechts 1 Kugel und ein Gewicht 110 g' },
          teile: [
            { auftrag: 'Entscheide, welche Gleichung zur Waage passt.', typ: 'auswahl1',
              optionen: ['`4x + 50 = x + 110`', '`4x + x = 50 + 110`', '`4 + 50x = 1 + 110x`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 20 },
            { auftrag: 'Entscheide, welche Umformung zu „Ich nehme auf beiden Seiten 50 g weg.“ passt.', typ: 'auswahl1',
              optionen: ['`| − 50`', '`| − 50x`', '`| : 50`'], richtig: [0] }
          ] } }
    ]
  },

  // Laut inhalte/M5.md keine Reserve-Aufgaben.
  reserve: [],

  // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
  portfolio: {
    zeit: 'ca. 25 min',
    einleitung: 'Gegeben ist die Gleichung `2(3x − 1) = 4x + 6`.',
    aufgaben: [
      'Bestimme die Lösungsmenge. Stelle den Lösungsweg nach den Schreibregeln dar. (ca. 8 min)',
      'Beschreibe deinen Lösungsweg Schritt für Schritt in ganzen Sätzen. Benenne jede Äquivalenzumformung und begründe, warum du sie wählst. (ca. 9 min)',
      'Prüfe dein Ergebnis durch Einsetzen. Stelle die Probe getrennt unter dem Lösungsweg dar. (ca. 4 min)',
      'Bjarne schreibt als ersten Schritt `6x − 1 = 4x + 6`. Erkläre ihm seinen Fehler. (ca. 4 min)'
    ],
    loesungen: ['1.: `6x − 2 = 4x + 6 | − 4x`; `2x − 2 = 6 | + 2`; `2x = 8 | : 2`; `x = 4`; `L = {4}`',
      '3.: linke Seite `2 · 11 = 22`; rechte Seite `16 + 6 = 22`',
      '4.: `2 · (−1) = −2`; die 2 wird mit beiden Gliedern der Klammer multipliziert'],
    satzbausteine: [
      '„Zuerst multipliziere ich … aus.“',
      '„Auf beiden Seiten subtrahiere ich …, damit …“',
      '„Ich dividiere beide Seiten durch …“',
      '„Die Lösungsmenge ist L = {…}.“',
      '„Die linke Seite ergibt …, die rechte Seite ergibt …“'
    ],
    checkliste: ['Lösungsweg nach den Schreibregeln (eine Gleichung pro Zeile; „=“ untereinander; Umformung rechts hinter „|“; Lösungsmenge am Ende)',
      'jede Äquivalenzumformung in einem Satz beschrieben und begründet', 'Probe getrennt darunter', 'Bjarnes Fehler erklärt', 'ganze Sätze']
  }
});

/* Knopf „L = ℝ“ erst ab S2.7 (Entscheidung der Lehrkraft, 15.12.2026): Im Einstiegs-Check, in Stufe 1 und in S2.1–S2.6
   haben alle Gleichungen genau eine Lösung oder keine (L = { } bleibt möglich). Dort bekommen Lösungsmenge- und
   Lösungsweg-Eingabe ohneR: true. */
(function (m) {
  function markieren(a) {
    [a, a.variante].forEach(function (f) {
      if (f) f.teile.forEach(function (t) { if (t.typ === 'menge' || t.typ === 'weg') t.ohneR = true; });
    });
  }
  m.einstieg.forEach(markieren);
  m.stufen[1].forEach(markieren);
  m.stufen[2].slice(0, 6).forEach(markieren);
})(TW.modules[TW.modules.length - 1]);
