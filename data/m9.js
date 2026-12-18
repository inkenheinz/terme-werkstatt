/* M9 – Betragsgleichungen. Aufgaben aus inhalte/M9.md (freigegebene Fassung, Stand 16.12.2026),
   Einführung aus inhalte/Einfuehrungstexte.md. Terme in `Backticks` werden als Term gesetzt; |…| sind Betragsstriche.
   Festlegungen der Lehrkraft: Betrag als Abstand zur 0; |x − a| = b heißt „x hat von a den Abstand b“; Darstellung an der
   Zahlengeraden mit Startzahl und zwei Abstandsbögen. Lösungsmenge mit zwei Zahlen, kleinere zuerst, mit Semikolon:
   L = {−1; 5}; keine Lösung: L = { }. Fallunterscheidung (S2.2 und Stufe 3): zwei Spalten „1. Fall“ / „2. Fall“, von der
   Betrag führen zwei gerade Pfeile zu den Spalten, die Lösungsmenge steht darunter. Stufe 1 bewusst ohne Lösungsweg.
   S2.2 mit Fallunterscheidung (Knopf „Fallunterscheidung“): Entscheidung der Lehrkraft (16.12.2026), auch die XP je Fall-Zeile.
   S3.1 „Komplexere Betragsgleichungen“ (Terme wie 2x − 4 im Betrag), Lösungsweg-Eingabe statt fester Fälle: ebenfalls Entscheidung
   der Lehrkraft (16.12.2026).

   Neu in M9:
     betrag: true         Modul mit Betragsgleichungen: Tastatur mit Betragsstrich „|“ und „;“
     Betragsstriche       |x − 2| in Texten, Auswahl und Lösungsweg-Eingabe; in Lösungswegen der Daten steht die Umformung
                          wie bisher hinter „|“ ('|x − 1| + 2 = 7 | − 2'), die App trennt Betrags- und Umformungsstrich
     typ 'menge'          loesung: [−1, 5] – mehrere Zahlen, Eingabe mit „;“, Reihenfolge egal; fehler: [{ menge: [6], text }]
                          (menge: [] = { }) für gezielte Rückmeldungen
     typ 'zahl'           fehler: [{ wert: −6, text }] – gezielte Rückmeldung
     typ 'weg'            Zeilen mit Betrag: jede Zeile hat dieselbe Lösungsmenge wie die Ausgangsgleichung (S2.2);
                          fehler: [{ menge: [−6, 8], text }] gilt für die Lösungsmenge am Ende;
                          faelle: [[…], […]] – steht der Betrag allein (|T| = b, b > 0), folgt die Fallunterscheidung: die SuS
                          schreiben beide Fälle selbst (auch die erste Zeile); weg endet mit |T| = b, zeilen = Zeilen des Wegs
                          ohne Start + alle Zeilen beider Fälle + L
     Bild 'zahlengerade'  mit start und abstand: Startpunkt, zwei Abstandsbögen mit „Abstand b“, Lösungspunkte
     anzeigeNummern       „Zeile 1“ … vor dem angezeigten Lösungsweg (S3.3)
   XP: Stufe 1 = 13 Teilaufgaben = 65 XP, Stufe 2 = 10 Teilaufgaben + 19 Zeilen = 145 XP, Stufe 3 = (7 + 7) · 10 = 140 XP (S3.1 b mit Lösungsweg-Eingabe und Fallunterscheidung).
   Zeitansatz (inhalte/M9.md): Einführung und Check ≈ 5 min, Stufe 1 ≈ 20 min, Stufe 2 ≈ 26 min, Portfolio ≈ 25 min, Stufe 3 ≈ 18 min.
   Ergänzt (nicht wörtlich in M9.md): Kurztitel der Aufgaben (aus den Überschriften), Umformungen in den Musterlösungen der
   Variante S2.2 (im selben Stil), gezielte Rückmeldungen der Varianten S2.1 b und S2.2 a (analog), falsche Antwortoptionen der
   Variante S2.4 a/c (analog zum Original), Bildbeschreibungen (alt) und Zahlenbereich −4 bis 6 der drei Bilder in S1.4 a. */
(function () {
  var AUFTRAG_S22 = 'Bestimme die Lösungsmenge. Forme zuerst so um, dass der Betrag allein steht. Stelle jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.';
  var AUFTRAG_S31B = 'Bestimme die Lösungsmenge mit einer Fallunterscheidung. Stelle in jedem Fall jeden Schritt in einer neuen Zeile dar und gib rechts die Umformung an.';

  // Zahlengerade mit Startzahl und zwei Abstandsbögen (Einführung, S1.4 a)
  function abstandBild(von, bis, start, abstand, extra) {
    var alt = 'Zahlengerade von ' + von + ' bis ' + bis + '. Von ' + start + ' aus zwei Bögen mit dem Abstand ' + abstand +
      ' nach links und nach rechts, Punkte bei ' + (start - abstand) + ' und ' + (start + abstand) + '.';
    return Object.assign({ typ: 'zahlengerade', von: von, bis: bis, start: start, abstand: abstand, alt: alt.replace(/-/g, '−') }, extra || {});
  }

  TW.modules.push({
    id: 'M9',
    titel: 'Betragsgleichungen',
    betrag: true,

    // Einführung vor dem Einstiegs-Check (freigegeben, Quelle: inhalte/Einfuehrungstexte.md)
    einfuehrung: {
      absaetze: [
        'Bjarne denkt sich eine Zahl. Sie hat auf der Zahlengeraden von 0 den Abstand 3. Welche Zahl kann es sein?',
        'Es gibt zwei Zahlen: 3 und −3. Den Abstand einer Zahl zur 0 nennt man ihren **Betrag**. Du schreibst ihn mit **Betragsstrichen**: `|3| = 3` und `|−3| = 3`. Ein Betrag ist nie negativ.',
        { bild: abstandBild(-4, 4, 0, 3, { titel: '|x| = 3: x hat von 0 den Abstand 3', notiz: '|−3| = 3 und |3| = 3' }) },
        'Die Gleichung `|x| = 3` hat deshalb zwei Lösungen: `L = {−3; 3}`.',
        '`|x − 2|` ist der Abstand von `x` zur 2. Die Gleichung `|x − 2| = 3` fragt also: Welche Zahlen haben von 2 den Abstand 3? Gehe von 2 aus drei Schritte nach links und drei Schritte nach rechts:',
        { bild: abstandBild(-3, 7, 2, 3, { titel: '|x − 2| = 3: x hat von 2 den Abstand 3', notiz: 'L = {−1; 5}' }) },
        'Probe: `|−1 − 2| = |−3| = 3` und `|5 − 2| = |3| = 3`.',
        'Bei `|x + 2| = 3` suchst du den Abstand zu −2, denn `x + 2 = x − (−2)`. Dann gilt `L = {−5; 1}`.',
        // Fallunterscheidung: freigegeben 17.12.2026
        'Steht beim Betrag noch etwas, z. B. bei `|x − 2| + 1 = 4`, formst du zuerst um, bis der Betrag allein steht: `|x − 2| = 3`. Dann machst du eine **Fallunterscheidung**: Der Term zwischen den Betragsstrichen hat von 0 den Abstand 3. Er ist also 3 oder −3. Vom Betrag führen zwei Pfeile zu zwei Spalten, in jeder Spalte formst du einen Fall um:',
        { fall: { weg: ['|x − 2| + 1 = 4 | − 1', '|x − 2| = 3'], faelle: [['x − 2 = 3 | + 2', 'x = 5'], ['x − 2 = −3 | + 2', 'x = −1']], loesung: [-1, 5] } },
        'Die Lösungsmenge enthält die Lösungen aus beiden Fällen.',
        '**Achtung:** Ein Abstand ist nie negativ. `|x − 2| = −1` hat keine Lösung: `L = { }`. `|x − 2| = 0` hat genau eine Lösung: `L = {2}`.',
        'In diesem Modul lernst du, Betragsgleichungen mit dem Abstand an der Zahlengeraden zu lösen und zu erkennen, wann es zwei, eine oder keine Lösung gibt.'
      ],
      videos: []   // { titel: '…', url: 'https://www.youtube.com/…' }
    },

    // Wissensspeicher: Reiter mit Blöcken (tabelle, liste, fehler, text, rechnung, weg). Der Reiter „Video“ erscheint erst, wenn Links in videos stehen.
    wissen: [
      { titel: 'Fachbegriffe', bloecke: [
        { typ: 'tabelle', spalten: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
          ['Betrag', 'Abstand einer Zahl zur 0; nie negativ', '`|−5| = 5`; `|5| = 5`'],
          ['Betragsstriche', 'Zeichen für den Betrag: | … |', '`|x|`'],
          ['Abstand', '`|x − a|` ist der Abstand von `x` zu `a`', '`|x − 2| = 3`: `x` hat von 2 den Abstand 3'],
          ['Betragsgleichung', 'Gleichung, in der `x` zwischen Betragsstrichen steht', '`|x − 2| = 3`'],
          ['Fallunterscheidung', '`|T| = b` mit `b > 0` heißt: `T = b` oder `T = −b`', '`|2x − 4| = 6`: `2x − 4 = 6` oder `2x − 4 = −6`']
        ] }
      ] },
      { titel: 'Vorgehen', bloecke: [
        { typ: 'liste', nummeriert: true, punkte: [
          'Umformen, bis der Betrag allein auf einer Seite steht, z. B. `|x − 1| + 2 = 7` | − 2.',
          'Als Abstand lesen: `|x − a| = b` heißt „`x` hat von `a` den Abstand `b`“. Bei `|x + a|` ist es der Abstand zu `−a`.',
          'An der Zahlengeraden von `a` aus `b` Schritte nach links und `b` Schritte nach rechts gehen.',
          'Anzahl der Lösungen: `b > 0` zwei Lösungen; `b = 0` eine Lösung; `b < 0` keine Lösung, `L = { }`.',
          'Lösungsmenge angeben, kleinere Zahl zuerst, und beide Lösungen durch Einsetzen prüfen.'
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
        { typ: 'liste', titel: 'Betragsgleichungen (zusätzlich zu den Schreibregeln für Terme und Gleichungen)', punkte: [
          'Wie bei Gleichungen: eine Gleichung pro Zeile; „=“ untereinander; Umformung rechts hinter „|“.',
          'Zwei Lösungen in der Lösungsmenge mit Semikolon, kleinere zuerst: `L = {−1; 5}`.',
          'Fallunterscheidung: Steht der Betrag allein, führen von ihm zwei Pfeile zu zwei Spalten „1. Fall“ und „2. Fall“; die Lösungsmenge darunter.'
        ] },
        { typ: 'weg', titel: 'Beispiel',
          zeilen: ['|x + 3| − 1 = 4 | + 1', '|x + 3| = 5'],
          faelle: [['x + 3 = 5 | − 3', 'x = 2'], ['x + 3 = −5 | − 3', 'x = −8']], loesung: [-8, 2],
          probe: '`x` hat von −3 den Abstand 5: `−3 − 5 = −8` und `−3 + 5 = 2`. Probe: `|−8 + 3| − 1 = 5 − 1 = 4` und `|2 + 3| − 1 = 5 − 1 = 4`.' }
      ] },
      { titel: 'Typische Fehler', bloecke: [
        { typ: 'fehler', eintraege: [
          { falsch: '`|−5| = −5`', richtig: '`|−5| = 5`', text: 'ein Abstand ist nie negativ' },
          { falsch: '`|x − 2| = 3`, also `L = {5}`', richtig: '`L = {−1; 5}`', text: 'es gibt eine Zahl links und eine rechts von 2' },
          { falsch: '`|x + 2| = 3`, also `L = {−1; 5}`', richtig: '`L = {−5; 1}`', text: 'bei `x + 2` ist es der Abstand zu −2' },
          { falsch: '`|x| = −4`, also `L = {−4; 4}`', richtig: '`L = { }`', text: 'kein Betrag ist −4' },
          { falsch: '`|x − 1| + 2 = 7`, also `L = {−6; 8}`', richtig: 'erst | − 2, dann `L = {−4; 6}`', text: 'der Betrag muss zuerst allein stehen' }
        ] }
      ] },
      { titel: 'Satzbausteine', bloecke: [
        { typ: 'liste', punkte: [
          '„Der Betrag von … ist …, weil … von 0 den Abstand … hat.“',
          '„x hat von … den Abstand …“',
          '„Die Gleichung hat zwei Lösungen / eine Lösung / keine Lösung, weil …“',
          '„Probe: Für x = … ergibt sich …“'
        ] }
      ] }
    ],

    videos: [],

    // Einstiegs-Check (ca. 3 min): beide richtig → Stufe 1 übersprungen
    einstieg: [
      { auftrag: 'Berechne `|−7|`.', teile: [{ typ: 'zahl', loesung: 7 }] },
      { auftrag: 'Bestimme die Lösungsmenge von `|x − 1| = 4`.', teile: [{ typ: 'menge', loesung: [-3, 5] }] }
    ],

    stufen: {
      /* ================= Stufe 1 (Grundlagen) – 5 XP je Teilaufgabe – ca. 20 min ================= */
      1: [
        // S1.1 (ca. 4 min)
        { titel: 'Beträge berechnen', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Berechne `|−6|`.', typ: 'zahl', loesung: 6,
              fehler: [{ wert: -6, text: 'Wie weit ist −6 von der 0 entfernt? Ein Abstand ist nie negativ.' }] },
            { auftrag: 'Berechne `|4|`.', typ: 'zahl', loesung: 4 },
            { auftrag: 'Berechne `|3 − 8|`.', typ: 'zahl', loesung: 5 }
          ],
          tipps: ['Der Betrag ist der Abstand zur 0. Er ist nie negativ. Rechne zuerst aus, was zwischen den Betragsstrichen steht.'] },

        // S1.2 (ca. 4 min)
        { titel: 'Betrag als Abstand', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Entscheide, welcher Satz zu `|x| = 5` passt.', typ: 'auswahl1',
              optionen: ['„`x` hat von 0 den Abstand 5.“', '„`x` ist 5.“', '„`x` ist −5.“'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Satz zu `|x − 3| = 2` passt.', typ: 'auswahl1',
              optionen: ['„`x` hat von 3 den Abstand 2.“', '„`x` hat von 2 den Abstand 3.“', '„`x` hat von −3 den Abstand 2.“'], richtig: [0] },
            { auftrag: 'Entscheide, welche Gleichung zu „`x` hat von 4 den Abstand 1“ passt.', typ: 'auswahl1',
              optionen: ['`|x − 4| = 1`', '`|x + 4| = 1`', '`|x − 1| = 4`'], richtig: [0] }
          ],
          tipps: ['`|x − a|` ist der Abstand von `x` zu `a`.'] },

        // S1.3 (ca. 5 min)
        { titel: 'Gleichungen der Form |x| = b', baustein: ['Prüfen'],
          teile: [
            { auftrag: 'Bestimme die Lösungsmenge von `|x| = 6`.', typ: 'menge', loesung: [-6, 6],
              fehler: [{ menge: [6], text: 'Auch eine Zahl links von der 0 hat den Abstand 6.' }] },
            { auftrag: 'Bestimme die Lösungsmenge von `|x| = 0`.', typ: 'menge', loesung: 0 },
            { auftrag: 'Bestimme die Lösungsmenge von `|x| = −2`.', typ: 'menge', loesung: 'keine',
              fehler: [{ menge: [-2, 2], text: 'Setze 2 ein: |2| = 2, nicht −2. Kann ein Abstand negativ sein?' }] }
          ],
          tipps: ['Welche Zahlen haben von 0 den gesuchten Abstand? Ein Abstand ist nie negativ.'] },

        // S1.4 (ca. 7 min) – Bildauswahl, Lösungsmenge und Zahl
        { titel: 'Abstand an der Zahlengeraden', baustein: ['Sprache'],
          teile: [
            { auftrag: 'Entscheide, welches Bild zu `|x − 2| = 3` passt.', typ: 'auswahl1',
              optionen: [{ bild: abstandBild(-4, 6, 2, 3) }, { bild: abstandBild(-4, 6, 0, 3) }, { bild: abstandBild(-4, 6, 3, 2) }], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge von `|x − 2| = 3`.', typ: 'menge', loesung: [-1, 5] },
            { auftrag: 'Bestimme die Lösungsmenge von `|x − 5| = 1`.', typ: 'menge', loesung: [4, 6] },
            { auftrag: 'Prüfe eine Lösung aus c): Setze `x = 4` in `|x − 5|` ein und berechne.', typ: 'zahl', loesung: 1 }
          ],
          tipps: ['Gehe von der Zahl hinter dem Minus aus gleich viele Schritte nach links und nach rechts.'] }
      ],

      /* ================= Stufe 2 (Mindestniveau) – 5 XP je Teilaufgabe bzw. je richtige Zeile – ca. 26 min ================= */
      2: [
        // S2.1 (ca. 6 min)
        { titel: 'Abstand zu einer negativen Zahl', baustein: ['Sprache'],
          text: '`|x + 2| = 3`',
          teile: [
            { auftrag: 'Entscheide, von welcher Zahl `x` den Abstand 3 hat.', typ: 'auswahl1', optionen: ['`−2`', '`2`', '`3`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: [-5, 1],
              fehler: [{ menge: [-1, 5], text: 'Du hast den Abstand zu 2 genommen. Bei x + 2 ist es der Abstand zu −2.' }] },
            { auftrag: 'Prüfe eine Lösung: Setze `x = −5` in `|x + 2|` ein und berechne.', typ: 'zahl', loesung: 3 }
          ],
          tipps: ['`x + 2 = x − (−2)`. Gesucht ist also der Abstand zu −2.'],
          variante: {
            text: '`|x + 4| = 1`',
            teile: [
              { auftrag: 'Entscheide, von welcher Zahl `x` den Abstand 1 hat.', typ: 'auswahl1', optionen: ['`−4`', '`4`', '`1`'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: [-5, -3],
                fehler: [{ menge: [3, 5], text: 'Du hast den Abstand zu 4 genommen. Bei x + 4 ist es der Abstand zu −4.' }] },
              { auftrag: 'Prüfe eine Lösung: Setze `x = −5` in `|x + 4|` ein und berechne.', typ: 'zahl', loesung: 1 }
            ] } },

        // S2.2 (ca. 8 min) – Lösungsweg-Eingabe, XP je richtige Zeile
        { titel: 'Erst umformen', baustein: ['Umformen'],
          // Erklärung der Fallunterscheidung: freigegeben 17.12.2026
          erklaerung: 'Steht der Betrag allein, z. B. `|x − 3| = 4`, tippst du auf **Fallunterscheidung**. Der Term zwischen den Betragsstrichen hat von 0 den Abstand 4. Er ist also 4 oder −4. Vom Betrag führen zwei Pfeile zu zwei Spalten: 1. Fall `x − 3 = 4`, 2. Fall `x − 3 = −4`. Jeden Fall formst du für sich um. Die Lösungsmenge enthält die Lösungen aus beiden Fällen.',
          anzeigeFall: { weg: ['|x − 3| = 4'], faelle: [['x − 3 = 4 | + 3', 'x = 7'], ['x − 3 = −4 | + 3', 'x = −1']], loesung: [-1, 7] },
          auftrag: AUFTRAG_S22,
          teile: [
            { auftrag: '`|x − 1| + 2 = 7`', typ: 'weg', start: '|x − 1| + 2 = 7', zeilen: 6,
              weg: ['|x − 1| + 2 = 7 | − 2', '|x − 1| = 5'],
              faelle: [['x − 1 = 5 | + 1', 'x = 6'], ['x − 1 = −5 | + 1', 'x = −4']],
              fehler: [{ menge: [-6, 8], text: 'Der Betrag muss zuerst allein stehen. Subtrahiere 2.' }] },
            { auftrag: '`3 · |x| = 12`', typ: 'weg', start: '3 · |x| = 12', zeilen: 4,
              weg: ['3 · |x| = 12 | : 3', '|x| = 4'],
              faelle: [['x = 4'], ['x = −4']] },
            { auftrag: '`2 · |x + 3| − 1 = 9`', typ: 'weg', start: '2 · |x + 3| − 1 = 9', zeilen: 7,
              weg: ['2 · |x + 3| − 1 = 9 | + 1', '2 · |x + 3| = 10 | : 2', '|x + 3| = 5'],
              faelle: [['x + 3 = 5 | − 3', 'x = 2'], ['x + 3 = −5 | − 3', 'x = −8']] },
            { auftrag: '`|x − 4| + 6 = 2`', typ: 'weg', start: '|x − 4| + 6 = 2', zeilen: 2,
              weg: ['|x − 4| + 6 = 2 | − 6', '|x − 4| = −4', 'L = { }'] }
          ],
          tipps: ['Behandle den Betrag wie eine Variable und bringe ihn allein auf eine Seite. Dann lies ihn als Abstand.'],
          variante: {
            auftrag: AUFTRAG_S22,
            teile: [
              { auftrag: '`|x − 3| + 4 = 6`', typ: 'weg', start: '|x − 3| + 4 = 6', zeilen: 6,
                weg: ['|x − 3| + 4 = 6 | − 4', '|x − 3| = 2'],
                faelle: [['x − 3 = 2 | + 3', 'x = 5'], ['x − 3 = −2 | + 3', 'x = 1']],
                fehler: [{ menge: [-3, 9], text: 'Der Betrag muss zuerst allein stehen. Subtrahiere 4.' }] },
              { auftrag: '`2 · |x| = 14`', typ: 'weg', start: '2 · |x| = 14', zeilen: 4,
                weg: ['2 · |x| = 14 | : 2', '|x| = 7'],
                faelle: [['x = 7'], ['x = −7']] },
              { auftrag: '`3 · |x + 1| − 2 = 10`', typ: 'weg', start: '3 · |x + 1| − 2 = 10', zeilen: 7,
                weg: ['3 · |x + 1| − 2 = 10 | + 2', '3 · |x + 1| = 12 | : 3', '|x + 1| = 4'],
                faelle: [['x + 1 = 4 | − 1', 'x = 3'], ['x + 1 = −4 | − 1', 'x = −5']] },
              { auftrag: '`|x + 2| + 5 = 1`', typ: 'weg', start: '|x + 2| + 5 = 1', zeilen: 2,
                weg: ['|x + 2| + 5 = 1 | − 5', '|x + 2| = −4', 'L = { }'] }
            ] } },

        // S2.3 (ca. 5 min)
        { titel: 'Zwei, eine oder keine Lösung?', baustein: ['Prüfen'],
          teile: [
            { auftrag: 'Entscheide, wie viele Lösungen `|x − 7| = 0` hat.', typ: 'auswahl1', optionen: ['eine', 'zwei', 'keine'], richtig: [0] },
            { auftrag: 'Entscheide, wie viele Lösungen `|x + 1| = 3` hat.', typ: 'auswahl1', optionen: ['zwei', 'eine', 'keine'], richtig: [0] },
            { auftrag: 'Entscheide, wie viele Lösungen `|x| + 5 = 2` hat.', typ: 'auswahl1', optionen: ['keine', 'eine', 'zwei'], richtig: [0] },
            { auftrag: 'Entscheide, welcher Satz stimmt.', typ: 'auswahl1', optionen: [
              '„`|x − a| = b` hat keine Lösung, wenn `b` negativ ist.“', '„`|x − a| = b` hat keine Lösung, wenn `a` negativ ist.“',
              '„`|x − a| = b` hat keine Lösung, wenn `b = 0` ist.“'], richtig: [0] }
          ],
          tipps: ['Ein Abstand ist nie negativ. Den Abstand 0 zu `a` hat nur `a` selbst.'],
          variante: {
            teile: [
              { auftrag: 'Entscheide, wie viele Lösungen `|x + 3| = 0` hat.', typ: 'auswahl1', optionen: ['eine', 'zwei', 'keine'], richtig: [0] },
              { auftrag: 'Entscheide, wie viele Lösungen `|x − 2| = 6` hat.', typ: 'auswahl1', optionen: ['zwei', 'eine', 'keine'], richtig: [0] },
              { auftrag: 'Entscheide, wie viele Lösungen `|x| + 4 = 1` hat.', typ: 'auswahl1', optionen: ['keine', 'eine', 'zwei'], richtig: [0] },
              { auftrag: 'Entscheide, welcher Satz stimmt.', typ: 'auswahl1', optionen: [
                '„`|x − a| = b` hat keine Lösung, wenn `b` negativ ist.“', '„`|x − a| = b` hat keine Lösung, wenn `a` negativ ist.“',
                '„`|x − a| = b` hat keine Lösung, wenn `b = 0` ist.“'], richtig: [0] }
            ] } },

        // S2.4 (ca. 7 min)
        { titel: 'Kühlschrank', baustein: ['Situation'],
          text: 'Im Kühlschrank sollen 4 °C sein. Alvas Thermometer zeigt einen Wert, der um 3 °C von 4 °C abweicht. `x` steht für die angezeigte Temperatur in °C.',
          teile: [
            { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1', optionen: ['`|x − 4| = 3`', '`|x + 4| = 3`', '`|x − 3| = 4`'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: [1, 7] },
            { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
              '„Das Thermometer zeigt 1 °C oder 7 °C.“', '„Das Thermometer zeigt 7 °C.“', '„Das Thermometer zeigt −1 °C oder 7 °C.“'], richtig: [0] }
          ],
          tipps: ['„Weicht um 3 °C ab“ bedeutet: Der Abstand zu 4 ist 3.'],
          variante: {
            text: 'Eine Packung Nudeln soll 500 g wiegen. Bjarnes Packung weicht um 15 g davon ab. `x` steht für das Gewicht in g.',
            teile: [
              { auftrag: 'Entscheide, welche Gleichung passt.', typ: 'auswahl1', optionen: ['`|x − 500| = 15`', '`|x + 500| = 15`', '`|x − 15| = 500`'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: [485, 515] },
              { auftrag: 'Entscheide, welcher Antwortsatz passt.', typ: 'auswahl1', optionen: [
                '„Die Packung wiegt 485 g oder 515 g.“', '„Die Packung wiegt 515 g.“', '„Die Packung wiegt −485 g oder 515 g.“'], richtig: [0] }
            ] } }
      ],

      /* ================= Stufe 3 (Vertiefung) – 10 XP je Teilaufgabe bzw. je richtige Zeile – ca. 18 min ================= */
      3: [
        // S3.1 (ca. 8 min) – Auswahl und Lösungsweg mit Fallunterscheidung
        // Titel, Erklärung und Auftrag b: Entscheidung der Lehrkraft (16.12.2026) – die Fallunterscheidung kennen die SuS
        // schon aus S2.2; hier geht es um Terme wie 2x − 4 zwischen den Betragsstrichen. Texte: freigegeben 17.12.2026.
        { titel: 'Komplexere Betragsgleichungen', baustein: ['Umformen'],
          erklaerung: 'Zwischen den Betragsstrichen steht jetzt mehr als `x − a`, z. B. `2x − 4`. Den Abstand kannst du dann nicht mehr direkt an der Zahlengeraden ablesen. Die Fallunterscheidung hilft weiter: Der ganze Term zwischen den Betragsstrichen ist 6 oder −6.',
          text: '`|2x − 4| = 6`',
          teile: [
            { auftrag: 'Entscheide, welche zwei Gleichungen zu `|2x − 4| = 6` gehören.', typ: 'auswahl1', optionen: [
              '`2x − 4 = 6` und `2x − 4 = −6`', '`2x − 4 = 6` und `2x + 4 = 6`', '`2x = 10` und `2x = −10`'], richtig: [0] },
            { auftrag: AUFTRAG_S31B, typ: 'weg', start: '|2x − 4| = 6', zeilen: 7,
              weg: ['|2x − 4| = 6'],
              faelle: [['2x − 4 = 6 | + 4', '2x = 10 | : 2', 'x = 5'], ['2x − 4 = −6 | + 4', '2x = −2 | : 2', 'x = −1']] }
          ],
          tipps: ['Der Term `2x − 4` hat von 0 den Abstand 6.', 'Bestimme `x` in beiden Gleichungen wie in M5.'],
          variante: {
            text: '`|3x + 3| = 9`',
            teile: [
              { auftrag: 'Entscheide, welche zwei Gleichungen zu `|3x + 3| = 9` gehören.', typ: 'auswahl1', optionen: [
                '`3x + 3 = 9` und `3x + 3 = −9`', '`3x + 3 = 9` und `3x − 3 = 9`', '`3x = 6` und `3x = −6`'], richtig: [0] },
              { auftrag: AUFTRAG_S31B, typ: 'weg', start: '|3x + 3| = 9', zeilen: 7,
                weg: ['|3x + 3| = 9'],
                faelle: [['3x + 3 = 9 | − 3', '3x = 6 | : 3', 'x = 2'], ['3x + 3 = −9 | − 3', '3x = −12 | : 3', 'x = −4']] }
            ] } },

        // S3.2 (ca. 5 min)
        { titel: 'Gleicher Abstand zu zwei Zahlen', baustein: ['Sprache'],
          text: '`|x − 1| = |x − 5|`',
          teile: [
            { auftrag: 'Entscheide, welcher Satz zur Gleichung passt.', typ: 'auswahl1', optionen: [
              '„`x` hat von 1 und von 5 denselben Abstand.“', '„`x` hat von 1 den Abstand 5.“', '„`x` liegt zwischen 1 und 5.“'], richtig: [0] },
            { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 3 },
            { auftrag: 'Prüfe dein Ergebnis: Berechne `|x − 1|` für deine Lösung.', typ: 'zahl', loesung: 2 }
          ],
          tipps: ['Markiere 1 und 5 an der Zahlengeraden.', 'Die gesuchte Zahl liegt genau in der Mitte.'],
          variante: {
            text: '`|x + 2| = |x − 4|`',
            teile: [
              { auftrag: 'Entscheide, welcher Satz zur Gleichung passt.', typ: 'auswahl1', optionen: [
                '„`x` hat von −2 und von 4 denselben Abstand.“', '„`x` hat von 2 und von 4 denselben Abstand.“', '„`x` hat von −2 den Abstand 4.“'], richtig: [0] },
              { auftrag: 'Bestimme die Lösungsmenge.', typ: 'menge', loesung: 1 },
              { auftrag: 'Prüfe dein Ergebnis: Berechne `|x + 2|` für deine Lösung.', typ: 'zahl', loesung: 3 }
            ] } },

        // S3.3 (ca. 5 min)
        { titel: 'Bjarnes Fehler', baustein: ['Prüfen'],
          text: 'Bjarne rechnet so:',
          anzeigeWeg: ['|x + 3| − 2 = 4 | + 2', '|x + 3| = 6', 'x + 3 = 6 | − 3', 'x = 3', 'L = {3}'], anzeigeNummern: true,
          teile: [
            { auftrag: 'Entscheide, welcher Satz Bjarnes Fehler beschreibt.', typ: 'auswahl1', optionen: [
              '„Er hat den zweiten Fall `x + 3 = −6` vergessen.“', '„Er hat in Zeile 1 falsch umgeformt.“', '„In Zeile 3 hätte er + 3 rechnen müssen.“'], richtig: [0] },
            { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: [-9, 3] },
            { auftrag: 'Prüfe die fehlende Lösung: Berechne `|x + 3| − 2` für `x = −9`.', typ: 'zahl', loesung: 4 }
          ],
          tipps: ['Welche Zahlen haben von 0 den Abstand 6?', 'Auch `x + 3 = −6` ist möglich.'],
          variante: {
            text: 'Bjarne rechnet so:',
            anzeigeWeg: ['|x − 2| + 1 = 5 | − 1', '|x − 2| = 4', 'x − 2 = 4 | + 2', 'x = 6', 'L = {6}'], anzeigeNummern: true,
            teile: [
              { auftrag: 'Entscheide, welcher Satz Bjarnes Fehler beschreibt.', typ: 'auswahl1', optionen: [
                '„Er hat den zweiten Fall `x − 2 = −4` vergessen.“', '„Er hat in Zeile 1 falsch umgeformt.“', '„In Zeile 3 hätte er − 2 rechnen müssen.“'], richtig: [0] },
              { auftrag: 'Bestimme die richtige Lösungsmenge.', typ: 'menge', loesung: [-2, 6] },
              { auftrag: 'Prüfe die fehlende Lösung: Berechne `|x − 2| + 1` für `x = −2`.', typ: 'zahl', loesung: 5 }
            ] } }
      ]
    },

    // Laut inhalte/M9.md keine Reserve-Aufgaben.
    reserve: [],

    // Portfolio-Aufgabe (Papier). Wird in der App NICHT angezeigt – dort steht nur der Verweis aufs Portfolio.
    portfolio: {
      zeit: 'ca. 25 min',
      aufgaben: [
        'Zeichne an einer Zahlengeraden alle Zahlen ein, die von 3 den Abstand 4 haben. Gib die passende Betragsgleichung und ihre Lösungsmenge an. (ca. 6 min)',
        'Stelle die Gleichung |x + 1| = 2 ebenso an einer Zahlengeraden dar. Bestimme die Lösungsmenge. (ca. 5 min)',
        'Untersuche die Gleichungen |x − 3| = 0 und |x − 3| = −1 an einer Zahlengeraden. Gib jeweils die Lösungsmenge an. (ca. 5 min)',
        'Erkläre mithilfe der Zahlengeraden, wann eine Gleichung |x − a| = b zwei Lösungen, eine Lösung oder keine Lösung hat. Verwende die Fachbegriffe Betrag und Abstand. (ca. 9 min)'
      ],
      loesungen: [
        '1.: `|x − 3| = 4`; `L = {−1; 7}`',
        '2.: Abstand zu −1; `L = {−3; 1}`',
        '3.: `L = {3}`; `L = { }`',
        '4.: `b > 0`: zwei Zahlen links und rechts von `a`; `b = 0`: nur `a` selbst; `b < 0`: kein Abstand ist negativ'
      ],
      satzbausteine: [
        '„x hat von … den Abstand …“',
        '„An der Zahlengeraden sieht man, dass …“',
        '„Die Gleichung hat keine Lösung, weil ein Betrag …“'
      ],
      checkliste: ['drei Zahlengeraden mit Startzahl und Abstand', 'Betragsgleichung zu 1.', 'Lösungsmengen mit kleinerer Zahl zuerst',
        'alle drei Fälle (zwei, eine, keine Lösung) erklärt', 'Fachbegriffe Betrag und Abstand', 'ganze Sätze']
    }
  });
})();
