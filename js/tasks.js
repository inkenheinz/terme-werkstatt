/* Terme-Werkstatt – Darstellung und Prüfung der Teilaufgaben (Aufgabentypen) und Bilder. */
(function (TW) {
  'use strict';

  var T = function () { return TW.term; };
  var BUCHSTABEN = 'abcdefgh';

  function el(tag, klasse, html) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function mischen(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var h = a[i]; a[i] = a[j]; a[j] = h;
    }
    return a;
  }

  function indizes(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  function zahlHTML(v) {
    var r = Math.round(v * 1e6) / 1e6;
    return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ',');
  }

  // Zahl lesen: Dezimalkomma; ab M8 auch ein Bruch wie 3/4 oder −2/3
  function leseZahl(s) {
    var b = /^(-?)(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/.exec(String(s).replace(/[−–]/g, '-').replace(/\s+/g, ''));
    if (b) {
      var nenner = parseFloat(b[3].replace(',', '.'));
      return nenner ? (b[1] ? -1 : 1) * parseFloat(b[2].replace(',', '.')) / nenner : null;
    }
    var t = String(s).replace(/−/g, '-').replace(',', '.').trim();
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
    return parseFloat(t);
  }

  function fastGleich(u, v) { return Math.abs(u - v) < 1e-9 * Math.max(1, Math.abs(u), Math.abs(v)); }

  /* ---------- Vorbereitung: IDs vergeben ---------- */
  function vorbereiten() {
    TW.modules.forEach(function (m) {
      if (m._bereit) return;
      m._bereit = true;
      (m.einstieg || []).forEach(function (a, i) {
        a.id = m.id + '-E-' + BUCHSTABEN[i]; a.modul = m.id; a.stufe = 0; a.nr = BUCHSTABEN[i];
      });
      [1, 2, 3].forEach(function (s) {
        (m.stufen[s] || []).forEach(function (a, i) {
          a.id = m.id + '-' + s + '-' + (i + 1); a.modul = m.id; a.stufe = s; a.nr = i + 1;
          [a, a.variante].filter(Boolean).forEach(function (f) {
            // Steht „mehrere richtig“ schon im Auftrag, entfällt der Hinweis bei der Mehrfachauswahl.
            var gesagt = /mehrere richtig/.test(f.auftrag || '');
            f.teile.forEach(function (t) { if (gesagt) t.ohneHinweis = true; });
          });
        });
      });
      // Bruchgleichungen (ab M8, bruch: true im Modul): Tastatur mit Bruchstrich und „;“, Umformungen mit x („| · x“)
      // Betragsgleichungen (ab M9, betrag: true im Modul): Tastatur mit Betragsstrich „|“ und „;“
      if (m.bruch || m.betrag) {
        var art = m.bruch ? 'bruch' : 'betrag';
        var alle = (m.einstieg || []).slice();
        [1, 2, 3].forEach(function (s) { (m.stufen[s] || []).forEach(function (a) { alle.push(a); if (a.variante) alle.push(a.variante); }); });
        alle.forEach(function (f) { f.teile.forEach(function (t) { t[art] = true; (t.felder || []).forEach(function (u) { u[art] = true; }); }); });
      }
    });
  }

  function modul(id) {
    for (var i = 0; i < TW.modules.length; i++) if (TW.modules[i].id === id) return TW.modules[i];
    return null;
  }

  function aufgabe(id) {
    var teile = id.split('-');
    var m = modul(teile[0]);
    if (!m) return null;
    var liste = teile[1] === 'E' ? m.einstieg : m.stufen[teile[1]];
    var a = null;
    (liste || []).forEach(function (x) { if (x.id === id) a = x; });
    return a;
  }

  /* ---------- Teil-Renderer ----------
     Jeder Renderer liefert { el, felder[], pruefen() -> {status:'ok'|'falsch'|'unvollstaendig', meldung}, loesungHTML() } */

  function rZahl(teil) {
    var box = el('div', 'teil teil-zahl');
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    var zeile = el('div', 'feld-zeile');
    var f = new TW.eingabe.Feld('zahl', 'Zahl');
    zeile.appendChild(f.el);
    if (teil.einheit) zeile.appendChild(el('span', 'einheit', T().esc(teil.einheit)));
    box.appendChild(zeile);
    return {
      el: box, felder: [f],
      pruefen: function () {
        if (f.wert === '') return { status: 'unvollstaendig', meldung: 'Gib eine Zahl ein.' };
        var z = leseZahl(f.wert);
        if (z === null) return { status: 'unvollstaendig', meldung: '„' + f.wert + '“ ist keine Zahl.' };
        // bedingung (ab M7): Jede Zahl ist richtig, die die (Un-)Gleichung erfüllt – Prüfung durch Einsetzen
        var ok = teil.bedingung ? erfuellt(teil.bedingung, z) : fastGleich(z, teil.loesung);
        f.el.classList.toggle('falsch', !ok);
        // Gezielte Rückmeldung (ab M9): fehler: [{ wert: −6, text }]
        var gezielt = !ok && (teil.fehler || []).filter(function (e) { return fastGleich(z, e.wert); })[0];
        return { status: ok ? 'ok' : 'falsch', meldung: gezielt ? gezielt.text : '' };
      },
      loesungHTML: function () {
        if (teil.weg) return rechnungHTML(teil.weg);   // Rechenweg Zeile für Zeile (ab M4: geschickt rechnen)
        if (teil.loesungText) return T().textHTML(teil.loesungText);   // z. B. „0,75 (auch 3/4)“ (ab M8)
        return (teil.label ? T().textHTML(teil.label) + ' ' : '') + '<span class="term">' + zahlHTML(teil.loesung) + '</span>' +
          (teil.einheit ? ' ' + T().esc(teil.einheit) : '');
      }
    };
  }

  // Erfüllt x = z die (Un-)Gleichung text (z. B. '2x − 1 ≥ 9')? Auch Doppelungleichungen wie '−1 < 2x + 3 ≤ 9'.
  function erfuellt(text, z) {
    var s = String(text).replace(/<=/g, '≤').replace(/>=/g, '≥'), teile = [], akt = '';
    for (var i = 0; i < s.length; i++) {
      if ('=<>≤≥'.indexOf(s[i]) >= 0) { teile.push(akt, s[i]); akt = ''; } else akt += s[i];
    }
    teile.push(akt);
    var werte = teile.filter(function (t, k) { return k % 2 === 0; }).map(function (t) { return T().evaluate(T().parse(t), { x: z }); });
    for (var k = 1; k < teile.length; k += 2) if (!relGilt(werte[(k - 1) / 2], teile[k], werte[(k + 1) / 2])) return false;
    return true;
  }

  function rAuswahl(teil) {
    var mehrere = teil.typ === 'auswahlN';
    var box = el('div', 'teil teil-auswahl');
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    if (mehrere && !teil.ohneHinweis) box.appendChild(el('div', 'teil-hinweis', 'Mehrere Antworten können richtig sein.'));
    var liste = el('div', 'optionen');
    var gewaehlt = {};
    var knoepfe = [];
    var reihenfolge = indizes(teil.optionen.length);
    if (!teil.fest) reihenfolge = mischen(reihenfolge);
    // Bildauswahl (ab M7): Option als { bild: {...} } → Bild statt Text
    function optionHTML(o) { return o && o.bild ? bildSVG(o.bild) : T().textHTML(o); }
    if (teil.optionen.some(function (o) { return o && o.bild; })) liste.classList.add('optionen-bild');
    reihenfolge.forEach(function (i) {
      var b = el('button', 'option' + (teil.optionen[i] && teil.optionen[i].bild ? ' option-bild' : ''), optionHTML(teil.optionen[i]));
      if (teil.optionen[i] && teil.optionen[i].bild) b.setAttribute('aria-label', teil.optionen[i].bild.alt || 'Bild');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (box.classList.contains('gesperrt')) return;
        if (!mehrere) { gewaehlt = {}; knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', 'false'); }); }
        gewaehlt[i] = !gewaehlt[i];
        b.setAttribute('aria-pressed', gewaehlt[i] ? 'true' : 'false');
        box.classList.remove('falsch');
      });
      knoepfe.push(b);
      liste.appendChild(b);
    });
    box.appendChild(liste);
    return {
      el: box, felder: [],
      pruefen: function () {
        var wahl = Object.keys(gewaehlt).filter(function (k) { return gewaehlt[k]; }).map(Number).sort();
        if (wahl.length === 0) return { status: 'unvollstaendig', meldung: mehrere ? 'Wähle mindestens eine Antwort aus.' : 'Wähle eine Antwort aus.' };
        var ok = wahl.join(',') === teil.richtig.slice().sort().join(',');
        box.classList.toggle('falsch', !ok);
        // Gezielte Rückmeldung zu einer bestimmten falschen Option (ab M6): rueckmeldung: { Index: 'Text' }
        var gezielt = !ok && !mehrere && teil.rueckmeldung && teil.rueckmeldung[wahl[0]];
        return { status: ok ? 'ok' : 'falsch', meldung: ok ? '' : (gezielt || (mehrere ? 'Noch nicht ganz richtig.' : '')) };
      },
      loesungHTML: function () {
        return (teil.label ? T().textHTML(teil.label) + ' ' : '') +
          teil.richtig.map(function (i) { return optionHTML(teil.optionen[i]); }).join('; ');
      }
    };
  }

  // Zuordnen mit Chips je Zeile (z. B. Term → Rechenart). Die rechten Begriffe dürfen mehrfach vorkommen.
  function rZuordnen(teil) {
    var box = el('div', 'teil teil-zuordnen');
    box.appendChild(el('div', 'teil-hinweis', teil.hinweis || 'Tippe bei jedem Teil auf den passenden Fachbegriff.'));
    var wahl = [];
    var zeilen = [];
    var rechtsReihenfolge = indizes(teil.rechts.length);
    if (!teil.rechtsFest) rechtsReihenfolge = mischen(rechtsReihenfolge);
    var linksReihenfolge = indizes(teil.links.length);
    if (teil.linksMischen) linksReihenfolge = mischen(linksReihenfolge);
    linksReihenfolge.forEach(function (li) {
      var zeile = el('div', 'zuordnen-zeile');
      zeile.appendChild(el('div', 'zuordnen-links', T().textHTML(teil.links[li])));
      var chips = el('div', 'chips');
      var knoepfe = [];
      rechtsReihenfolge.forEach(function (ri) {
        var b = el('button', 'chip', T().textHTML(teil.rechts[ri]));
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () {
          if (box.classList.contains('gesperrt')) return;
          wahl[li] = ri;
          knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true');
          zeile.classList.remove('falsch');
        });
        knoepfe.push(b);
        chips.appendChild(b);
      });
      zeile.appendChild(chips);
      zeilen[li] = zeile;
      box.appendChild(zeile);
    });
    return {
      el: box, felder: [],
      pruefen: function () {
        for (var i = 0; i < teil.links.length; i++) {
          if (wahl[i] === undefined) return { status: 'unvollstaendig', meldung: 'Wähle in jeder Zeile eine Antwort.' };
        }
        var ok = true;
        teil.paare.forEach(function (ri, li) {
          var r = wahl[li] === ri;
          zeilen[li].classList.toggle('falsch', !r);
          if (!r) ok = false;
        });
        return { status: ok ? 'ok' : 'falsch', meldung: ok ? '' : 'Die rot markierten Zeilen stimmen noch nicht.' };
      },
      loesungHTML: function () {
        return teil.links.map(function (l, li) { return T().textHTML(l) + ' → ' + T().textHTML(teil.rechts[teil.paare[li]]); }).join('<br>');
      }
    };
  }

  /* Zuordnen mit Karten. Karten können übrig bleiben. Bedienung in beliebiger Reihenfolge:
     – Karte auf einen Term ziehen,
     – oder Karte antippen und dann den Term (bzw. erst den Term, dann die Karte).
     Eine Karte, die schon bei einem Term liegt, wird beim neuen Zuordnen dort entfernt. */
  /* Ziehen mit Finger oder Maus (Pointer-Events). Ab 8 px Bewegung gilt es als Ziehen, sonst als Antippen.
     o: { gesperrt(), selektor (CSS der Ziele), erlaubt(zielEl), ablegen(zielEl) } */
  function ziehbar(b, o) {
    var start = null, geist = null, ziel = null;
    // Bewegung und Loslassen auf Dokument-Ebene verfolgen (die Maus ist beim Ziehen nicht mehr über der Karte)
    b.addEventListener('pointerdown', function (e) {
      if (o.gesperrt() || (e.pointerType === 'mouse' && e.button !== 0)) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      document.addEventListener('pointermove', bewegen, { passive: false });
      document.addEventListener('pointerup', ende);
      document.addEventListener('pointercancel', ende);
    });
    function bewegen(e) {
      if (!start || e.pointerId !== start.id) return;
      if (!geist) {
        if (Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) < 8) return;
        var r = b.getBoundingClientRect();
        geist = b.cloneNode(true);
        geist.className = 'karte-wahl karte-geist';
        geist.style.width = r.width + 'px';
        document.body.appendChild(geist);
        b.classList.add('wird-gezogen');
      }
      e.preventDefault();
      geist.style.left = (e.clientX - 20) + 'px';
      geist.style.top = (e.clientY - 20) + 'px';
      geist.style.visibility = 'hidden';
      var unter = document.elementFromPoint(e.clientX, e.clientY);
      geist.style.visibility = '';
      var z = unter && unter.closest ? unter.closest(o.selektor) : null;
      if (z && !o.erlaubt(z)) z = null;
      if (ziel !== z) {
        if (ziel) ziel.classList.remove('ziel');
        ziel = z;
        if (ziel) ziel.classList.add('ziel');
      }
    }
    function ende(e) {
      if (!start || e.pointerId !== start.id) return;
      document.removeEventListener('pointermove', bewegen);
      document.removeEventListener('pointerup', ende);
      document.removeEventListener('pointercancel', ende);
      if (geist) {
        geist.remove();
        b.classList.remove('wird-gezogen');
        b._gezogen = true;           // folgenden Klick ignorieren
        setTimeout(function () { b._gezogen = false; }, 400);
        if (ziel) { ziel.classList.remove('ziel'); o.ablegen(ziel); }
      }
      start = null; geist = null; ziel = null;
    }
  }

  function rKarten(teil) {
    var box = el('div', 'teil teil-karten');
    box.appendChild(el('div', 'teil-hinweis', 'Ziehe jede passende Beschreibung auf ihren Term – oder tippe die Beschreibung und dann den Term an.'));
    var wahl = [];              // wahl[termIndex] = kartenIndex
    var aktivTerm = null, aktivKarte = null;
    var zeilen = [];
    var slots = [];
    function gesperrt() { return box.classList.contains('gesperrt'); }

    function zuordnen(ki, li) {
      wahl.forEach(function (w, i) { if (w === ki) wahl[i] = undefined; });
      wahl[li] = ki;
      zeilen[li].classList.remove('falsch');
      aktivTerm = null; aktivKarte = null;
      zeichnen();
    }

    var termListe = el('div', 'karten-terme');
    teil.links.forEach(function (l, li) {
      var z = el('button', 'karten-zeile');
      z.type = 'button';
      z.innerHTML = '<span class="karten-term">' + T().textHTML(l) + '</span>';
      var slot = el('span', 'karten-slot');
      z.appendChild(slot);
      z.addEventListener('click', function () {
        if (gesperrt()) return;
        if (aktivKarte !== null) return zuordnen(aktivKarte, li);
        aktivTerm = aktivTerm === li ? null : li;
        zeichnen();
      });
      z.dataset.term = li;
      zeilen.push(z);
      slots.push(slot);
      termListe.appendChild(z);
    });
    box.appendChild(termListe);
    box.appendChild(el('div', 'teil-hinweis karten-titel', 'Beschreibungen'));
    var kartenListe = el('div', 'karten-liste');
    var kartenKnoepfe = [];
    mischen(indizes(teil.karten.length)).forEach(function (ki) {
      var b = el('button', 'karte-wahl', T().textHTML(teil.karten[ki]));
      b.type = 'button';
      b.addEventListener('click', function () {
        if (gesperrt() || b._gezogen) { b._gezogen = false; return; }
        if (aktivTerm !== null) return zuordnen(ki, aktivTerm);
        aktivKarte = aktivKarte === ki ? null : ki;
        zeichnen();
      });
      ziehbar(b, { gesperrt: gesperrt, selektor: '.karten-zeile',
        erlaubt: function (z) { return zeilen.indexOf(z) >= 0; },
        ablegen: function (z) { zuordnen(ki, Number(z.dataset.term)); } });
      kartenKnoepfe[ki] = b;
      kartenListe.appendChild(b);
    });
    box.appendChild(kartenListe);

    function zeichnen() {
      zeilen.forEach(function (z, li) {
        z.classList.toggle('aktiv', li === aktivTerm && !gesperrt());
        slots[li].innerHTML = wahl[li] === undefined ? '<span class="gedaempft">Beschreibung hierher ziehen</span>' : T().textHTML(teil.karten[wahl[li]]);
      });
      kartenKnoepfe.forEach(function (b, ki) {
        b.classList.toggle('benutzt', wahl.indexOf(ki) >= 0);
        b.classList.toggle('gewaehlt', ki === aktivKarte && !gesperrt());
      });
    }
    zeichnen();

    return {
      el: box, felder: [],
      pruefen: function () {
        for (var i = 0; i < teil.links.length; i++) {
          if (wahl[i] === undefined) return { status: 'unvollstaendig', meldung: 'Wähle für jeden Term eine Beschreibung.' };
        }
        var ok = true;
        teil.paare.forEach(function (ki, li) {
          var r = wahl[li] === ki;
          zeilen[li].classList.toggle('falsch', !r);
          if (!r) ok = false;
        });
        return { status: ok ? 'ok' : 'falsch', meldung: ok ? '' : 'Die rot markierten Zuordnungen stimmen noch nicht.' };
      },
      loesungHTML: function () {
        var benutzt = teil.paare;
        var uebrig = indizes(teil.karten.length).filter(function (k) { return benutzt.indexOf(k) < 0; });
        return teil.links.map(function (l, li) { return T().textHTML(l) + ' → ' + T().textHTML(teil.karten[teil.paare[li]]); }).join('<br>') +
          (uebrig.length ? '<br><span class="gedaempft">Übrig:</span> ' + uebrig.map(function (k) { return T().textHTML(teil.karten[k]); }).join('; ') : '');
      },
      nachSperren: zeichnen
    };
  }

  // Kommt im Baum eine Potenz mit diesem Exponenten vor (z. B. x⁴)?
  function hatExponent(n, e) {
    if (!n) return false;
    if (n.t === 'pow' && n.b && n.b.t === 'num' && n.b.v === e) return true;
    return hatExponent(n.a, e) || hatExponent(n.b, e);
  }

  /* Gezielte Rückmeldung bei typischen Fehlern: teil.fehler = [{ gleich: ['3x⁴', …], text }, { exponent: 4, text }].
     Liefert den Hinweistext des ersten passenden Eintrags oder ''. */
  function typischerFehler(baum, teil) {
    var liste = teil.fehler || [];
    for (var i = 0; i < liste.length; i++) {
      var f = liste[i];
      if (f.exponent && hatExponent(baum, f.exponent)) return f.text;
      if (f.gleich && f.gleich.some(function (g) { return T().gleichwertig(baum, T().parse(g)); })) return f.text;
    }
    return '';
  }

  // Prüft einen eingegebenen Term gegen die Vorgaben eines Teils.
  function pruefeTerm(wert, teil) {
    if (wert === '') return { status: 'unvollstaendig', meldung: 'Gib zuerst einen Term ein.' };
    var p = T().parseSicher(wert);
    if (p.fehler) return { status: 'unvollstaendig', meldung: p.fehler };
    if (teil.mussEnthalten && T().variablen(p.baum).indexOf(teil.mussEnthalten) < 0) {
      return { status: 'unvollstaendig', meldung: 'Dein Term muss ' + teil.mussEnthalten + ' enthalten.' };
    }
    if (!T().gleichwertig(p.baum, T().parse(teil.loesung))) {
      var hinweis = typischerFehler(p.baum, teil);
      return hinweis ? { status: 'falsch', meldung: hinweis } : { status: 'falsch' };
    }
    // Summe aus mindestens so vielen Summanden (z. B. alle vier Teilflächen, ab M3); gilt nicht als Fehlversuch
    if (teil.summanden && T().summandenAnzahl(p.baum) < teil.summanden) {
      return { status: 'unvollstaendig', meldung: teil.summandenText || 'Noch nicht ganz richtig. Schreibe den Term als Summe aller Teile auf.' };
    }
    if (teil.vereinfacht && !T().istVereinfacht(p.baum)) {
      return { status: 'unvollstaendig', meldung: teil.vereinfachtText || 'Dein Term stimmt, ist aber noch nicht vollständig vereinfacht.' };
    }
    // Ausklammern (ab M2): produkt = als Produkt geschrieben; ggt = zusätzlich mit dem größten gemeinsamen Faktor
    if (teil.produkt || teil.ggt) {
      var info = T().ausklammerInfo(p.baum);
      if (!info.produkt) return { status: 'unvollstaendig', meldung: 'Dein Term stimmt, ist aber noch nicht als Produkt geschrieben.' };
      if (!info.sauber) return { status: 'unvollstaendig', meldung: 'Dein Term stimmt. Fasse vor und in der Klammer noch zusammen.' };
      if (teil.ggt && info.gemeinsam) {
        return { status: 'unvollstaendig', meldung: teil.ggtText || 'Richtig ausgeklammert, aber es geht noch weiter: Suche den größten gemeinsamen Faktor.' };
      }
    }
    return { status: 'ok' };
  }

  /* Rechnung Zeile für Zeile, „=“ untereinander (Schreibregeln). Zeilen, die mit „=“ beginnen, bekommen das „=“
     in eine eigene Spalte. opt.nummern: „Zeile 1“, „Zeile 2“ … davor. opt.knoepfe: Zeilen als Buttons (Detektiv). */
  function rechnungZeileHTML(z) {
    var s = String(z).trim();
    var gl = s.charAt(0) === '=';
    return '<span class="rechnung-gl">' + (gl ? '=' : '') + '</span><span class="rechnung-term term">' +
      T().termHTML(gl ? s.slice(1) : s) + '</span>';
  }
  function rechnungHTML(zeilen, opt) {
    opt = opt || {};
    return '<div class="rechnung' + (opt.nummern ? ' mit-nummern' : '') + '">' + zeilen.map(function (z, i) {
      return '<div class="rechnung-zeile' + (opt.markiert === i ? ' markiert' : '') + '">' + (opt.nummern ? '<span class="rechnung-nr">Zeile ' + (i + 1) + '</span>' : '') +
        rechnungZeileHTML(z) + '</div>';
    }).join('') + '</div>';
  }

  // Glieder eines Terms (oberste Ebene) mit ihrem Rechenzeichen, z. B. '3x − 5y' → ['3x', '−5y']
  function glieder(term) {
    var s = String(term).replace(/-/g, '−').replace(/\s+/g, '');
    var liste = [], akt = '', tiefe = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '(') tiefe++;
      if (c === ')') tiefe--;
      if (tiefe === 0 && (c === '+' || c === '−') && akt !== '') { liste.push(akt); akt = ''; }
      akt += c;
    }
    if (akt) liste.push(akt);
    return liste;
  }

  /* Farbmarkierung: erst Farbe antippen, dann Glieder. Wird nicht bewertet und nicht gespeichert. */
  var MARKER_FARBEN = [
    { name: 'Blau', klasse: 'mf-1' }, { name: 'Orange', klasse: 'mf-2' },
    { name: 'Violett', klasse: 'mf-3' }, { name: 'Türkis', klasse: 'mf-4' }
  ];
  function markierWerkzeug(term) {
    var box = el('div', 'markieren');
    box.appendChild(el('div', 'teil-hinweis', 'Markiere gleichartige Glieder in der gleichen Farbe: Tippe zuerst eine Farbe an, dann die Glieder.'));
    var farbLeiste = el('div', 'markier-farben');
    var aktiv = 0;
    var farbKnoepfe = [];
    MARKER_FARBEN.concat([{ name: 'ohne Farbe', klasse: '' }]).forEach(function (f, fi) {
      var b = el('button', 'markier-farbe ' + (f.klasse || 'mf-0'), f.klasse ? '<span class="farbpunkt"></span>' : 'ohne');
      b.type = 'button';
      b.setAttribute('aria-label', f.name);
      b.addEventListener('click', function () {
        aktiv = fi;
        farbKnoepfe.forEach(function (k, ki) { k.setAttribute('aria-pressed', ki === aktiv ? 'true' : 'false'); });
      });
      b.setAttribute('aria-pressed', fi === 0 ? 'true' : 'false');
      farbKnoepfe.push(b);
      farbLeiste.appendChild(b);
    });
    box.appendChild(farbLeiste);
    var chips = el('div', 'markier-glieder');
    glieder(term).forEach(function (g) {
      var b = el('button', 'markier-glied', '<span class="term">' + T().termHTML(g) + '</span>');
      b.type = 'button';
      b.addEventListener('click', function () {
        MARKER_FARBEN.forEach(function (f) { b.classList.remove(f.klasse); });
        var f = MARKER_FARBEN[aktiv];
        if (f) b.classList.add(f.klasse);
      });
      chips.appendChild(b);
    });
    box.appendChild(chips);
    return box;
  }

  function rTerm(teil) {
    var box = el('div', 'teil teil-term');
    if (teil.markieren) box.appendChild(markierWerkzeug(teil.markieren));
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    var f = new TW.eingabe.Feld('term', 'Term eingeben');
    box.appendChild(f.el);
    return {
      el: box, felder: [f],
      pruefen: function () {
        var r = pruefeTerm(f.wert, teil);
        f.el.classList.toggle('falsch', r.status === 'falsch');
        return r;
      },
      loesungHTML: function () {
        if (teil.weg) return rechnungHTML(teil.weg);
        return (teil.label ? T().textHTML(teil.label) + ' ' : '') + '<span class="term">' + T().termHTML(teil.loesung) + '</span>';
      }
    };
  }

  /* Richtig oder falsch? Bei „falsch“ muss das richtige Ergebnis als Term eingegeben werden.
     { typ: 'richtigFalsch', richtig: false, korrektur: '2x', fehler: [...] } */
  function rRichtigFalsch(teil) {
    var box = el('div', 'teil teil-rf');
    var wahl = null;
    var leiste = el('div', 'optionen rf-optionen');
    var knoepfe = {};
    ['richtig', 'falsch'].forEach(function (w) {
      var b = el('button', 'option', w);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (box.classList.contains('gesperrt')) return;
        wahl = w;
        knoepfe.richtig.setAttribute('aria-pressed', w === 'richtig' ? 'true' : 'false');
        knoepfe.falsch.setAttribute('aria-pressed', w === 'falsch' ? 'true' : 'false');
        box.classList.toggle('rf-falsch', w === 'falsch');
        box.classList.remove('falsch');
        if (w === 'falsch') f.aktivieren();
      });
      knoepfe[w] = b;
      leiste.appendChild(b);
    });
    box.appendChild(leiste);
    var korr = el('div', 'rf-korrektur');
    korr.appendChild(el('div', 'teil-label', 'Richtiges Ergebnis:'));
    var f = new TW.eingabe.Feld('term', 'Term eingeben');
    korr.appendChild(f.el);
    box.appendChild(korr);
    return {
      el: box, felder: [f],
      pruefen: function () {
        if (!wahl) return { status: 'unvollstaendig', meldung: 'Entscheide zuerst: richtig oder falsch?' };
        var sollRichtig = !!teil.richtig;
        if ((wahl === 'richtig') !== sollRichtig) { box.classList.add('falsch'); return { status: 'falsch' }; }
        if (sollRichtig) return { status: 'ok' };
        if (f.wert === '') return { status: 'unvollstaendig', meldung: 'Gib das richtige Ergebnis an.' };
        var r = pruefeTerm(f.wert, { loesung: teil.korrektur, vereinfacht: true, fehler: teil.fehler });
        f.el.classList.toggle('falsch', r.status === 'falsch');
        return r;
      },
      loesungHTML: function () {
        return teil.richtig ? 'richtig' : 'falsch; richtig ist <span class="term">' + T().termHTML(teil.korrektur) + '</span>';
      }
    };
  }

  /* Notations-Detektiv: Zeile einer Rechnung antippen. { typ: 'zeile', zeilen: [...], richtig: 2 } (Index ab 0)
     textZeilen: true (ab M6) – die Zeilen sind Text mit Termen in Backticks (z. B. ein Lösungsweg zu einer Textaufgabe). */
  function textZeileHTML(z) { return '<span class="rechnung-gl"></span><span class="rechnung-term">' + T().textHTML(z) + '</span>'; }
  function textZeilenHTML(zeilen, markiert) {
    return '<div class="rechnung mit-nummern rechnung-text">' + zeilen.map(function (z, i) {
      return '<div class="rechnung-zeile' + (markiert === i ? ' markiert' : '') + '"><span class="rechnung-nr">Zeile ' + (i + 1) + '</span>' + textZeileHTML(z) + '</div>';
    }).join('') + '</div>';
  }
  /* wegZeilen: true (ab M7) – die Zeilen sind ein Lösungsweg mit Umformungen hinter „|“ (wie beim Notations-Detektiv), eine Zeile richtig. */
  function rZeile(teil) {
    var box = el('div', 'teil teil-zeile');
    box.appendChild(el('div', 'teil-hinweis', 'Tippe die Zeile an.'));
    var liste = el('div', teil.wegZeilen ? 'detektiv-liste' : 'rechnung mit-nummern rechnung-wahl' + (teil.textZeilen ? ' rechnung-text' : ''));
    var wahl = null;
    var knoepfe = teil.zeilen.map(function (z, i) {
      var b = teil.wegZeilen ? el('button', 'detektiv-zeile', wegZeileHTML(z, i + 1))
        : el('button', 'rechnung-zeile', '<span class="rechnung-nr">Zeile ' + (i + 1) + '</span>' + (teil.textZeilen ? textZeileHTML(z) : rechnungZeileHTML(z)));
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (box.classList.contains('gesperrt')) return;
        wahl = i;
        knoepfe.forEach(function (k, ki) { k.setAttribute('aria-pressed', ki === i ? 'true' : 'false'); });
        box.classList.remove('falsch');
      });
      liste.appendChild(b);
      return b;
    });
    box.appendChild(liste);
    return {
      el: box, felder: [],
      pruefen: function () {
        if (wahl === null) return { status: 'unvollstaendig', meldung: 'Tippe eine Zeile an.' };
        var ok = wahl === teil.richtig;
        box.classList.toggle('falsch', !ok);
        return { status: ok ? 'ok' : 'falsch' };
      },
      loesungHTML: function () {
        if (teil.wegZeilen) return wegHTML(teil.zeilen, { nummern: true, markiert: [teil.richtig] }) + '<span class="gedaempft">Zeile ' + (teil.richtig + 1) + '</span>';
        return teil.textZeilen ? textZeilenHTML(teil.zeilen, teil.richtig) : rechnungHTML(teil.zeilen, { nummern: true, markiert: teil.richtig });
      }
    };
  }

  /* Punkt-Eingabe S( x | y ) mit zwei Zahlenfeldern (ab M6). { typ: 'punkt', name: 'S', x: 2, y: 5, nurX: 'Rückmeldung' }
     Nur die x-Koordinate eingegeben → Rückmeldung nurX (kein Fehlversuch). */
  function rPunkt(teil) {
    var box = el('div', 'teil teil-punkt');
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    var zeile = el('div', 'feld-zeile punkt-zeile');
    var fx = new TW.eingabe.Feld('zahl', 'x-Wert'), fy = new TW.eingabe.Feld('zahl', 'y-Wert');
    fx.el.setAttribute('aria-label', 'x-Koordinate');
    fy.el.setAttribute('aria-label', 'y-Koordinate');
    zeile.appendChild(el('span', 'punkt-kl term', '<i>' + T().esc(teil.name || 'S') + '</i>('));
    zeile.appendChild(fx.el);
    zeile.appendChild(el('span', 'punkt-kl', '|'));
    zeile.appendChild(fy.el);
    zeile.appendChild(el('span', 'punkt-kl', ')'));
    box.appendChild(zeile);
    return {
      el: box, felder: [fx, fy],
      pruefen: function () {
        fx.el.classList.remove('falsch'); fy.el.classList.remove('falsch');
        if (fx.wert === '' && fy.wert === '') return unv('Gib beide Koordinaten ein.');
        if (fy.wert === '') return unv(teil.nurX || 'Ein Punkt hat zwei Koordinaten. Berechne noch den y-Wert.');
        if (fx.wert === '') return unv('Gib auch die x-Koordinate ein.');
        var x = leseZahl(fx.wert), y = leseZahl(fy.wert);
        if (x === null) return unv('„' + fx.wert + '“ ist keine Zahl.');
        if (y === null) return unv('„' + fy.wert + '“ ist keine Zahl.');
        var okX = fastGleich(x, teil.x), okY = fastGleich(y, teil.y);
        fx.el.classList.toggle('falsch', !okX);
        fy.el.classList.toggle('falsch', !okY);
        if (okX && okY) return { status: 'ok' };
        if (fastGleich(x, teil.y) && fastGleich(y, teil.x)) return falsch('Zuerst kommt die x-Koordinate, dann die y-Koordinate.');
        return falsch(okX ? 'Die x-Koordinate stimmt. Berechne den y-Wert noch einmal.' : '');
      },
      loesungHTML: function () {
        return (teil.label ? T().textHTML(teil.label) + ' ' : '') + '<span class="term"><i>' + T().esc(teil.name || 'S') + '</i>(' +
          zahlHTML(teil.x) + ' | ' + zahlHTML(teil.y) + ')</span>';
      }
    };
  }

  // Mehrere Eingaben in einer Teilaufgabe (z. B. „für 4 und für 5 Quadrate“). Richtig, wenn alle stimmen.
  // teil.reihe: Felder nebeneinander (z. B. Koeffizienten einer Zeile im Pascalschen Dreieck, ab M4)
  function rMehrere(teil) {
    var box = el('div', 'teil teil-mehrere');
    var ziel = teil.reihe ? box.appendChild(el('div', 'mehrere-reihe')) : box;
    var unter = teil.felder.map(function (f) { return RENDERER[f.typ](f); });
    unter.forEach(function (u) { ziel.appendChild(u.el); });
    var felder = [];
    unter.forEach(function (u) { felder = felder.concat(u.felder); });
    return {
      el: box, felder: felder,
      pruefen: function () {
        var erg = unter.map(function (u) { return u.pruefen(); });
        var unv = erg.filter(function (r) { return r.status === 'unvollstaendig'; })[0];
        if (unv) return unv;
        var falsch = erg.filter(function (r) { return r.status === 'falsch'; });
        if (falsch.length) return { status: 'falsch', meldung: falsch.map(function (r) { return r.meldung; }).filter(Boolean)[0] || 'Die rot markierten Eingaben stimmen noch nicht.' };
        return { status: 'ok' };
      },
      loesungHTML: function () { return unter.map(function (u) { return u.loesungHTML(); }).join(teil.reihe ? '; ' : '<br>'); }
    };
  }

  /* Pascalsches Dreieck mit Eingabefeldern in der letzten Zeile (M4 S3.3).
     { typ: 'pascal', zeilen: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]], loesung: [1, 4, 6, 4, 1] } */
  function rPascal(teil) {
    var box = el('div', 'teil teil-pascal');
    var dreieck = el('div', 'pascal');
    dreieck.setAttribute('aria-label', 'Pascalsches Dreieck, die letzte Zeile ist leer');
    teil.zeilen.forEach(function (z) {
      var zeile = el('div', 'pascal-zeile');
      z.forEach(function (zahl) { zeile.appendChild(el('span', 'pascal-zahl', zahlHTML(zahl))); });
      dreieck.appendChild(zeile);
    });
    var letzte = el('div', 'pascal-zeile');
    var felder = teil.loesung.map(function (l, i) {
      var f = new TW.eingabe.Feld('zahl', ' ');   // kein Platzhaltertext im kleinen Feld
      f.el.setAttribute('aria-label', 'Zahl ' + (i + 1) + ' der neuen Zeile');
      letzte.appendChild(f.el);
      return f;
    });
    dreieck.appendChild(letzte);
    box.appendChild(dreieck);
    return {
      el: box, felder: felder,
      pruefen: function () {
        if (felder.some(function (f) { return f.wert === ''; })) return { status: 'unvollstaendig', meldung: 'Fülle zuerst alle Felder der Zeile aus.' };
        var ok = true;
        felder.forEach(function (f, i) {
          var z = leseZahl(f.wert);
          var r = z !== null && fastGleich(z, teil.loesung[i]);
          f.el.classList.toggle('falsch', !r);
          if (!r) ok = false;
        });
        return { status: ok ? 'ok' : 'falsch', meldung: ok ? '' : 'Die rot markierten Zahlen stimmen noch nicht.' };
      },
      // Lösung: das vollständige Dreieck, die gesuchte Zeile hervorgehoben
      loesungHTML: function () {
        return '<div class="pascal">' + teil.zeilen.concat([teil.loesung]).map(function (z, i) {
          var neu = i === teil.zeilen.length;
          return '<div class="pascal-zeile">' + z.map(function (zahl) {
            return '<span class="pascal-zahl' + (neu ? ' pascal-neu' : '') + '">' + zahlHTML(zahl) + '</span>';
          }).join('') + '</div>';
        }).join('') + '</div>';
      }
    };
  }

  /* Lückenaufgabe (ab M4): eine Termeingabe je Lücke; richtig, wenn alle Lücken stimmen.
     { typ: 'luecken', vorlage: '(□ + 3)² = 4x² + □ + 9', luecken: [{ loesung: '2x' }, { loesung: '12x' }] }
     Jede Lücke wird wie eine Termeingabe geprüft (gleichwertig, vereinfacht; optional fehler). Die Vorlage zeigt
     beim Tippen gleich mit, was in den Lücken steht. */
  function lueckenVorlageHTML(vorlage, inhalte) {
    var i = 0;
    return T().termHTML(vorlage).replace(/□/g, function () {
      var n = i++;
      var inhalt = inhalte[n];
      return '<span class="luecke' + (inhalt ? ' gefuellt' : '') + '">' +
        (inhalt ? T().termHTML(inhalt) : '<span class="luecke-nr">' + (n + 1) + '</span>') + '</span>';
    });
  }
  function rLuecken(teil) {
    var box = el('div', 'teil teil-luecken');
    var vorlage = el('div', 'luecken-vorlage term');
    box.appendChild(vorlage);
    var felder = teil.luecken.map(function (l, i) {
      var zeile = el('div', 'luecken-zeile');
      zeile.appendChild(el('div', 'teil-label', 'Lücke ' + (i + 1) + ':'));
      var f = new TW.eingabe.Feld('term', 'Term eingeben');
      f.onAenderungIntern = zeichnen;
      zeile.appendChild(f.el);
      box.appendChild(zeile);
      return f;
    });
    function zeichnen() { vorlage.innerHTML = lueckenVorlageHTML(teil.vorlage, felder.map(function (f) { return f.wert; })); }
    zeichnen();
    return {
      el: box, felder: felder,
      pruefen: function () {
        if (felder.some(function (f) { return f.wert === ''; })) return { status: 'unvollstaendig', meldung: 'Fülle zuerst alle Lücken aus.' };
        var erg = teil.luecken.map(function (l, i) {
          var r = pruefeTerm(felder[i].wert, { loesung: l.loesung, vereinfacht: true, fehler: l.fehler });
          if (r.status === 'unvollstaendig' && r.meldung) r.meldung = 'Lücke ' + (i + 1) + ': ' + r.meldung;
          felder[i].el.classList.toggle('falsch', r.status === 'falsch');
          return r;
        });
        var unv = erg.filter(function (r) { return r.status === 'unvollstaendig'; })[0];
        if (unv) return unv;
        var falsch = erg.filter(function (r) { return r.status === 'falsch'; });
        if (falsch.length) {
          return { status: 'falsch', meldung: falsch.map(function (r) { return r.meldung; }).filter(Boolean)[0] ||
            (falsch.length === erg.length ? 'Beide Lücken stimmen noch nicht.' : 'Die rot markierte Lücke stimmt noch nicht.') };
        }
        return { status: 'ok' };
      },
      loesungHTML: function () {
        return '<span class="term">' + lueckenVorlageHTML(teil.vorlage, teil.luecken.map(function (l) { return l.loesung; })) + '</span>';
      }
    };
  }

  function rTabelle(teil) {
    var box = el('div', 'teil teil-tabelle');
    var tab = el('table', 'wertetabelle');
    var v = teil.variable || 'x';   // eingesetzte Variable (Standard x)
    function env(w) { var e = {}; e[v] = w; return e; }
    var kopf = '<tr><th><i>' + T().esc(v) + '</i></th>' + teil.werte.map(function (w) { return '<th>' + zahlHTML(w) + '</th>'; }).join('') + '</tr>';
    tab.innerHTML = '<thead>' + kopf + '</thead>';
    var body = el('tbody');
    var felder = [];
    var baeume = teil.terme.map(function (t) { return T().parse(t); });
    function termKopf(ti) {
      var zusatz = teil.zusaetze && teil.zusaetze[ti] ? ' <span class="gedaempft">(' + T().esc(teil.zusaetze[ti]) + ')</span>' : '';
      return (teil.namen ? T().esc(teil.namen[ti]) + ' = ' : '') + '<span class="term">' + T().termHTML(teil.terme[ti]) + '</span>' + zusatz;
    }
    teil.terme.forEach(function (t, ti) {
      var tr = el('tr');
      tr.appendChild(el('th', '', termKopf(ti)));
      teil.werte.forEach(function (w) {
        var td = el('td');
        var f = new TW.eingabe.Feld('zahl', '?');
        f.soll = T().evaluate(baeume[ti], env(w));
        felder.push(f);
        td.appendChild(f.el);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    tab.appendChild(body);
    var rahmen = el('div', 'tabelle-rahmen');
    rahmen.appendChild(tab);
    box.appendChild(rahmen);
    return {
      el: box, felder: felder,
      pruefen: function () {
        var leer = felder.some(function (f) { return f.wert === ''; });
        if (leer) return { status: 'unvollstaendig', meldung: 'Fülle zuerst alle Felder der Tabelle aus.' };
        var alleOk = true;
        felder.forEach(function (f) {
          var z = leseZahl(f.wert);
          var ok = z !== null && fastGleich(z, f.soll);
          f.el.classList.toggle('falsch', !ok);
          if (!ok) alleOk = false;
        });
        return { status: alleOk ? 'ok' : 'falsch', meldung: alleOk ? '' : 'Die rot markierten Werte stimmen noch nicht.' };
      },
      loesungHTML: function () {
        return teil.terme.map(function (t, ti) {
          return termKopf(ti) + ': ' + teil.werte.map(function (w) {
            return zahlHTML(T().evaluate(baeume[ti], env(w)));
          }).join('; ');
        }).join('<br>');
      }
    };
  }

  function rGegenbeispiel(teil) {
    var box = el('div', 'teil teil-gegenbeispiel');
    var baeume = teil.terme.map(function (t) { return T().parse(t); });
    var fx = new TW.eingabe.Feld('zahl', 'Zahl');
    var f1 = new TW.eingabe.Feld('zahl', 'Wert');
    var f2 = new TW.eingabe.Feld('zahl', 'Wert');
    function zeile(html, f) {
      var z = el('div', 'gegen-zeile');
      z.appendChild(el('div', 'teil-label', html));
      z.appendChild(f.el);
      box.appendChild(z);
    }
    zeile('Zahl für <i>x</i>:', fx);
    zeile('Wert von <span class="term">' + T().termHTML(teil.terme[0]) + '</span>:', f1);
    zeile('Wert von <span class="term">' + T().termHTML(teil.terme[1]) + '</span>:', f2);
    return {
      el: box, felder: [fx, f1, f2],
      pruefen: function () {
        if (fx.wert === '' || f1.wert === '' || f2.wert === '') return { status: 'unvollstaendig', meldung: 'Fülle alle drei Felder aus.' };
        var x = leseZahl(fx.wert), w1 = leseZahl(f1.wert), w2 = leseZahl(f2.wert);
        if (x === null || w1 === null || w2 === null) return { status: 'unvollstaendig', meldung: 'Gib in jedes Feld eine Zahl ein.' };
        var s1 = T().evaluate(baeume[0], { x: x }), s2 = T().evaluate(baeume[1], { x: x });
        var ok1 = fastGleich(w1, s1), ok2 = fastGleich(w2, s2);
        f1.el.classList.toggle('falsch', !ok1);
        f2.el.classList.toggle('falsch', !ok2);
        if (!ok1 || !ok2) return { status: 'falsch', meldung: 'Mindestens ein Termwert stimmt noch nicht.' };
        if (fastGleich(s1, s2)) return { status: 'falsch', meldung: 'Für diese Zahl sind beide Werte gleich – das widerlegt die Aussage nicht.' };
        return { status: 'ok' };
      },
      loesungHTML: function () {
        return 'Zum Beispiel <span class="term">' + T().termHTML('x = 1') + '</span>: ' +
          '<span class="term">' + T().termHTML(teil.terme[0]) + '</span> ergibt ' + zahlHTML(T().evaluate(baeume[0], { x: 1 })) +
          ', <span class="term">' + T().termHTML(teil.terme[1]) + '</span> ergibt ' + zahlHTML(T().evaluate(baeume[1], { x: 1 })) + '.';
      }
    };
  }

  /* ================= Gleichungen (ab M5) ================= */
  function unv(text) { return { status: 'unvollstaendig', meldung: text }; }
  function falsch(text) { return { status: 'falsch', meldung: text }; }
  function gw(a, b) { try { return T().gleichwertig(a, b); } catch (e) { return false; } }
  function normText(s) { return String(s).replace(/-/g, '−').replace(/\*/g, '·').replace(/\s+/g, ''); }

  /* 'links = rechts' → { l, r, rel } (am ersten Relationszeichen = < > ≤ ≥ geteilt); null ohne Relationszeichen.
     Ungleichungen (ab M7): rel ist '<', '>', '≤' oder '≥'. */
  var RELATIONEN = '=<>≤≥';
  function teileGleichung(src) {
    var s = String(src).replace(/<=/g, '≤').replace(/>=/g, '≥');
    for (var i = 0; i < s.length; i++) {
      if (RELATIONEN.indexOf(s[i]) >= 0) return { l: s.slice(0, i).trim(), r: s.slice(i + 1).trim(), rel: s[i] };
    }
    return null;
  }
  // Relationszeichen umkehren (beim Multiplizieren/Dividieren mit einer negativen Zahl; auch beim Tauschen der Seiten)
  function umkehren(rel) { return { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[rel] || rel; }
  function relGilt(u, rel, v) {
    var eps = 1e-9 * Math.max(1, Math.abs(u), Math.abs(v)), d = u - v;
    if (rel === '<') return d < -eps;
    if (rel === '>') return d > eps;
    if (rel === '≤') return d <= eps;
    if (rel === '≥') return d >= -eps;
    return Math.abs(d) <= eps;
  }

  /* Lösungsmenge einer linearen Gleichung oder Ungleichung in x (Bäume der beiden Seiten, rel Standard „=“):
     { art: 'eine', x } | { art: 'keine' } | { art: 'alle' } | { art: 'nichtlinear' } | { art: 'variable' } (andere Variable als x)
     Ungleichungen (ab M7): { art: 'halb', rel, g } = {x | x rel g}
     Doppelungleichung (nur Lösungsmenge-Eingabe): { art: 'intervall', a, ra, b, rb } = {x | a ra x rb b} mit ra, rb aus < und ≤ */
  /* Bruchgleichungen (ab M8): aus = Zahlen, die nicht in der Definitionsmenge liegen (z. B. [0, 2]). Steht x in einem
     Nenner oder ist aus angegeben, wird die Lösungsmenge innerhalb von D bestimmt: { art: 'eine' | 'keine' | 'mehrere', … } */
  function loesungsmenge(lb, rb, rel, aus) {
    rel = rel || '=';
    var andere = T().variablen(lb).concat(T().variablen(rb)).filter(function (v) { return v !== 'x'; });
    if (andere.length) return { art: 'variable' };
    // Betragsgleichungen (ab M9): Lösungsmenge abschnittsweise
    if (betraege(rb, betraege(lb)).length) return rel === '=' ? betragMenge(lb, rb) : { art: 'nichtlinear' };
    if (rel === '=' && (aus || nennerListe(lb, nennerListe(rb)).length)) return bruchMenge(lb, rb, aus || []);
    function f(x) { return T().evaluate(lb, { x: x }) - T().evaluate(rb, { x: x }); }
    var p = [0.37, 1.73, -2.41, 3.19], w = p.map(f);
    if (w.some(function (v) { return !isFinite(v); })) return { art: 'nichtlinear' };
    var a = (w[1] - w[0]) / (p[1] - p[0]), b = w[0] - a * p[0];
    for (var i = 2; i < p.length; i++) {
      if (Math.abs(w[i] - (a * p[i] + b)) > 1e-7 * Math.max(1, Math.abs(w[i]))) return { art: 'nichtlinear' };
    }
    if (Math.abs(a) < 1e-9) {
      if (rel === '=') return { art: Math.abs(b) < 1e-9 ? 'alle' : 'keine' };
      return { art: relGilt(Math.abs(b) < 1e-9 ? 0 : b, rel, 0) ? 'alle' : 'keine' };
    }
    var g = Math.round(-b / a * 1e6) / 1e6;
    if (rel === '=') return { art: 'eine', x: g };
    return { art: 'halb', rel: a > 0 ? rel : umkehren(rel), g: g };
  }
  function loesungsmengeText(src, aus) {
    var g = teileGleichung(src);
    return loesungsmenge(T().parse(g.l), T().parse(g.r), g.rel, aus);
  }

  /* ---------- Betragsgleichungen (ab M9) ---------- */
  // Inhalte aller Beträge |…| eines Baums
  function betraege(n, liste) {
    liste = liste || [];
    if (!n) return liste;
    if (n.t === 'abs') liste.push(n.a);
    betraege(n.a, liste);
    betraege(n.b, liste);
    return liste;
  }
  /* Lösungsmenge einer Gleichung mit Beträgen: Zwischen den Knickstellen (dort wird ein Betragsinhalt 0) ist die
     Gleichung linear; je Abschnitt die Nullstelle bestimmen und prüfen, ob sie im Abschnitt liegt.
     { art: 'keine' | 'eine' | 'mehrere' | 'alle' | 'nichtlinear' } */
  function betragMenge(lb, rb) {
    function f(x) { return T().evaluate(lb, { x: x }) - T().evaluate(rb, { x: x }); }
    var knicke = [];
    betraege(rb, betraege(lb)).forEach(function (innen) {
      var r = nullstellen(function (x) { return T().evaluate(innen, { x: x }); });
      if (Array.isArray(r)) r.forEach(function (z) { if (!knicke.some(function (k) { return nah(k, z); })) knicke.push(z); });
    });
    knicke.sort(function (a, b) { return a - b; });
    var grenzen = [-Infinity].concat(knicke, [Infinity]), xs = [], nullAbschnitte = 0;
    for (var i = 0; i < grenzen.length - 1; i++) {
      var a = grenzen[i], b = grenzen[i + 1], p;
      if (isFinite(a) && isFinite(b)) p = [a + (b - a) * 0.23, a + (b - a) * 0.51, a + (b - a) * 0.79];
      else if (isFinite(b)) p = [b - 3.1, b - 2.3, b - 1.7];
      else if (isFinite(a)) p = [a + 1.7, a + 2.3, a + 3.1];
      else p = [0.37, 1.73, -2.41];
      var w = p.map(f);
      if (w.some(function (v) { return !isFinite(v); })) return { art: 'nichtlinear' };
      var m = (w[1] - w[0]) / (p[1] - p[0]), c = w[0] - m * p[0];
      if (Math.abs(w[2] - (m * p[2] + c)) > 1e-7 * Math.max(1, Math.abs(w[2]))) return { art: 'nichtlinear' };
      if (Math.abs(m) < 1e-9) { if (Math.abs(c) < 1e-9) nullAbschnitte++; continue; }
      var z = -c / m;
      if (z >= a - 1e-9 && z <= b + 1e-9) xs.push(runden(z));
    }
    if (nullAbschnitte === grenzen.length - 1) return { art: 'alle' };
    if (nullAbschnitte) return { art: 'nichtlinear' };
    xs = xs.filter(function (x, k) { return !xs.slice(0, k).some(function (y) { return nah(x, y); }); }).sort(function (a, b) { return a - b; });
    if (!xs.length) return { art: 'keine' };
    return xs.length === 1 ? { art: 'eine', x: xs[0] } : { art: 'mehrere', xs: xs };
  }

  /* ---------- Bruchgleichungen (ab M8) ---------- */
  // Nenner, die x enthalten (gleichwertige nur einmal), z. B. 3/x = 5/(x + 2) → [x, x + 2]
  function nennerListe(n, liste) {
    liste = liste || [];
    if (!n) return liste;
    if (n.t === 'div' && T().variablen(n.b).indexOf('x') >= 0 && !liste.some(function (d) { return gw(d, n.b); })) liste.push(n.b);
    nennerListe(n.a, liste);
    nennerListe(n.b, liste);
    return liste;
  }
  /* Polynom (Grad ≤ 4) durch Einsetzen bestimmen und seine Nullstellen liefern: Liste der Nullstellen,
     'alle' (Nullpolynom) oder null (kein Polynom bis Grad 2 bzw. nicht lösbar). */
  var STELLEN = [0.37, 1.73, -2.41, 3.19, -0.83, 2.57, -3.71, 4.13];
  function nullstellen(f) {
    var w = STELLEN.map(f);
    if (w.some(function (v) { return !isFinite(v); })) return null;
    for (var grad = 0; grad <= 4; grad++) {
      var c = polyAus(STELLEN.slice(0, grad + 1), w.slice(0, grad + 1));
      if (!c) continue;
      var passt = STELLEN.every(function (p, i) {
        var v = c.reduce(function (s, k, j) { return s + k * Math.pow(p, j); }, 0);
        return Math.abs(v - w[i]) <= 1e-7 * Math.max(1, Math.abs(w[i]));
      });
      if (!passt) continue;
      var gross = Math.max.apply(null, c.map(Math.abs).concat([1]));
      while (c.length && Math.abs(c[c.length - 1]) < 1e-9 * gross) c.pop();
      if (!c.length) return 'alle';
      if (c.length === 1) return [];
      if (c.length === 2) return [runden(-c[0] / c[1])];
      if (c.length === 3) {
        var d = c[1] * c[1] - 4 * c[2] * c[0];
        if (d < -1e-9) return [];
        if (Math.abs(d) <= 1e-9) return [runden(-c[1] / (2 * c[2]))];
        return [runden((-c[1] - Math.sqrt(d)) / (2 * c[2])), runden((-c[1] + Math.sqrt(d)) / (2 * c[2]))];
      }
      return null;
    }
    return null;
  }
  function runden(x) { var r = Math.round(x * 1e6) / 1e6; return r === 0 ? 0 : r; }
  // Koeffizienten (aufsteigend) des Polynoms durch die Punkte (xs, ys) – Gauß-Verfahren
  function polyAus(xs, ys) {
    var n = xs.length, A = xs.map(function (x, i) { var z = []; for (var j = 0; j < n; j++) z.push(Math.pow(x, j)); z.push(ys[i]); return z; });
    for (var s = 0; s < n; s++) {
      var p = s;
      for (var i = s + 1; i < n; i++) if (Math.abs(A[i][s]) > Math.abs(A[p][s])) p = i;
      var h = A[s]; A[s] = A[p]; A[p] = h;
      if (Math.abs(A[s][s]) < 1e-12) return null;
      for (i = 0; i < n; i++) {
        if (i === s) continue;
        var q = A[i][s] / A[s][s];
        for (var j = s; j <= n; j++) A[i][j] -= q * A[s][j];
      }
    }
    return A.map(function (z, i) { return z[n] / z[i]; });
  }
  // Zahlen, für die ein Nenner der Gleichung 0 wird (z. B. 5/(x − 3) = 2/(x + 3) → [3, −3])
  function ausgeschlossen(lb, rb) {
    var aus = [];
    nennerListe(rb, nennerListe(lb)).forEach(function (d) {   // Reihenfolge: Nenner links zuerst
      var r = nullstellen(function (x) { return T().evaluate(d, { x: x }); });
      if (Array.isArray(r)) r.forEach(function (z) { if (!aus.some(function (a) { return nah(a, z); })) aus.push(z); });
    });
    return aus;
  }
  function bruchMenge(lb, rb, aus) {
    var nenner = nennerListe(lb, nennerListe(rb));
    aus = aus.concat(ausgeschlossen(lb, rb));
    var r = nullstellen(function (x) {
      var v = T().evaluate(lb, { x: x }) - T().evaluate(rb, { x: x });
      nenner.forEach(function (d) { v *= T().evaluate(d, { x: x }); });
      return v;
    });
    if (r === null) return { art: 'nichtlinear' };
    if (r === 'alle') return { art: 'alle' };
    var xs = r.filter(function (z) { return !aus.some(function (a) { return nah(a, z); }); });
    if (!xs.length) return { art: 'keine' };
    if (xs.length === 1) return { art: 'eine', x: xs[0] };
    return { art: 'mehrere', xs: xs.sort(function (a, b) { return a - b; }) };
  }
  // Definitionsmenge einer Lösungsweg-Aufgabe: ausgeschlossene Zahlen aus teil.D oder aus den Nennern der Ausgangsgleichung
  function dAus(teil) {
    if (!teil) return null;
    if (teil.D) return teil.D;
    if (!teil.start) return null;
    var g = teileGleichung(teil.start);
    if (!g || g.rel !== '=') return null;
    var aus = ausgeschlossen(T().parse(g.l), T().parse(g.r));
    return aus.length ? aus : null;
  }
  function dHTML(aus) { return '<span class="term">D = ℝ \\ {' + aus.map(zahlHTML).join('; ') + '}</span>'; }
  function dText(aus) { return 'D = ℝ \\ {' + aus.map(zahlHTML).join('; ') + '}'; }

  function nah(u, v) { return Math.abs(u - v) < 1e-6; }
  function mengeGleich(m1, m2) {
    if (m1.art !== m2.art) return false;
    if (m1.art === 'eine') return nah(m1.x, m2.x);
    if (m1.art === 'mehrere') return m1.xs.length === m2.xs.length && m1.xs.every(function (x, i) { return nah(x, m2.xs[i]); });
    if (m1.art === 'halb') return m1.rel === m2.rel && nah(m1.g, m2.g);
    if (m1.art === 'intervall') return m1.ra === m2.ra && m1.rb === m2.rb && nah(m1.a, m2.a) && nah(m1.b, m2.b);
    return true;
  }
  // Daten: Zahl, 'keine', 'alle' oder (ab M7) eine Menge als Text wie '{x | x < 4}' bzw. '{x | −2 < x ≤ 3}' → Lösungsmenge
  // Ab M9 auch eine Liste von Zahlen: [−1, 5] → L = {−1; 5} (kleinere zuerst)
  function alsMenge(v) {
    if (typeof v === 'number') return { art: 'eine', x: v };
    if (Array.isArray(v)) return zahlenMenge(v);
    if (/^\{.*\|/.test(String(v))) return leseMenge(v).menge;
    return { art: v };
  }
  // Unendlich viele Lösungen: L = ℝ (alle Zahlen sind Lösungen)
  var R_MENGE = 'ℝ';
  function mengeText(m) {
    if (m.art === 'halb') return '{x | x ' + m.rel + ' ' + zahlHTML(m.g) + '}';
    if (m.art === 'intervall') return '{x | ' + zahlHTML(m.a) + ' ' + m.ra + ' x ' + m.rb + ' ' + zahlHTML(m.b) + '}';
    return null;
  }
  function mengeInnenHTML(m) {
    var t = mengeText(m);
    if (t) return T().termHTML(t);
    if (m.art === 'mehrere') return '{' + m.xs.map(zahlHTML).join('; ') + '}';
    return m.art === 'alle' ? R_MENGE : '{' + (m.art === 'eine' ? zahlHTML(m.x) : ' ') + '}';
  }
  function mengeHTML(m) {
    return '<span class="term">L = ' + mengeInnenHTML(m) + '</span>';
  }
  // Eingabefeld der Lösungsmenge mit festen geschweiften Klammern: { [Feld] }
  function mengeKlammer(f) {
    var k = el('span', 'menge-klammer');
    k.appendChild(el('span', 'menge-kl', '{'));
    k.appendChild(f.el);
    k.appendChild(el('span', 'menge-kl', '}'));
    return k;
  }
  // Knopf „L = ℝ“ (unendlich viele Lösungen)
  function rKnopfHTML() { return '<span class="term">L = ' + R_MENGE + '</span>'; }

  /* Eingabe der Lösungsmenge lesen. wert = Inhalt zwischen den festen Klammern: '6', '−3', '' (= leere Menge { }).
     unendlich = Knopf „L = ℝ“ gewählt. Für Musterlösungen werden auch '{6}', '{}' und 'ℝ' gelesen.
     Liefert { menge } oder { meldung } (unvollständig, kein Fehlversuch). */
  function leseMenge(wert, unendlich) {
    if (unendlich) return { menge: { art: 'alle' } };
    var s = String(wert).replace(/\s+/g, '').replace(/-/g, '−').replace(/<=/g, '≤').replace(/>=/g, '≥');
    if (s === R_MENGE) return { menge: { art: 'alle' } };
    var m = /^\{(.*)\}$/.exec(s);
    if (m) s = m[1];
    // Ungleichungen (ab M7): 'x|x<4' bzw. 'x|−2<x≤3'
    var u = /^x\|(.*)$/.exec(s);
    if (u) return leseUngleichMenge(u[1]);
    if (s === '') return { menge: { art: 'keine' } };
    // Mehrere Zahlen (ab M9): mit „;“ getrennt, Reihenfolge egal
    if (s.indexOf(';') >= 0) {
      var teile = s.split(';').filter(function (t) { return t !== ''; }), zahlen = [];
      for (var i = 0; i < teile.length; i++) {
        var zi = leseZahl(teile[i]);
        if (zi === null) return { meldung: '„' + teile[i] + '“ ist keine Zahl. Mehrere Zahlen trennst du mit „;“.' };
        zahlen.push(zi);
      }
      if (!zahlen.length) return { meldung: 'Gib zwischen den Klammern eine Zahl an – oder nichts, wenn es keine Lösung gibt.' };
      return { menge: zahlenMenge(zahlen) };
    }
    var z = leseZahl(s);
    if (z === null) return { meldung: 'Zwischen die geschweiften Klammern gehört eine Zahl – oder nichts, wenn es keine Lösung gibt.' };
    return { menge: { art: 'eine', x: z } };
  }
  // Liste von Zahlen → Lösungsmenge (doppelte nur einmal, aufsteigend)
  function zahlenMenge(liste) {
    var xs = [];
    liste.forEach(function (z) { if (!xs.some(function (y) { return nah(y, z); })) xs.push(z); });
    xs.sort(function (a, b) { return a - b; });
    if (!xs.length) return { art: 'keine' };
    return xs.length === 1 ? { art: 'eine', x: xs[0] } : { art: 'mehrere', xs: xs };
  }
  /* Gezielte Rückmeldung bei der Lösungsmenge (ab M9): fehler: [{ menge: [6], text }] (menge: [] = { }).
     Liefert den Text oder ''. Steht nur das Komma statt „;“, kommt { unv } (kein Fehlversuch). */
  function mengeFehler(teil, menge, wert, richtig) {
    var liste = (teil && teil.fehler) || [];
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].menge && mengeGleich(menge, zahlenMenge(liste[i].menge))) return { text: liste[i].text };
    }
    if (wert != null && /,/.test(wert) && richtig.art === 'mehrere') {
      var mk = leseMenge(String(wert).replace(/,/g, ';'));
      if (mk.menge && mengeGleich(mk.menge, richtig)) return { unv: 'Mehrere Zahlen trennst du mit „;“. Das Komma steht in Dezimalzahlen.' };
    }
    return {};
  }
  // Bruchgleichungen (ab M8): eingegebene Zahl liegt nicht in der Definitionsmenge
  function dHinweis(m, aus) {
    if (!aus || !m || m.art !== 'eine' || !aus.some(function (a) { return nah(a, m.x); })) return '';
    return 'Die Zahl ' + zahlHTML(m.x) + ' liegt nicht in der Definitionsmenge. Sie ist keine Lösung.';
  }
  // Hinweis, wenn die Lösungsmenge falsch ist, aber eine Sonderfall-Regel helfen kann
  function mengeHinweis(richtig, betrag) {
    if (betrag) return richtig.art === 'keine' ? 'Ein Abstand ist nie negativ.' : '';   // Betragsgleichungen (ab M9)
    if (richtig.art === 'keine') return 'Bleibt am Ende eine falsche Aussage wie 6 = 1 übrig, gibt es keine Lösung: L = { }.';
    if (richtig.art === 'alle') return 'Bleibt am Ende eine wahre Aussage wie 0 = 0 übrig, sind alle Zahlen Lösungen: L = ℝ.';
    return '';
  }

  /* ---------- Ungleichungen (ab M7) ---------- */
  // Inhalt nach „x |“ lesen: 'x<4', '4>x', '−2<x≤3' (auch '3≥x>−2'). Liefert { menge } oder { meldung }.
  function leseUngleichMenge(t) {
    var teile = [], akt = '';
    for (var i = 0; i < t.length; i++) {
      if ('<>≤≥'.indexOf(t[i]) >= 0) { teile.push(akt, t[i]); akt = ''; } else akt += t[i];
    }
    teile.push(akt);
    var MELDUNG = 'Gib die Lösungsmenge in der Form {x | x < 4} an: Relationszeichen und Zahl.';
    function zahl(s) { return leseZahl(s); }
    if (teile.length === 3) {
      if (teile[0] === 'x' && zahl(teile[2]) !== null) return { menge: { art: 'halb', rel: teile[1], g: zahl(teile[2]) } };
      if (teile[2] === 'x' && zahl(teile[0]) !== null) return { menge: { art: 'halb', rel: umkehren(teile[1]), g: zahl(teile[0]) } };
      return { meldung: MELDUNG };
    }
    if (teile.length === 5 && teile[2] === 'x') {
      var a = zahl(teile[0]), b = zahl(teile[4]), r1 = teile[1], r2 = teile[3];
      if (a === null || b === null) return { meldung: 'Gib beide Grenzen als Zahl an.' };
      var klein = function (r) { return r === '<' || r === '≤'; };
      if (klein(r1) && klein(r2)) return { menge: { art: 'intervall', a: a, ra: r1, b: b, rb: r2 } };
      if (!klein(r1) && !klein(r2)) return { menge: { art: 'intervall', a: b, ra: umkehren(r2), b: a, rb: umkehren(r1) } };
      return { meldung: 'Bei einer Doppelungleichung zeigen beide Relationszeichen in dieselbe Richtung.' };
    }
    return { meldung: MELDUNG };
  }
  // Hinweis bei einer falschen Ungleichungs-Lösungsmenge, wenn die Grenze schon stimmt
  function ungleichHinweis(ist, soll) {
    if (ist.art !== 'halb' || soll.art !== 'halb' || !nah(ist.g, soll.g)) return '';
    var gleicheRichtung = (ist.rel === '<' || ist.rel === '≤') === (soll.rel === '<' || soll.rel === '≤');
    return gleicheRichtung ? 'Die Grenze stimmt. Prüfe, ob die Zahl ' + zahlHTML(soll.g) + ' selbst dazugehört.'
      : 'Die Grenze stimmt. Prüfe die Richtung des Relationszeichens.';
  }

  /* Auswahl des Relationszeichens: ein Knopf (zeigt das Zeichen oder „?“), Antippen öffnet <, >, ≤, ≥. */
  var ZEICHEN = ['<', '>', '≤', '≥'];
  function ZeichenWahl(onWahl) {
    var self = this;
    this.wert = '';
    this.el = el('span', 'zeichen-wahl');
    var knopf = el('button', 'zeichen-knopf');
    knopf.type = 'button';
    knopf.setAttribute('aria-label', 'Relationszeichen wählen');
    var menu = el('span', 'zeichen-menu');
    function gesperrt() { return !!self.el.closest('.gesperrt'); }
    function aussen(e) { if (!self.el.contains(e.target)) zu(); }
    function zu() { self.el.classList.remove('offen'); document.removeEventListener('pointerdown', aussen, true); }
    function zeichnen() {
      knopf.innerHTML = self.wert ? T().esc(self.wert) : '<span class="gedaempft">?</span>';
      knopf.setAttribute('aria-label', self.wert ? 'Relationszeichen ' + self.wert + ' (ändern)' : 'Relationszeichen wählen');
    }
    knopf.addEventListener('click', function () {
      if (gesperrt()) return;
      if (self.el.classList.toggle('offen')) document.addEventListener('pointerdown', aussen, true);
      else zu();
    });
    ZEICHEN.forEach(function (z) {
      var b = el('button', 'zeichen-option', T().esc(z));
      b.type = 'button';
      b.setAttribute('aria-label', { '<': 'kleiner als', '>': 'größer als', '≤': 'kleiner oder gleich', '≥': 'größer oder gleich' }[z]);
      b.addEventListener('click', function () {
        if (gesperrt()) return;
        self.wert = z;
        zeichnen();
        zu();
        self.el.classList.remove('falsch');
        if (onWahl) onWahl(z);
      });
      menu.appendChild(b);
    });
    this.el.appendChild(knopf);
    this.el.appendChild(menu);
    this.setWert = function (z) { self.wert = z || ''; zeichnen(); };
    zeichnen();
  }

  /* Eingabe einer Ungleichungs-Lösungsmenge mit festen Teilen: { x | x [Zeichen] [Zahl] }
     bzw. bei der Doppelungleichung { x | [Zahl] [Zeichen] x [Zeichen] [Zahl] }. */
  function ungleichEingabe(doppel, feldFn, onAenderung) {
    var k = el('span', 'menge-klammer menge-ungl');
    var fa = doppel ? feldFn('menge', 'Zahl') : null, fb = feldFn('menge', 'Zahl');
    var za = doppel ? new ZeichenWahl(onAenderung) : null, zb = new ZeichenWahl(onAenderung);
    k.appendChild(el('span', 'menge-kl', '{'));
    k.appendChild(el('span', 'menge-x term', '<i>x</i>&nbsp;|'));
    if (doppel) { k.appendChild(fa.el); k.appendChild(za.el); }
    k.appendChild(el('span', 'menge-x term', '<i>x</i>'));
    k.appendChild(zb.el);
    k.appendChild(fb.el);
    k.appendChild(el('span', 'menge-kl', '}'));
    return {
      el: k,
      felder: doppel ? [fa, fb] : [fb],
      leer: function () { return !fb.wert && !zb.wert && (!doppel || (!fa.wert && !za.wert)); },
      leeren: function () { fb.setWert(''); zb.setWert(''); if (doppel) { fa.setWert(''); za.setWert(''); } },
      lesen: function () {
        if ((doppel && !za.wert) || !zb.wert) return { meldung: 'Wähle das Relationszeichen: Tippe auf „?“.' };
        if ((doppel && fa.wert === '') || fb.wert === '') return { meldung: doppel ? 'Gib beide Grenzen als Zahl an.' : 'Gib die Zahl ein.' };
        var text = doppel ? fa.wert + za.wert + 'x' + zb.wert + fb.wert : 'x' + zb.wert + fb.wert;
        return leseUngleichMenge(text.replace(/\s+/g, '').replace(/-/g, '−'));
      },
      falsch: function (an) {
        [fa, fb].forEach(function (f) { if (f) f.el.classList.toggle('falsch', an); });
        [za, zb].forEach(function (z) { if (z) z.el.classList.toggle('falsch', an); });
      }
    };
  }
  function istUngleichMenge(loesung) { return typeof loesung === 'string' && /\|/.test(loesung); }

  /* Umformung hinter „|“ lesen: '− 2x', '+ 5', ': 3', '· (−1)'. Leer = keine Umformung (nur jede Seite vereinfacht).
     Liefert { leer } | { op, baum, text } | { fehler } */
  /* bruch (ab M8): Multiplizieren mit einem Term mit x ist erlaubt („| · x“, „| · (x − 2)“, „| · x · (x − 2)“, „| · 7x“).
     Hat der Faktor mehrere Glieder ohne Klammer („| · x − 2“), kommt { fehler, klammer: true } zurück.
     „Über Kreuz“ gibt es bewusst nicht (Entscheidung Lehrkraft). */
  function leseUmformung(text, bruch) {
    var s = normText(text).replace(/\//g, ':');
    // ↻ am Ende (ab M7): Das Relationszeichen kehrt sich um.
    var umkehr = /↻$/.test(s);
    s = s.replace(/↻$/, '');
    if (!s) return umkehr ? { fehler: 'Schreibe zuerst die Umformung, dann markierst du das Umkehren mit ↻.' } : { leer: true };
    var erg = leseUmformungOhne(s, bruch);
    if (!erg.fehler && !erg.leer) {
      erg.umkehr = umkehr;
      // negativ: Multiplizieren oder Dividieren mit einer negativen Zahl
      erg.negativ = (erg.op === '·' || erg.op === ':') && T().evaluate(erg.baum, {}) < 0;
    }
    return erg;
  }
  // „x−2“ → „x − 2“ (für Rückmeldungen)
  function mitLuecken(s) { return String(s).replace(/([^(+−·:])([+−])/g, '$1 $2 ').replace(/·/g, ' · ').replace(/\s+/g, ' ').trim(); }
  function leseUmformungOhne(s, bruch) {
    var op = s.charAt(0);
    if ('+−·:'.indexOf(op) < 0) return { fehler: 'Beginne die Umformung mit einem Rechenzeichen, z. B. − 5 oder : 3.' };
    if (s.length === 1) return { fehler: 'Hinter dem Rechenzeichen fehlt noch etwas.' };
    // „: −0,5“ ist nicht erlaubt: Zahl mit Vorzeichen hinter dem Rechenzeichen in Klammern, also „: (−0,5)“
    if (/^[+−]/.test(s.slice(1))) return { fehler: 'Zwei Rechenzeichen dürfen nicht nebeneinander stehen. Setze eine Klammer, z. B. ' + op + ' (' + s.slice(1) + ').' };
    var p = T().parseSicher(s.slice(1));
    if (p.fehler) return { fehler: 'Umformung: ' + p.fehler };
    if (op === '·' || op === ':') {
      var mitX = T().variablen(p.baum).length > 0;
      if (mitX && bruch && op === '·') {
        // Nenner mit mehreren Gliedern gehört in Klammern: „| · (x − 2)“
        if (p.baum.t === 'add' || p.baum.t === 'sub') return { fehler: 'Setze den Nenner in Klammern: | · (' + mitLuecken(s.slice(1)) + ').', klammer: true };
        return { op: op, baum: p.baum, text: s, mitX: true };
      }
      if (mitX) return { fehler: bruch ? 'Dividiere beide Seiten nur durch eine Zahl.' : 'Multipliziere oder dividiere beide Seiten nur mit einer Zahl.' };
      if (Math.abs(T().evaluate(p.baum, {})) < 1e-12) return { fehler: 'Mit 0 darfst du nicht multiplizieren oder dividieren.' };
    }
    return { op: op, baum: p.baum, text: s };
  }
  function anwenden(baum, u) {
    return { t: { '+': 'add', '−': 'sub', '·': 'mul', ':': 'div' }[u.op], a: { t: 'paren', a: baum }, b: { t: 'paren', a: u.baum } };
  }
  function umformungHTML(u) {
    var s = normText(u);
    if (!s) return '';
    var umkehr = /↻$/.test(s);
    s = s.replace(/↻$/, '');
    // Zwei Rechenzeichen nebeneinander gibt es nicht: „: −0,5“ wird als „: (−0,5)“ angezeigt.
    var rest = s.slice(1);
    if (/^[+−]/.test(rest)) rest = '(' + rest + ')';
    return '| ' + s.charAt(0) + ' <span class="term">' + T().termHTML(rest) + '</span>' +
      (umkehr ? ' <span class="umkehr" aria-label="Zeichen umgekehrt">↻</span>' : '');
  }

  // Gezielte Rückmeldung je Zeile: teil.fehler = [{ zeile: 'x = 36', text }, { seite: '3x − 2', text }]
  function zeilenHinweis(teil, lb, rb, rel) {
    rel = rel || '=';
    var liste = teil.fehler || [];
    for (var i = 0; i < liste.length; i++) {
      var f = liste[i];
      if (f.zeile) {
        var g = teileGleichung(f.zeile), gl = T().parse(g.l), gr = T().parse(g.r);
        // Ungleichungen (ab M7): auch das Relationszeichen muss passen (beim Seitentausch umgekehrt)
        if ((gw(lb, gl) && gw(rb, gr) && rel === g.rel) || (gw(lb, gr) && gw(rb, gl) && rel === umkehren(g.rel))) return f.text;
      }
      if (f.seite) {
        var s = T().parse(f.seite);
        if (gw(lb, s) || gw(rb, s)) return f.text;
      }
    }
    return '';
  }

  /* Eine Zeile des Lösungswegs prüfen. prev = { l, r } (Texte der Zeile darüber), umf = Umformung hinter der Zeile darüber.
     Richtig, wenn die Zeile dieselbe Lösungsmenge wie die Ausgangsgleichung hat und mit der Umformung aus der Zeile darüber
     folgt (jede Seite gleichwertig; Seiten tauschen ist erlaubt). Schritte, die nur vereinfachen, dürfen mit der Umformung
     zusammengefasst werden. */
  function pruefeZeile(teil, prev, umf, lText, rText, startMenge, rel) {
    rel = rel || '=';
    var prel = prev.rel || '=', ungl = rel !== '=' || prel !== '=';
    var art = ungl ? 'Ungleichung' : 'Gleichung';
    if (normText(lText) === '' || normText(rText) === '') return unv('Fülle beide Seiten der ' + art + ' aus.');
    if (ungl && rel === '=') return unv('Wähle das Relationszeichen: Tippe auf „?“.');
    var pl = T().parseSicher(lText);
    if (pl.fehler) return unv('Linke Seite: ' + pl.fehler);
    var pr = T().parseSicher(rText);
    if (pr.fehler) return unv('Rechte Seite: ' + pr.fehler);
    var lb = pl.baum, rb = pr.baum;
    // Bruchgleichungen (ab M8): Lösungsmenge jeder Zeile innerhalb der Definitionsmenge der Ausgangsgleichung
    var aus = ungl ? null : dAus(teil);
    var bruch = !!(aus || (teil && teil.bruch));
    var menge = loesungsmenge(lb, rb, rel, aus);
    if (menge.art === 'variable') return unv('Verwende in der ' + art + ' nur die Variable x.');
    var u = leseUmformung(umf, bruch);
    if (u.fehler) return unv(u.fehler);   // auch Nenner ohne Klammer (ab M8): nur Hinweis, kein Fehlversuch
    if (u.leer && normText(lText) === normText(prev.l) && normText(rText) === normText(prev.r) && rel === prel) {
      return unv('Diese Zeile ist dieselbe wie die Zeile darüber. Gib rechts hinter „|“ an, was du auf beiden Seiten tust.');
    }
    var plb = T().parse(prev.l), prb = T().parse(prev.r);
    var zl = u.leer ? plb : anwenden(plb, u);
    var zr = u.leer ? prb : anwenden(prb, u);
    var passtL = gw(lb, zl), passtR = gw(rb, zr);
    if (ungl) return pruefeUngleichZeile(teil, u, prel, rel, lb, rb, zl, zr, passtL, passtR, menge, startMenge);
    var folgt = (passtL && passtR) || (gw(lb, zr) && gw(rb, zl));
    var gleicheMenge = mengeGleich(menge, startMenge);
    if (folgt && gleicheMenge) return { status: 'ok' };
    if (folgt) return unv(bruch
      ? 'Diese Umformung verändert die Lösungsmenge. Multipliziere beide Seiten mit dem Nenner bzw. dem Hauptnenner; addiere oder subtrahiere Zahlen oder Vielfache von x.'
      : 'Diese Umformung verändert die Lösungsmenge. Addiere oder subtrahiere Zahlen oder Vielfache von x; multipliziere oder dividiere nur mit Zahlen.');
    var hinweis = zeilenHinweis(teil, lb, rb);
    if (hinweis) return falsch(hinweis);
    // Betragsgleichungen (ab M9): Betragsstriche einfach weggelassen
    if (betraege(plb, betraege(prb)).length && !betraege(lb, betraege(rb)).length && !gleicheMenge) {
      return unv(teil && teil.betrag
        ? (betragAllein(plb, prb)
          ? 'Die Betragsstriche darfst du nicht einfach weglassen. Der Betrag steht schon allein: Tippe auf „Fallunterscheidung“.'
          : 'Die Betragsstriche darfst du nicht einfach weglassen. Forme zuerst so um, dass der Betrag allein steht. Dann tippst du auf „Fallunterscheidung“.')
        : 'Die Betragsstriche darfst du nicht einfach weglassen. Steht der Betrag allein, lies ihn als Abstand: Tippe auf „Lösungsmenge“ und gib alle Lösungen an.');
    }
    if (gleicheMenge) {
      return unv(u.leer
        ? 'Die Gleichung stimmt. Gib rechts hinter „|“ in der Zeile darüber an, was du auf beiden Seiten tust.'
        : 'Die Gleichung stimmt, passt aber nicht zu deiner Umformung. Gib rechts genau an, was du auf beiden Seiten tust – oder mache nur einen Schritt pro Zeile.');
    }
    if (!u.leer && passtL !== passtR) {
      return falsch('Die Umformung gilt für beide Seiten. Rechne sie auch auf der ' + (passtL ? 'rechten' : 'linken') + ' Seite.');
    }
    return falsch('Diese Zeile folgt nicht ' + (u.leer ? '' : 'mit „| ' + u.op + ' ' + mitLuecken(u.text.slice(1)) + '“ ') + 'aus der Zeile darüber.');
  }

  /* Zeile einer Ungleichung (ab M7): Die Seiten folgen wie bei Gleichungen aus der Zeile darüber; das Relationszeichen bleibt,
     beim Multiplizieren/Dividieren mit einer negativen Zahl kehrt es sich um (beim Seitentausch ebenfalls). Das Umkehren
     muss mit ↻ hinter der Umformung markiert sein – und nur dann. Gleiche Lösungsmenge wie die Ausgangsungleichung. */
  var OP_NAME = { '+': 'Addieren', '−': 'Subtrahieren', '·': 'Multiplizieren mit einer positiven Zahl', ':': 'Dividieren durch eine positive Zahl' };
  function pruefeUngleichZeile(teil, u, prel, rel, lb, rb, zl, zr, passtL, passtR, menge, startMenge) {
    var soll = u.negativ ? umkehren(prel) : prel;
    var gerade = passtL && passtR, getauscht = gw(lb, zr) && gw(rb, zl);
    var seitenOk = gerade || getauscht;
    var relOk = (gerade && rel === soll) || (getauscht && rel === umkehren(soll));
    var gleicheMenge = mengeGleich(menge, startMenge);
    if (seitenOk && relOk && gleicheMenge) {
      if (u.negativ && !u.umkehr) return falsch('Markiere, dass sich das Zeichen umkehrt.');
      if (u.umkehr && !u.negativ) return falsch('Das Zeichen kehrt sich nur beim Multiplizieren oder Dividieren mit einer negativen Zahl um. Nimm die Markierung ↻ weg.');
      return { status: 'ok' };
    }
    if (seitenOk && relOk) return unv('Diese Umformung verändert die Lösungsmenge. Addiere oder subtrahiere Zahlen oder Vielfache von x; multipliziere oder dividiere nur mit Zahlen.');
    var hinweis = zeilenHinweis(teil, lb, rb, rel);
    if (hinweis) return falsch(hinweis);
    if (seitenOk) {
      if (u.negativ) {
        var z = zahlHTML(T().evaluate(u.baum, {}));
        return falsch('Du hast ' + (u.op === ':' ? 'durch ' + z + ' dividiert' : 'mit ' + z + ' multipliziert') + '. Dann kehrt sich das Zeichen um.');
      }
      var umgedreht = (gerade && rel === umkehren(soll)) || (getauscht && rel === soll);
      if (umgedreht) return falsch(u.leer ? 'Beim Vereinfachen bleibt das Zeichen gleich.' : 'Beim ' + OP_NAME[u.op] + ' bleibt das Zeichen gleich.');
      return falsch('Prüfe das Relationszeichen: Es bleibt beim Umformen gleich, außer beim Multiplizieren oder Dividieren mit einer negativen Zahl.');
    }
    if (gleicheMenge) {
      return unv(u.leer
        ? 'Die Ungleichung stimmt. Gib rechts hinter „|“ in der Zeile darüber an, was du auf beiden Seiten tust.'
        : 'Die Ungleichung stimmt, passt aber nicht zu deiner Umformung. Gib rechts genau an, was du auf beiden Seiten tust – oder mache nur einen Schritt pro Zeile.');
    }
    if (!u.leer && passtL !== passtR) {
      return falsch('Die Umformung gilt für beide Seiten. Rechne sie auch auf der ' + (passtL ? 'rechten' : 'linken') + ' Seite.');
    }
    return falsch('Diese Zeile folgt nicht ' + (u.leer ? '' : 'mit „| ' + u.op + ' ' + u.text.slice(1) + '“ ') + 'aus der Zeile darüber.');
  }

  /* Lösungsweg als Darstellung: „=“ untereinander, Umformungen rechts hinter „|“ auf gleicher Höhe.
     zeilen: ['3x + 5 = 17 | − 5', '3x = 12 | : 3', 'x = 4', 'L = {4}'] (auch 'L = { }' und 'L = ℝ').
     opt.nummern: „Zeile 1“ … davor. opt.markiert: Liste markierter Zeilen (Index ab 0). */
  /* Stelle des Strichs vor der Umformung (−1: keiner). Betragsstriche (ab M9) kommen paarweise vor: Der Umformungsstrich
     steht hinter dem Relationszeichen, vor ihm liegt eine gerade Anzahl Striche, und hinter ihm kommt kein Strich mehr.
     '|x − 1| + 2 = 7 | − 2' → Strich vor „− 2“. */
  function umformungsStrich(s) {
    var r = 0;
    for (var i = 0; i < s.length; i++) if (RELATIONEN.indexOf(s[i]) >= 0) { r = i; break; }
    var anzahl = 0;
    for (var k = r; k < s.length; k++) {
      if (s[k] !== '|') continue;
      if (anzahl % 2 === 0 && s.indexOf('|', k + 1) < 0) return k;
      anzahl++;
    }
    return -1;
  }
  function wegZeile(s) {
    s = String(s).trim();
    if (/^L\s*:/.test(s)) return { text: s.replace(/^L\s*:\s*/, '') };
    // Definitionsmenge über dem Lösungsweg (ab M8): 'D = ℝ \ {0; 2}'
    if (/^D\s*=/.test(s)) return { d: s };
    // Lösungsmenge einer Ungleichung (ab M7): 'L = {x | x < 4}' – der Strich gehört zur Menge, nicht zur Umformung
    if (/^L\s*=/.test(s)) return { l: 'L', r: s.replace(/^L\s*=\s*/, ''), rel: '=', u: '' };
    var u = '', k = umformungsStrich(s);
    if (k >= 0) { u = s.slice(k + 1).trim(); s = s.slice(0, k).trim(); }
    var g = teileGleichung(s) || { l: s, r: '', rel: '=' };
    return { l: g.l, r: g.r, rel: g.rel, u: u };
  }
  function seiteHTML(s) {
    var t = String(s).trim();
    return /^\{\s*\}$/.test(t) ? '{ }' : t === R_MENGE ? R_MENGE : T().termHTML(s);
  }
  function relHTML(rel) { return T().esc(rel || '='); }
  function wegZeileHTML(z, nr, markiert) {
    var w = typeof z === 'string' ? wegZeile(z) : z;
    var html = (nr ? '<span class="weg-nr" data-nr="' + nr + '">Zeile ' + nr + '</span>' : '');
    if (w.text != null) return html + '<span class="weg-l term">L:</span><span class="weg-rest">' + T().esc(w.text) + '</span>';
    if (w.d != null) return html + '<span class="weg-d term">' + T().termHTML(w.d) + '</span>';
    return html + '<span class="weg-l term">' + seiteHTML(w.l) + '</span><span class="weg-gl">' + relHTML(w.rel) + '</span><span class="weg-r term">' + seiteHTML(w.r) +
      '</span><span class="weg-u">' + (w.u ? umformungHTML(w.u) : '') + '</span>';
  }
  function wegHTML(zeilen, opt) {
    opt = opt || {};
    return '<div class="weg' + (opt.nummern ? ' mit-nummern' : '') + '">' + zeilen.map(function (z, i) {
      var mark = (opt.markiert || []).indexOf(i) >= 0;
      return '<div class="weg-zeile' + (mark ? ' markiert' : '') + '">' + wegZeileHTML(z, opt.nummern ? i + 1 : 0) + '</div>';
    }).join('') + '</div>' + (opt.probe ? '<p class="probe">' + T().textHTML(opt.probe) + '</p>' : '');
  }

  /* Lösungsmenge-Eingabe: L = { … } (Klammern fest, leer = keine Lösung) oder der Knopf „L = ℝ“.
     { typ: 'menge', loesung: 6 | 'keine' | 'alle' }
     Ab M9: loesung: [−1, 5] (mehrere Zahlen, mit „;“ eingegeben, Reihenfolge egal), fehler: [{ menge: [6], text }] */
  function rMenge(teil) {
    var box = el('div', 'teil teil-menge');
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    var richtig = alsMenge(teil.loesung);
    var zeile = el('div', 'feld-zeile menge-zeile');
    zeile.appendChild(el('span', 'menge-l term', 'L ='));
    if (istUngleichMenge(teil.loesung)) return rUngleichMenge(teil, box, zeile, richtig);
    var f = new TW.eingabe.Feld('menge', '…');
    zeile.appendChild(mengeKlammer(f));
    box.appendChild(zeile);
    if (teil.betrag) box.appendChild(el('div', 'teil-hinweis', 'Mehrere Zahlen trennst du mit „;“.'));   // ab M9
    var unendlich = false;
    var kn = el('button', 'option menge-unendlich', rKnopfHTML());
    kn.type = 'button';
    kn.setAttribute('aria-pressed', 'false');
    function setUnendlich(an) {
      unendlich = an;
      kn.setAttribute('aria-pressed', an ? 'true' : 'false');
      zeile.classList.toggle('aus', an);
      box.classList.remove('falsch');
      if (an && f.wert) f.setWert('');
    }
    kn.addEventListener('click', function () { if (!box.classList.contains('gesperrt')) setUnendlich(!unendlich); });
    f.onAenderungIntern = function () { if (unendlich && f.wert) setUnendlich(false); };
    if (!teil.ohneR) box.appendChild(kn);   // ohneR: Knopf „L = ℝ“ ausblenden (M5 vor S2.7)
    return {
      el: box, felder: [f],
      pruefen: function () {
        var m = leseMenge(f.wert, unendlich);
        if (m.meldung) return unv(m.meldung);
        var ok = mengeGleich(m.menge, richtig);
        var mf = ok ? {} : mengeFehler(teil, m.menge, unendlich ? null : f.wert, richtig);
        if (mf.unv) return unv(mf.unv);
        f.el.classList.toggle('falsch', !ok && !unendlich);
        box.classList.toggle('falsch', !ok && unendlich);
        return ok ? { status: 'ok' } : falsch(mf.text || dHinweis(m.menge, teil.D) || mengeHinweis(richtig, teil.betrag));
      },
      loesungHTML: function () { return (teil.label ? T().textHTML(teil.label) + ' ' : '') + mengeHTML(richtig); }
    };
  }

  /* Definitionsmenge (ab M8): D = ℝ \ { … } mit festen Klammern; eingegeben werden die ausgeschlossenen Zahlen,
     mehrere mit „;“ getrennt, Reihenfolge egal.
     { typ: 'dmenge', loesung: [0, 1], fehler: [{ menge: [3], text }] } */
  function leseDMenge(wert) {
    var teile = String(wert).split(';').map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; });
    if (!teile.length) return { meldung: 'Gib zwischen den Klammern die Zahlen an, die nicht zur Definitionsmenge gehören.' };
    var zahlen = [];
    for (var i = 0; i < teile.length; i++) {
      var z = leseZahl(teile[i]);
      if (z === null) return { meldung: '„' + teile[i] + '“ ist keine Zahl. Mehrere Zahlen trennst du mit „;“.' };
      if (!zahlen.some(function (a) { return nah(a, z); })) zahlen.push(z);
    }
    return { zahlen: zahlen };
  }
  function zahlenGleich(a, b) {
    return a.length === b.length && a.every(function (x) { return b.some(function (y) { return nah(x, y); }); });
  }
  function rDMenge(teil) {
    var box = el('div', 'teil teil-menge teil-dmenge');
    if (teil.label) box.appendChild(el('div', 'teil-label', T().textHTML(teil.label)));
    var zeile = el('div', 'feld-zeile menge-zeile');
    zeile.appendChild(el('span', 'menge-l term', 'D = ℝ \\'));
    var f = new TW.eingabe.Feld('dmenge', '…');
    zeile.appendChild(mengeKlammer(f));
    box.appendChild(zeile);
    box.appendChild(el('div', 'teil-hinweis', 'Mehrere Zahlen trennst du mit „;“.'));
    return {
      el: box, felder: [f],
      pruefen: function () {
        var d = leseDMenge(f.wert);
        if (d.meldung) return unv(d.meldung);
        var ok = zahlenGleich(d.zahlen, teil.loesung);
        f.el.classList.toggle('falsch', !ok);
        if (ok) return { status: 'ok' };
        var liste = teil.fehler || [];
        for (var i = 0; i < liste.length; i++) if (zahlenGleich(d.zahlen, liste[i].menge)) return falsch(liste[i].text);
        // „0,1“ statt „0; 1“: Das Komma steht für Dezimalzahlen (kein Fehlversuch)
        if (/,/.test(f.wert)) {
          var mitKomma = leseDMenge(f.wert.replace(/,/g, ';'));
          if (mitKomma.zahlen && zahlenGleich(mitKomma.zahlen, teil.loesung)) return unv('Mehrere Zahlen trennst du mit „;“. Das Komma steht in Dezimalzahlen.');
        }
        return falsch();
      },
      loesungHTML: function () { return (teil.label ? T().textHTML(teil.label) + ' ' : '') + dHTML(teil.loesung); }
    };
  }

  /* Lösungsmenge einer Ungleichung (ab M7): { typ: 'menge', loesung: '{x | x > 4}' } → L = {x | x [Zeichen] [Zahl]};
     Doppelungleichung: loesung: '{x | −2 < x ≤ 3}' → L = {x | [Zahl] [Zeichen] x [Zeichen] [Zahl]}. Dazu der Knopf „L = ℝ“. */
  function rUngleichMenge(teil, box, zeile, richtig) {
    var unendlich = false;
    var eing = ungleichEingabe(richtig.art === 'intervall', function (art, p) { return new TW.eingabe.Feld(art, p); },
      function () { if (unendlich) setUnendlich(false); box.classList.remove('falsch'); });
    zeile.appendChild(eing.el);
    box.appendChild(zeile);
    var kn = el('button', 'option menge-unendlich', rKnopfHTML());
    kn.type = 'button';
    kn.setAttribute('aria-pressed', 'false');
    function setUnendlich(an) {
      unendlich = an;
      kn.setAttribute('aria-pressed', an ? 'true' : 'false');
      zeile.classList.toggle('aus', an);
      box.classList.remove('falsch');
      if (an && !eing.leer()) eing.leeren();
    }
    kn.addEventListener('click', function () { if (!box.classList.contains('gesperrt')) setUnendlich(!unendlich); });
    eing.felder.forEach(function (f) { f.onAenderungIntern = function () { if (unendlich && f.wert) setUnendlich(false); }; });
    if (!teil.ohneR) box.appendChild(kn);
    return {
      el: box, felder: eing.felder,
      pruefen: function () {
        eing.falsch(false);
        var m = unendlich ? { menge: { art: 'alle' } } : eing.lesen();
        if (m.meldung) return unv(m.meldung);
        var ok = mengeGleich(m.menge, richtig);
        if (!unendlich) eing.falsch(!ok);
        box.classList.toggle('falsch', !ok && unendlich);
        return ok ? { status: 'ok' } : falsch(ungleichHinweis(m.menge, richtig));
      },
      loesungHTML: function () { return (teil.label ? T().textHTML(teil.label) + ' ' : '') + mengeHTML(richtig); }
    };
  }

  /* Lösungsweg-Eingabe: Zeile für Zeile eine Gleichung, rechts die Umformung hinter „|“, am Ende L = {…}.
     { typ: 'weg', start: '3x − 5 = 16', zeilen: 3 (Zeilen der Musterlösung = Höchstwert), weg: [Musterlösung], fehler: [...] }
     pruefen() liefert 'zeile' für eine richtige Gleichungszeile (die Teilaufgabe geht weiter) und 'ok' für die richtige
     Lösungsmenge. opt.wegStand: bereits richtige Zeilen (beim Wiederöffnen). */
  var MAX_WEG_ZEILEN = 12;
  function rWeg(teil, opt) {
    opt = opt || {};
    var box = el('div', 'teil teil-weg');
    var start = teileGleichung(teil.start);
    // Ungleichung (ab M7): Relationszeichen statt „=“ (Auswahl je Zeile), Knopf „↻“ neben der Umformung
    var ungl = start.rel !== '=';
    box.appendChild(el('div', 'teil-hinweis', ungl
      ? 'Schreibe in jede Zeile eine Ungleichung und wähle das Relationszeichen. Rechts hinter „|“ gibst du an, was du auf beiden Seiten tust. Kehrt sich das Zeichen um, tippst du auf „↻“. Zum Schluss gibst du die Lösungsmenge an.'
      : 'Schreibe in jede Zeile eine Gleichung. Rechts hinter „|“ gibst du an, was du auf beiden Seiten tust. Zum Schluss gibst du die Lösungsmenge an.' +
        (teil.betrag ? ' Steht der Betrag allein, tippst du auf „Fallunterscheidung“.' : '') +
        (teil.betrag ? ' Mehrere Zahlen trennst du mit „;“.' : '')));
    // Bruchgleichung (ab M8): Die Definitionsmenge steht fest über der Eingabe
    var aus = ungl ? null : dAus(teil);
    var bruch = !ungl && !!(aus || teil.bruch);
    if (aus) box.appendChild(el('div', 'weg-d-zeile', dHTML(aus)));
    var startMenge = loesungsmenge(T().parse(start.l), T().parse(start.r), start.rel, aus);
    var zeilen = [{ l: start.l, r: start.r, rel: start.rel, u: '' }];
    var fallStand = null;   // Fallunterscheidung (ab M9): schon richtige Zeilen der Fälle
    (opt.wegStand || []).forEach(function (z, i) {
      if (z.f) { fallStand = z.f; return; }
      if (i === 0) zeilen[0].u = z.u || '';
      else zeilen.push({ l: z.l, r: z.r, rel: z.rel || '=', u: z.u || '' });
    });
    var gitter = el('div', 'weg-eingabe' + (ungl ? ' weg-ungl' : '') + (bruch ? ' weg-bruch' : ''));
    box.appendChild(gitter);
    var modusLeiste = el('div', 'weg-modus');
    box.appendChild(modusLeiste);
    var felder = [];
    var umfFeld, lFeld, rFeld, mFeld, zWahl, mEing, umkehrKnopf;
    var modus = 'gleichung', unendlich = false, fertig = false, endMenge = null, umkehr = false;
    var naechster = null;   // per Knopf gewählte Art der nächsten Zeile ('gleichung' | 'menge')
    /* Fallunterscheidung (ab M9, teil.faelle): Steht der Betrag allein (|T| = b mit b > 0), führen zwei Pfeile vom Betrag
       zu den Spalten „1. Fall“ und „2. Fall“; die Lösungsmenge steht darunter. */
    var fallHuelle = null, bereich = null;
    // Knopf „Fallunterscheidung“ (in Modulen mit Betrag): nur sinnvoll, wenn |T| = b mit b > 0 dasteht
    var mitFall = !!teil.betrag && !ungl;
    function fallHinweis(z) {
      var lb = T().parse(z.l), rb = T().parse(z.r);
      if (!betraege(lb, betraege(rb)).length) return 'In der letzten Zeile steht kein Betrag. Eine Fallunterscheidung brauchst du hier nicht.';
      var q = betragAllein(lb, rb);
      if (!q) return 'Eine Fallunterscheidung machst du erst, wenn der Betrag allein auf einer Seite steht und auf der anderen Seite eine Zahl. Forme vorher um.';
      if (q.b < -1e-9) return 'Auf der anderen Seite steht eine negative Zahl. Ein Abstand ist nie negativ – dafür brauchst du keine Fallunterscheidung.';
      if (q.b <= 1e-9) return 'Auf der anderen Seite steht 0. Dann gibt es nur einen Fall: Der Term zwischen den Betragsstrichen ist 0.';
      return '';
    }
    function fallZeile(z) { return mitFall && !fallHinweis(z); }
    function fallStarten() {
      var z = zeilen[zeilen.length - 1];
      bereich = fallBereich({ quelle: { l: z.l, r: z.r }, richtig: startMenge, teil: teil, stand: fallStand, opt: opt });
      fallHuelle = el('div', 'fall fall-weg');
      box.insertBefore(fallHuelle, gitter);
      fallHuelle.appendChild(gitter);
      fallHuelle.appendChild(bereich.el);
      modusLeiste.innerHTML = '';
      modusLeiste.style.display = 'none';
      felder.length = 0;
      bereich.felder.forEach(function (f) { felder.push(f); });
      bereich.felderAktualisieren = function () { felder.length = 0; bereich.felder.forEach(function (f) { felder.push(f); }); };
    }
    function fallAnzahl() { return zeilen.length - 1 + (bereich ? bereich.anzahl() : 0); }
    function fallOeffnen() {
      if (normText(umfFeld.wert)) umfFeld.setWert('');
      fallStarten();
      zeichnen();
      bereich.ersteFelder().aktivieren();
      if (opt.onAenderung) opt.onAenderung();
    }

    function feld(art, platz) {
      var f = new TW.eingabe.Feld(art, platz);
      f.onEnter = opt.onEnter;
      f.onAenderung = opt.onAenderung;
      return f;
    }
    function neueFelder() {
      umfFeld = feld('term', 'Umformung');
      umfFeld.el.classList.add('feld-umf');
      lFeld = feld('term', 'linke Seite');
      rFeld = feld('term', 'rechte Seite');
      felder.length = 0;
      felder.push(umfFeld, lFeld, rFeld);
      if (ungl) {
        zWahl = new ZeichenWahl(function () { if (opt.onAenderung) opt.onAenderung(); });
        mEing = ungleichEingabe(false, feld, function () { if (unendlich) { unendlich = false; zeichnen(); } });
        mEing.felder.forEach(function (f) { f.onAenderungIntern = function () { if (unendlich && f.wert) { unendlich = false; zeichnen(); } }; });
        mFeld = mEing.felder[0];
        umkehr = false;
        umkehrKnopf = el('button', 'umkehr-knopf', '↻');
        umkehrKnopf.type = 'button';
        umkehrKnopf.setAttribute('aria-label', 'Zeichen umkehren');
        umkehrKnopf.setAttribute('aria-pressed', 'false');
        umkehrKnopf.addEventListener('click', function () {
          if (box.classList.contains('gesperrt')) return;
          umkehr = !umkehr;
          umkehrKnopf.setAttribute('aria-pressed', umkehr ? 'true' : 'false');
          if (opt.onAenderung) opt.onAenderung();
        });
      } else {
        mFeld = feld('menge', '…');
        mFeld.onAenderungIntern = function () { if (unendlich && mFeld.wert) { unendlich = false; zeichnen(); } };
      }
      felder.push(mFeld);
    }
    // Umformung mit Markierung ↻ (ab M7)
    function umfText() { return umfFeld.wert + (ungl && umkehr ? '↻' : ''); }
    // Liegt die Zeile schon in der Form x = Zahl vor (oder ist x weggefallen)? Dann folgt die Lösungsmenge.
    function istEndzeile(z) {
      var lv = T().variablen(T().parse(z.l)), rv = T().parse(z.r) && T().variablen(T().parse(z.r));
      if (!lv.length && !rv.length) return true;
      // Betrag allein auf einer Seite (ab M9): |x − 1| = 5 – jetzt als Abstand lesen
      if ((T().parse(z.l).t === 'abs' && !rv.length) || (T().parse(z.r).t === 'abs' && !lv.length)) return true;
      return (normText(z.l) === 'x' && !rv.length) || (normText(z.r) === 'x' && !lv.length);
    }
    function zelle(klasse, inhalt) {
      var c = el('span', klasse);
      if (typeof inhalt === 'string') c.innerHTML = inhalt; else if (inhalt) c.appendChild(inhalt);
      return c;
    }
    function zeichnen() {
      gitter.innerHTML = '';
      zeilen.forEach(function (z, i) {
        var reihe = el('div', 'weg-reihe' + (i === 0 ? ' weg-start' : ''));
        var letzte = i === zeilen.length - 1;
        var quelle = letzte && bereich ? (T().parse(z.l).t === 'abs' ? 'l' : 'r') : '';
        reihe.appendChild(zelle('weg-l term' + (quelle === 'l' ? ' fall-quelle' : ''), seiteHTML(z.l)));
        reihe.appendChild(zelle('weg-gl', relHTML(z.rel)));
        reihe.appendChild(zelle('weg-r term' + (quelle === 'r' ? ' fall-quelle' : ''), seiteHTML(z.r)));
        if (letzte && !fertig && modus === 'gleichung' && !bereich) {
          reihe.appendChild(zelle('weg-strich', '|'));
          var uz = zelle('weg-u' + (ungl ? ' weg-u-umkehr' : ''), umfFeld.el);
          if (ungl) uz.appendChild(umkehrKnopf);
          reihe.appendChild(uz);
        } else {
          reihe.appendChild(zelle('weg-strich', z.u ? '|' : ''));
          reihe.appendChild(zelle('weg-u', z.u ? umformungHTML(z.u).replace(/^\| /, '') : ''));
        }
        gitter.appendChild(reihe);
      });
      if (bereich) return;
      if (fertig) {
        var end = el('div', 'weg-reihe weg-ende');
        end.innerHTML = '<span class="weg-l term">L</span><span class="weg-gl">=</span><span class="weg-r term">' + mengeInnenHTML(endMenge) + '</span>';
        gitter.appendChild(end);
        modusLeiste.innerHTML = '';
        return;
      }
      var neu = el('div', 'weg-reihe weg-neu');
      if (modus === 'gleichung') {
        neu.appendChild(zelle('weg-l', lFeld.el));
        neu.appendChild(zelle('weg-gl', ungl ? zWahl.el : '='));
        neu.appendChild(zelle('weg-r', rFeld.el));
      } else {
        neu.appendChild(zelle('weg-l term', 'L'));
        neu.appendChild(zelle('weg-gl', '='));
        neu.appendChild(zelle('weg-r' + (ungl ? ' weg-menge-ungl' : '') + (unendlich ? ' aus' : ''), ungl ? mEing.el : mengeKlammer(mFeld)));
      }
      gitter.appendChild(neu);
      // Wahl: nächste Zeile ist eine Gleichung oder die Lösungsmenge.
      // Ist die offene Gleichungszeile schon ausgefüllt, prüft der Knopf sie (wie „Prüfen“) und öffnet danach die gewählte Zeile.
      modusLeiste.innerHTML = '';
      modusLeiste.appendChild(el('span', 'weg-modus-titel', 'Nächste Zeile:'));
      [['gleichung', ungl ? 'Ungleichung' : 'Gleichung'], ['menge', 'Lösungsmenge']].concat(mitFall ? [['fall', 'Fallunterscheidung']] : []).forEach(function (m) {
        var b = el('button', 'chip', m[1]);
        b.type = 'button';
        b.setAttribute('aria-pressed', modus === m[0] ? 'true' : 'false');
        b.addEventListener('click', function () {
          if (box.classList.contains('gesperrt')) return;
          if (modus === 'gleichung' && (normText(lFeld.wert) || normText(rFeld.wert)) && opt.onEnter) {
            naechster = m[0];
            opt.onEnter();
            return;
          }
          if (m[0] === 'fall') {
            // Fallunterscheidung öffnen – oder über „Prüfen“ einen Hinweis zeigen, warum sie hier nicht passt
            if (fallZeile(zeilen[zeilen.length - 1])) { fallOeffnen(); return; }
            naechster = 'fall';
            if (opt.onEnter) opt.onEnter();
            return;
          }
          if (modus === m[0]) return;
          modus = m[0];
          zeichnen();
          (modus === 'menge' ? mFeld : lFeld).aktivieren();
          if (opt.onAenderung) opt.onAenderung();
        });
        modusLeiste.appendChild(b);
      });
      if (modus === 'menge' && !teil.ohneR) {
        var u = el('button', 'chip', rKnopfHTML());
        u.type = 'button';
        u.setAttribute('aria-pressed', unendlich ? 'true' : 'false');
        u.addEventListener('click', function () {
          if (box.classList.contains('gesperrt')) return;
          unendlich = !unendlich;
          if (unendlich) { if (ungl) mEing.leeren(); else if (mFeld.wert) mFeld.setWert(''); }
          zeichnen();
        });
        modusLeiste.appendChild(u);
      }
    }
    neueFelder();
    if (zeilen.length > 1 && istEndzeile(zeilen[zeilen.length - 1])) modus = 'menge';
    if (fallStand && fallZeile(zeilen[zeilen.length - 1])) fallStarten();   // beim Wiederöffnen
    zeichnen();

    return {
      el: box, felder: felder,
      pruefen: function () {
        if (fertig) return { status: 'ok' };
        if (bereich) {
          var fe = bereich.pruefen();
          bereich.felderAktualisieren();
          if (fe.status === 'ok') { fertig = true; return { status: 'ok', anzahl: fallAnzahl() }; }
          if (fe.status !== 'zeile') return fe;
          return { status: 'zeile', anzahl: fallAnzahl(),
            zeilen: zeilen.map(function (z) { return { l: z.l, r: z.r, rel: z.rel, u: z.u }; }).concat([{ f: bereich.stand() }]) };
        }
        var wunsch = naechster;
        naechster = null;
        // Knopf „Fallunterscheidung“ ohne neue Zeile: Hinweis, warum sie hier (noch) nicht passt
        if (wunsch === 'fall' && !(modus === 'gleichung' && (normText(lFeld.wert) || normText(rFeld.wert)))) {
          return unv(fallHinweis(zeilen[zeilen.length - 1]) || 'Tippe auf „Fallunterscheidung“.');
        }
        var prev = zeilen[zeilen.length - 1];
        [lFeld, rFeld, mFeld].forEach(function (f) { f.el.classList.remove('falsch'); });
        if (ungl) { mEing.falsch(false); zWahl.el.classList.remove('falsch'); }
        if (modus === 'menge') {
          if (normText(umfFeld.wert)) return unv('Hinter der letzten ' + (ungl ? 'Ungleichung' : 'Gleichung') + ' steht keine Umformung mehr. Lösche sie oder schreibe noch eine ' + (ungl ? 'Ungleichung' : 'Gleichung') + '.');
          var m = unendlich ? { menge: { art: 'alle' } } : ungl ? mEing.lesen() : leseMenge(mFeld.wert, unendlich);
          if (m.meldung) return unv(m.meldung);
          if (!mengeGleich(m.menge, startMenge)) {
            var mf = ungl || unendlich ? {} : mengeFehler(teil, m.menge, mFeld.wert, startMenge);   // gezielte Rückmeldung (ab M9)
            if (mf.unv) return unv(mf.unv);
            if (!unendlich) { if (ungl) mEing.falsch(true); else mFeld.el.classList.add('falsch'); }
            return falsch(mf.text || dHinweis(m.menge, aus) || mengeHinweis(startMenge, teil.betrag) || (ungl && ungleichHinweis(m.menge, startMenge)) || 'Die Lösungsmenge stimmt noch nicht. Schau dir die letzte Zeile genau an.');
          }
          fertig = true;
          endMenge = m.menge;
          zeichnen();
          return { status: 'ok', zeilen: zeilen.length };
        }
        if (zeilen.length >= MAX_WEG_ZEILEN) return unv('Das sind schon sehr viele Zeilen. Gib jetzt die Lösungsmenge an.');
        var rel = ungl ? (zWahl.wert || '=') : '=';
        var erg = pruefeZeile(teil, prev, umfText(), lFeld.wert, rFeld.wert, startMenge, rel);
        if (erg.status === 'falsch') { lFeld.el.classList.add('falsch'); rFeld.el.classList.add('falsch'); if (ungl) zWahl.el.classList.add('falsch'); }
        if (erg.status !== 'ok') return erg;
        prev.u = normText(umfText());
        var neu = { l: lFeld.wert, r: rFeld.wert, rel: rel, u: '' };
        zeilen.push(neu);
        neueFelder();
        modus = wunsch && wunsch !== 'fall' ? wunsch : (istEndzeile(neu) ? 'menge' : 'gleichung');
        if (wunsch === 'fall' && fallZeile(neu)) { fallStarten(); modus = 'gleichung'; }
        zeichnen();
        if (bereich) bereich.ersteFelder().aktivieren();
        else (modus === 'menge' ? mFeld : umfFeld).aktivieren();
        return { status: 'zeile', anzahl: bereich ? fallAnzahl() : undefined,
          zeilen: zeilen.map(function (z) { return { l: z.l, r: z.r, rel: z.rel, u: z.u }; }) };
      },
      loesungHTML: function () {
        if (teil.weg && teil.faelle) return wegFallHTML(teil, aus);
        return teil.weg ? wegHTML((aus ? [dText(aus)] : []).concat(teil.weg)) : mengeHTML(startMenge);
      },
      nachSperren: function () { modusLeiste.innerHTML = ''; if (bereich) { bereich.nachSperren(); return; } if (!fertig) zeichnenGesperrt(); }
    };
    // Gesperrt ohne Abschluss (Lösung angesehen): nur die richtigen Zeilen stehen lassen
    function zeichnenGesperrt() {
      fertig = false;
      var reihen = gitter.querySelectorAll('.weg-neu');
      Array.prototype.forEach.call(reihen, function (r) { r.remove(); });
      var u = gitter.querySelector('.feld-umf');
      if (u && u.parentNode) u.parentNode.innerHTML = '';
    }
  }

  /* ---------- Fallunterscheidung (ab M9) ----------
     Von der Betragsgleichung |T| = b führen zwei gerade Pfeile (sie beginnen am Betrag) zu den Spalten „1. Fall“ und
     „2. Fall“. Jede Spalte: Zeile für Zeile Gleichung und Umformung (geprüft wie bei der Lösungsweg-Eingabe). Unter den
     Spalten die Lösungsmenge. XP je richtige Zeile bis zeilen.
     typ 'weg' (Module mit betrag): Knopf „Fallunterscheidung“ neben „Gleichung“ und „Lösungsmenge“; steht |T| = b (b > 0) da,
       öffnet er die Fälle, sonst gibt es einen Hinweis (kein Fehlversuch). faelle (S2.2, S3.1 b) = Musterlösung der Fälle;
       Lösungsweg bis |T| = b (b > 0), danach die Fälle; die SuS schreiben auch die erste Zeile
       jedes Falls (T = b bzw. T = −b). zeilen = Zeilen des Wegs ohne Start + alle Zeilen der Fälle + L. */
  // Pfeile: zunächst leer, gezeichnet werden sie nach dem Einfügen (fallPfeileZeichnen misst Betrag und Spalten)
  function pfeileSVG() { return '<svg class="fall-pfeile" width="100%" height="46" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"></svg>'; }
  // Pfeil nach unten (schmale Ansicht: Spalten untereinander)
  function pfeilRunterHTML() { return '<span class="fall-pfeil-runter" aria-hidden="true">↓</span>'; }
  function fallSpaltenHTML(faelle, loesung) {
    return pfeileSVG() + '<div class="fall-spalten">' + faelle.map(function (zeilen, i) {
      return '<div class="fall-spalte">' + pfeilRunterHTML() + '<div class="fall-titel">' + (i + 1) + '. Fall</div>' + wegHTML(zeilen) + '</div>';
    }).join('') + '</div><div class="fall-l">' + mengeHTML(alsMenge(loesung)) + '</div>';
  }
  // Musterlösung (S2.2, S3.1 b): Lösungsweg bis |T| = b, von dort die Pfeile zu den Fällen
  function wegFallHTML(teil, aus) {
    var html = wegHTML((aus ? [dText(aus)] : []).concat(teil.weg));
    var letzte = wegZeile(teil.weg[teil.weg.length - 1]);
    var seite = T().parse(letzte.l).t === 'abs' ? 'weg-l' : 'weg-r';
    var k = html.lastIndexOf('<span class="' + seite + ' term">');
    if (k >= 0) html = html.slice(0, k) + '<span class="' + seite + ' term fall-quelle">' + html.slice(k + ('<span class="' + seite + ' term">').length);
    return '<div class="fall fall-anzeige">' + html + fallSpaltenHTML(teil.faelle, loesungAusWeg(teil)) + '</div>';
  }
  // Lösungsmenge einer Aufgabe mit Fällen: aus loesung oder aus der Ausgangsgleichung
  function loesungAusWeg(teil) {
    if (teil.loesung != null) return teil.loesung;
    var m = loesungsmengeText(teil.start);
    return m.art === 'mehrere' ? m.xs : m.art === 'eine' ? m.x : m.art;
  }
  // |T| = b allein (Betrag auf einer Seite, Zahl auf der anderen): { T, b } oder null
  function betragAllein(l, r) {
    var lb = typeof l === 'string' ? T().parse(l) : l, rb = typeof r === 'string' ? T().parse(r) : r;
    if (lb.t === 'abs' && !T().variablen(rb).length) return { T: lb.a, b: T().evaluate(rb, {}) };
    if (rb.t === 'abs' && !T().variablen(lb).length) return { T: rb.a, b: T().evaluate(lb, {}) };
    return null;
  }

  /* Geschwungene Pfeile zeichnen: vom Betrag (.fall-quelle) zur Mitte jeder Spalte. Läuft nach jedem Einfügen in die Seite
     und bei jeder Größenänderung; in der schmalen Ansicht ist das SVG ausgeblendet (dort Pfeile ↓ über den Spalten). */
  function fallPfeileZeichnen() {
    Array.prototype.forEach.call(document.querySelectorAll('.fall'), function (f) {
      var svg = f.querySelector('.fall-pfeile'), q = f.querySelector('.fall-quelle');
      var spalten = f.querySelectorAll('.fall-spalte');
      if (!svg || !q || spalten.length < 2) return;
      var sr = svg.getBoundingClientRect();
      if (!sr.width || !sr.height) return;
      // Mitte des Betrags selbst (nicht der ganzen Zelle): über einen Range um den Inhalt
      var qr = q.getBoundingClientRect(), H = sr.height;
      if (document.createRange) {
        var rg = document.createRange();
        rg.selectNodeContents(q);
        var tr = rg.getBoundingClientRect();
        if (tr.width) qr = tr;
      }
      var sx = qr.left + qr.width / 2 - sr.left, sy = 3;   // der Betrag steht direkt über dem Bild der Pfeile
      var html = '<defs><marker id="fall-spitze" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">' +
        '<path d="M0 0 L10 5 L0 10 z" class="fall-spitze"/></marker></defs>';
      Array.prototype.forEach.call(spalten, function (sp) {
        var r = sp.getBoundingClientRect(), zx = r.left + r.width / 2 - sr.left;
        // gerade Pfeile vom Betrag zur Mitte der Spalte
        html += '<path d="M' + sx + ' ' + sy + ' L' + zx + ' ' + (H - 2) +
          '" class="fall-linie" marker-end="url(#fall-spitze)"/>';
      });
      svg.innerHTML = html;
    });
  }
  var pfeileGeplant = false;
  function pfeileSpaeter() {
    if (pfeileGeplant) return;
    pfeileGeplant = true;
    (window.requestAnimationFrame || setTimeout)(function () { pfeileGeplant = false; fallPfeileZeichnen(); });
  }
  if (typeof MutationObserver !== 'undefined') {
    var beobachter = new MutationObserver(function (liste) {
      for (var i = 0; i < liste.length; i++) {
        var n = liste[i].addedNodes;
        for (var k = 0; k < n.length; k++) if (n[k].nodeType === 1 && (n[k].classList.contains('fall') || n[k].querySelector('.fall'))) { pfeileSpaeter(); return; }
        if (liste[i].target.closest && liste[i].target.closest('.fall')) { pfeileSpaeter(); return; }
      }
    });
    var starten = function () { if (document.body) beobachter.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) starten(); else document.addEventListener('DOMContentLoaded', starten);
  }
  window.addEventListener('resize', pfeileSpaeter);

  /* Bereich mit zwei Fällen und der Lösungsmenge darunter (für 'weg' mit faelle). Die SuS schreiben jede Zeile der Fälle selbst.
     cfg: { quelle: { l, r } (|T| = b), richtig: Lösungsmenge, teil (gezielte Rückmeldungen), stand: [[Zeilen], [Zeilen]], opt: { onEnter, onAenderung } }
     Liefert { el, felder, pruefen(), anzahl(), stand(), nachSperren() }. */
  function fallBereich(cfg) {
    var opt = cfg.opt || {};
    var q = betragAllein(cfg.quelle.l, cfg.quelle.r);
    var b = q ? q.b : 0;
    var faelleMengen = [b, -b].map(function (z) { return loesungsmenge(q.T, { t: 'num', v: z }); });
    var wurzel = el('div', 'fall-bereich');
    wurzel.insertAdjacentHTML('beforeend', pfeileSVG());
    var spaltenBox = el('div', 'fall-spalten');
    wurzel.appendChild(spaltenBox);
    var felder = [];
    var fertig = false;
    var erzwungen = null, wunschNach = null;   // per Knopf gewählte Spalte und Art der nächsten Zeile
    function feld(art, platz) {
      var f = new TW.eingabe.Feld(art, platz);
      f.onEnter = opt.onEnter;
      f.onAenderung = opt.onAenderung;
      return f;
    }
    var spalten = [0, 1].map(function (i) {
      var sp = { nr: i + 1, zeilen: [], art: 0, el: el('div', 'fall-spalte'), gitter: el('div', 'weg-eingabe') };
      ((cfg.stand && cfg.stand[i]) || []).forEach(function (z) {
        sp.zeilen.push({ l: z.l, r: z.r, rel: '=', u: z.u || '' });
      });
      if (sp.zeilen.length) {
        sp.menge = loesungsmenge(T().parse(sp.zeilen[0].l), T().parse(sp.zeilen[0].r));
        sp.art = mengeGleich(sp.menge, faelleMengen[0]) ? 1 : 2;
      }
      sp.el.innerHTML = pfeilRunterHTML() + '<div class="fall-titel">' + sp.nr + '. Fall</div>';
      sp.el.appendChild(sp.gitter);
      sp.leiste = el('div', 'weg-modus fall-modus');   // „Nächste Zeile: Gleichung | Lösungsmenge“ wie im Lösungsweg
      sp.el.appendChild(sp.leiste);
      spaltenBox.appendChild(sp.el);
      sp.umf = feld('term', 'Umformung');
      sp.umf.el.classList.add('feld-umf');
      sp.l = feld('term', 'links');
      sp.r = feld('term', 'rechts');
      return sp;
    });
    var mFeld = feld('menge', '…');
    var lZeile = el('div', 'feld-zeile menge-zeile fall-l');
    lZeile.appendChild(el('span', 'menge-l term', 'L ='));
    lZeile.appendChild(mengeKlammer(mFeld));
    wurzel.appendChild(lZeile);

    function endzeile(z) {
      var lv = T().variablen(T().parse(z.l)), rv = T().variablen(T().parse(z.r));
      if (!lv.length && !rv.length) return true;
      return (normText(z.l) === 'x' && !rv.length) || (normText(z.r) === 'x' && !lv.length);
    }
    function offen(sp) { return !fertig && (!sp.zeilen.length || !endzeile(sp.zeilen[sp.zeilen.length - 1])); }
    function zelle(klasse, inhalt) {
      var c = el('span', klasse);
      if (typeof inhalt === 'string') c.innerHTML = inhalt; else if (inhalt) c.appendChild(inhalt);
      return c;
    }
    function zeichneSpalte(sp) {
      sp.gitter.innerHTML = '';
      var auf = offen(sp);
      sp.zeilen.forEach(function (z, i) {
        var reihe = el('div', 'weg-reihe');
        reihe.appendChild(zelle('weg-l term', seiteHTML(z.l)));
        reihe.appendChild(zelle('weg-gl', '='));
        reihe.appendChild(zelle('weg-r term', seiteHTML(z.r)));
        if (auf && i === sp.zeilen.length - 1) {
          reihe.appendChild(zelle('weg-strich', '|'));
          reihe.appendChild(zelle('weg-u', sp.umf.el));
        } else {
          reihe.appendChild(zelle('weg-strich', z.u ? '|' : ''));
          reihe.appendChild(zelle('weg-u', z.u ? umformungHTML(z.u).replace(/^\| /, '') : ''));
        }
        sp.gitter.appendChild(reihe);
      });
      if (auf) {
        var neu = el('div', 'weg-reihe weg-neu');
        neu.appendChild(zelle('weg-l', sp.l.el));
        neu.appendChild(zelle('weg-gl', '='));
        neu.appendChild(zelle('weg-r', sp.r.el));
        sp.gitter.appendChild(neu);
      }
      // Knopf je Spalte: Ist die offene Zeile ausgefüllt, prüft er sie (wie „Prüfen“) und öffnet danach eine neue Zeile.
      sp.leiste.innerHTML = '';
      if (!auf) return;
      sp.leiste.appendChild(el('span', 'weg-modus-titel', 'Nächste Zeile:'));
      // nur „Gleichung“: das Feld der Lösungsmenge steht schon unter den Spalten
      [['gleichung', 'Gleichung']].forEach(function (m) {
        var k = el('button', 'chip', m[1]);
        k.type = 'button';
        k.setAttribute('aria-pressed', 'true');
        k.addEventListener('click', function () {
          if (wurzel.closest('.gesperrt')) return;
          if ((normText(sp.l.wert) || normText(sp.r.wert)) && opt.onEnter) {
            erzwungen = sp;
            wunschNach = m[0];
            opt.onEnter();
            return;
          }
          (m[0] === 'menge' ? mFeld : sp.l).aktivieren();
        });
        sp.leiste.appendChild(k);
      });
    }
    function felderSammeln() {
      felder.length = 0;
      spalten.forEach(function (sp) { if (offen(sp)) { if (sp.zeilen.length) felder.push(sp.umf); felder.push(sp.l, sp.r); } });
      felder.push(mFeld);
    }
    function anzahl() { return spalten.reduce(function (s, sp) { return s + sp.zeilen.length; }, 0); }
    spalten.forEach(zeichneSpalte);
    felderSammeln();

    // Erste Zeile eines Falls (S2.2): T = b oder T = −b (auch schon vereinfacht), nicht derselbe Fall wie in der anderen Spalte
    function pruefeKopf(sp) {
      if (normText(sp.l.wert) === '' || normText(sp.r.wert) === '') return unv('Fülle beide Seiten der Gleichung aus.');
      var pl = T().parseSicher(sp.l.wert);
      if (pl.fehler) return unv('Linke Seite: ' + pl.fehler);
      var pr = T().parseSicher(sp.r.wert);
      if (pr.fehler) return unv('Rechte Seite: ' + pr.fehler);
      if (betraege(pl.baum, betraege(pr.baum)).length) return unv('In den Fällen stehen keine Betragsstriche mehr.');
      var m = loesungsmenge(pl.baum, pr.baum);
      if (m.art === 'variable') return unv('Verwende in der Gleichung nur die Variable x.');
      var art = mengeGleich(m, faelleMengen[0]) ? 1 : mengeGleich(m, faelleMengen[1]) ? 2 : 0;
      if (!art) return falsch('Der Term zwischen den Betragsstrichen hat von 0 den Abstand ' + zahlHTML(b) + '. Also ist er ' + zahlHTML(b) + ' oder ' + zahlHTML(-b) + '.');
      var andere = spalten[2 - sp.nr];
      if (andere.art === art) return unv('Diesen Fall hast du schon in der anderen Spalte. Schreibe hier den anderen Fall.');
      sp.art = art;
      sp.menge = m;
      return { status: 'ok' };
    }
    // Welche Spalte prüfen? Die mit dem aktiven Feld, sonst die erste mit ausgefüllter neuer Zeile.
    function spalteZumPruefen() {
      if (erzwungen) { var e = erzwungen; erzwungen = null; return e; }
      var akt = TW.eingabe.aktivesFeld();
      var mitAktiv = spalten.filter(function (sp) { return offen(sp) && [sp.umf, sp.l, sp.r].indexOf(akt) >= 0; })[0];
      if (mitAktiv && (normText(mitAktiv.l.wert) || normText(mitAktiv.r.wert))) return mitAktiv;
      if (akt === mFeld && mFeld.wert !== '') return null;
      return spalten.filter(function (sp) { return offen(sp) && (normText(sp.l.wert) || normText(sp.r.wert)); })[0] || null;
    }

    return {
      el: wurzel, felder: felder, anzahl: anzahl,
      stand: function () { return spalten.map(function (sp) { return sp.zeilen.map(function (z) { return { l: z.l, r: z.r, u: z.u }; }); }); },
      ersteFelder: function () { return felder[0]; },
      pruefen: function () {
        if (fertig) return { status: 'ok' };
        mFeld.el.classList.remove('falsch');
        var sp = spalteZumPruefen();
        var wunsch = wunschNach;
        wunschNach = null;
        if (sp) {
          sp.l.el.classList.remove('falsch'); sp.r.el.classList.remove('falsch');
          var erg;
          if (!sp.zeilen.length) erg = pruefeKopf(sp);
          else {
            var prev = sp.zeilen[sp.zeilen.length - 1];
            erg = pruefeZeile({ start: sp.zeilen[0].l + ' = ' + sp.zeilen[0].r }, prev, sp.umf.wert, sp.l.wert, sp.r.wert, sp.menge);
          }
          if (erg.status !== 'ok') {
            if (erg.status === 'falsch') { sp.l.el.classList.add('falsch'); sp.r.el.classList.add('falsch'); }
            erg.meldung = sp.nr + '. Fall: ' + (erg.meldung || 'Das stimmt noch nicht.');
            return erg;
          }
          if (sp.zeilen.length) sp.zeilen[sp.zeilen.length - 1].u = normText(sp.umf.wert);
          sp.zeilen.push({ l: sp.l.wert, r: sp.r.wert, rel: '=', u: '' });
          [sp.umf, sp.l, sp.r].forEach(function (f) { f.setWert(''); });
          zeichneSpalte(sp);
          felderSammeln();
          var naechste = wunsch === 'menge' ? mFeld : offen(sp) ? sp.umf : spalten.filter(offen).map(function (s) { return s.zeilen.length ? s.umf : s.l; })[0] || mFeld;
          naechste.aktivieren();
          pfeileSpaeter();
          return { status: 'zeile' };
        }
        if (mFeld.wert === '' && spalten.some(offen)) return unv('Schreibe in einer Spalte die nächste Gleichung – oder gib unten die Lösungsmenge an.');
        var m = leseMenge(mFeld.wert);
        if (m.meldung) return unv(m.meldung);
        if (!mengeGleich(m.menge, cfg.richtig)) {
          var mf = mengeFehler(cfg.teil, m.menge, mFeld.wert, cfg.richtig);
          if (mf.unv) return unv(mf.unv);
          mFeld.el.classList.add('falsch');
          return falsch(mf.text || 'Die Lösungsmenge stimmt noch nicht. Sie enthält die Lösungen aus beiden Fällen.');
        }
        fertig = true;
        spalten.forEach(zeichneSpalte);
        lZeile.innerHTML = mengeHTML(m.menge);
        return { status: 'ok' };
      },
      // Lösung angesehen: nur die richtigen Zeilen stehen lassen
      nachSperren: function () {
        if (fertig) return;
        Array.prototype.forEach.call(wurzel.querySelectorAll('.weg-neu'), function (r) { r.remove(); });
        Array.prototype.forEach.call(wurzel.querySelectorAll('.fall-modus'), function (r) { r.innerHTML = ''; });
        Array.prototype.forEach.call(wurzel.querySelectorAll('.feld-umf'), function (u) { if (u.parentNode) u.parentNode.innerHTML = ''; });
      }
    };
  }

  /* Zeilen ordnen: Zeilen und Umformungen als Karten; die Umformungen kommen rechts an die Zeilen.
     { typ: 'ordnen', karten: [Zeilen in Anzeige-Reihenfolge], umformungen: ['| : 5', '| + 4'], loesung: ['5x − 4 = 26 | + 4', …] } */
  /* textKarten: true (ab M6): Karten mit Text (Terme in Backticks, Zeilenumbruch mit \n), ohne Umformungen – z. B. die
     Schritte des Lösungsplans. loesung = die Kartentexte in der richtigen Reihenfolge. */
  function textKarteHTML(t) { return String(t).split('\n').map(function (z) { return T().textHTML(z); }).join('<br>'); }
  function rOrdnen(teil) {
    var textModus = !!teil.textKarten;
    var mitU = !textModus && (teil.umformungen || []).length > 0;
    var box = el('div', 'teil teil-ordnen' + (textModus ? ' ordnen-text' : ''));
    box.appendChild(el('div', 'teil-hinweis', 'Ziehe jede Karte auf ihren Platz – oder tippe erst die Karte und dann den Platz an. Tippst du eine gelegte Karte an, kommt sie zurück.'));
    var soll = textModus ? teil.loesung.map(function (t) { return { roh: t, u: '' }; }) : teil.loesung.map(wegZeile);
    var karten = teil.karten.map(function (t) { return { art: 'z', text: t }; })
      .concat((teil.umformungen || []).map(function (t) { return { art: 'u', text: t.replace(/^\|\s*/, '') }; }));
    function karteHTML(k) { return textModus ? textKarteHTML(k.text) : k.art === 'z' ? '<span class="term">' + T().termHTML(k.text) + '</span>' : umformungHTML(k.text); }
    var platz = { z: [], u: [] };    // platz.z[i] = Kartenindex
    var aktivKarte = null, aktivPlatz = null;
    function gesperrt() { return box.classList.contains('gesperrt'); }

    var gitter = el('div', 'ordnen-gitter');
    var plaetze = { z: [], u: [] };
    soll.forEach(function (s, i) {
      var reihe = el('div', 'ordnen-reihe' + (mitU ? '' : ' ohne-umformung'));
      (mitU ? ['z', 'u'] : ['z']).forEach(function (art) {
        if (art === 'u') reihe.appendChild(el('span', 'ordnen-strich', '|'));
        var p = el('button', 'ordnen-platz platz-' + art);
        p.type = 'button';
        p.dataset.art = art;
        p.dataset.i = i;
        p.setAttribute('aria-label', (art === 'z' ? (textModus ? 'Platz für Schritt ' : 'Platz für Zeile ') : 'Platz für die Umformung hinter Zeile ') + (i + 1));
        p.addEventListener('click', function () { platzTippen(art, i); });
        plaetze[art][i] = p;
        reihe.appendChild(p);
      });
      gitter.appendChild(reihe);
    });
    box.appendChild(gitter);
    box.appendChild(el('div', 'teil-hinweis karten-titel', 'Karten'));
    var liste = el('div', 'ordnen-karten');
    var knoepfe = karten.map(function (k, ki) {
      var b = el('button', 'karte-wahl ordnen-karte karte-' + k.art, karteHTML(k));
      b.type = 'button';
      b.addEventListener('click', function () {
        if (gesperrt() || b._gezogen) { b._gezogen = false; return; }
        if (aktivPlatz && aktivPlatz.art === k.art) return legen(ki, aktivPlatz.art, aktivPlatz.i);
        aktivPlatz = null;
        aktivKarte = aktivKarte === ki ? null : ki;
        zeichnen();
      });
      ziehbar(b, { gesperrt: gesperrt, selektor: '.ordnen-platz',
        erlaubt: function (p) { return box.contains(p) && p.dataset.art === k.art; },
        ablegen: function (p) { legen(ki, p.dataset.art, Number(p.dataset.i)); } });
      liste.appendChild(b);
      return b;
    });
    box.appendChild(liste);

    function legen(ki, art, i) {
      ['z', 'u'].forEach(function (a) { platz[a].forEach(function (k, j) { if (k === ki) platz[a][j] = undefined; }); });
      platz[art][i] = ki;
      plaetze[art][i].classList.remove('falsch');
      aktivKarte = null; aktivPlatz = null;
      zeichnen();
    }
    function platzTippen(art, i) {
      if (gesperrt()) return;
      if (aktivKarte !== null && karten[aktivKarte].art === art) return legen(aktivKarte, art, i);
      if (platz[art][i] !== undefined) { platz[art][i] = undefined; aktivPlatz = null; aktivKarte = null; zeichnen(); return; }
      aktivKarte = null;
      aktivPlatz = aktivPlatz && aktivPlatz.art === art && aktivPlatz.i === i ? null : { art: art, i: i };
      zeichnen();
    }
    function zeichnen() {
      ['z', 'u'].forEach(function (art) {
        plaetze[art].forEach(function (p, i) {
          var ki = platz[art][i];
          p.innerHTML = ki === undefined ? '<span class="gedaempft">' + (art === 'z' ? (textModus ? 'Schritt ' : 'Zeile ') + (i + 1) : 'Umformung') + '</span>'
            : (art === 'z' ? karteHTML(karten[ki]) : umformungHTML(karten[ki].text).replace(/^\| /, ''));
          p.classList.toggle('belegt', ki !== undefined);
          p.classList.toggle('aktiv', !!aktivPlatz && aktivPlatz.art === art && aktivPlatz.i === i && !gesperrt());
        });
      });
      knoepfe.forEach(function (b, ki) {
        var benutzt = platz.z.indexOf(ki) >= 0 || platz.u.indexOf(ki) >= 0;
        b.classList.toggle('benutzt', benutzt);
        b.classList.toggle('gewaehlt', ki === aktivKarte && !gesperrt());
      });
    }
    zeichnen();

    return {
      el: box, felder: [],
      pruefen: function () {
        var anzahlU = karten.filter(function (k) { return k.art === 'u'; }).length;
        var gelegtU = platz.u.filter(function (k) { return k !== undefined; }).length;
        for (var i = 0; i < soll.length; i++) {
          if (platz.z[i] === undefined) return unv('Lege auf jeden Platz eine Zeile.');
        }
        if (gelegtU < anzahlU) return unv('Lege auch alle Umformungen rechts an die Zeilen.');
        var ok = true;
        soll.forEach(function (s, i) {
          var zOk = normText(karten[platz.z[i]].text) === normText(s.roh != null ? s.roh : s.text != null ? 'L:' + s.text : s.l + '=' + s.r);
          var uIst = platz.u[i] === undefined ? '' : karten[platz.u[i]].text;
          var uOk = normText(uIst) === normText(s.u || '');
          plaetze.z[i].classList.toggle('falsch', !zOk);
          if (mitU) plaetze.u[i].classList.toggle('falsch', !uOk);
          if (!zOk || !uOk) ok = false;
        });
        return ok ? { status: 'ok' } : falsch('Die rot markierten Plätze stimmen noch nicht.');
      },
      loesungHTML: function () {
        if (textModus) return '<ol class="ordnen-loesung">' + teil.loesung.map(function (t) { return '<li>' + textKarteHTML(t) + '</li>'; }).join('') + '</ol>';
        return wegHTML(teil.loesung);
      },
      nachSperren: zeichnen
    };
  }

  /* Notations-Detektiv: Zeilen antippen (mehrere richtig). { typ: 'detektiv', zeilen: ['4x + 6 = x + 15 | − x', …], richtig: [1, 3] } */
  function rDetektiv(teil) {
    var box = el('div', 'teil teil-detektiv');
    box.appendChild(el('div', 'teil-hinweis', 'Tippe alle Zeilen an, in denen gegen eine Schreibregel verstoßen wird. Mehrere können richtig sein.'));
    var liste = el('div', 'detektiv-liste');
    var gewaehlt = {};
    var knoepfe = teil.zeilen.map(function (z, i) {
      var b = el('button', 'detektiv-zeile', wegZeileHTML(z, i + 1));
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (box.classList.contains('gesperrt')) return;
        gewaehlt[i] = !gewaehlt[i];
        b.setAttribute('aria-pressed', gewaehlt[i] ? 'true' : 'false');
        box.classList.remove('falsch');
      });
      liste.appendChild(b);
      return b;
    });
    box.appendChild(liste);
    return {
      el: box, felder: [],
      pruefen: function () {
        var wahl = knoepfe.map(function (b, i) { return i; }).filter(function (i) { return gewaehlt[i]; });
        if (!wahl.length) return unv('Tippe mindestens eine Zeile an.');
        var ok = wahl.join(',') === teil.richtig.slice().sort().join(',');
        box.classList.toggle('falsch', !ok);
        return ok ? { status: 'ok' } : falsch('Noch nicht ganz richtig.');
      },
      loesungHTML: function () {
        return wegHTML(teil.zeilen, { nummern: true, markiert: teil.richtig }) + '<span class="gedaempft">Verstöße: ' +
          teil.richtig.map(function (i) { return 'Zeile ' + (i + 1); }).join(', ') + '</span>';
      }
    };
  }

  function hatKlammer(n) {
    if (!n) return false;
    if (n.t === 'paren') return true;
    return hatKlammer(n.a) || hatKlammer(n.b);
  }

  /* Gleichungseingabe (M5 S3.2): beide Seiten mit dem Term-Parser.
     { typ: 'gleichung', ziel: −2 | 'keine' | 'alle', klammern: true (auf beiden Seiten eine Klammer), beispiel: '…' } */
  function rGleichung(teil) {
    var box = el('div', 'teil teil-gleichung');
    var zeile = el('div', 'gleichung-zeile');
    var fl = new TW.eingabe.Feld('term', 'linke Seite');
    var fr = new TW.eingabe.Feld('term', 'rechte Seite');
    zeile.appendChild(fl.el);
    zeile.appendChild(el('span', 'weg-gl', '='));
    zeile.appendChild(fr.el);
    box.appendChild(zeile);
    var ziel = alsMenge(teil.ziel);
    function art(m) {
      return m.art === 'eine' ? 'genau eine Lösung (x = ' + zahlHTML(m.x) + ')' : m.art === 'keine' ? 'keine Lösung' : 'unendlich viele Lösungen';
    }
    return {
      el: box, felder: [fl, fr],
      pruefen: function () {
        fl.el.classList.remove('falsch'); fr.el.classList.remove('falsch');
        if (fl.wert === '' || fr.wert === '') return unv('Fülle beide Seiten der Gleichung aus.');
        var pl = T().parseSicher(fl.wert);
        if (pl.fehler) return unv('Linke Seite: ' + pl.fehler);
        var pr = T().parseSicher(fr.wert);
        if (pr.fehler) return unv('Rechte Seite: ' + pr.fehler);
        var m = loesungsmenge(pl.baum, pr.baum);
        if (m.art === 'variable') return unv('Verwende in der Gleichung nur die Variable x.');
        if (T().variablen(pl.baum).concat(T().variablen(pr.baum)).indexOf('x') < 0) return unv('Deine Gleichung muss x enthalten.');
        if (m.art === 'nichtlinear' || nennerListe(pl.baum, nennerListe(pr.baum)).length) return unv('Erstelle eine Gleichung ohne x² und ohne Division durch x.');
        if (!mengeGleich(m, ziel)) {
          fl.el.classList.add('falsch'); fr.el.classList.add('falsch');
          if (ziel.art === 'eine' && m.art === 'eine') return falsch('Setze x = ' + zahlHTML(ziel.x) + ' in deine Gleichung ein: Die beiden Seiten haben verschiedene Werte.');
          return falsch('Deine Gleichung hat ' + art(m) + '. Sie soll ' + (ziel.art === 'eine' ? 'genau eine Lösung haben: x = ' + zahlHTML(ziel.x) : art(ziel) + ' haben') + '.');
        }
        if (teil.klammern && !(hatKlammer(pl.baum) && hatKlammer(pr.baum))) return unv('Deine Gleichung stimmt. Schreibe aber auf beiden Seiten eine Klammer.');
        return { status: 'ok' };
      },
      loesungHTML: function () { return 'Zum Beispiel: <span class="term">' + T().termHTML(teil.beispiel) + '</span>'; }
    };
  }

  var RENDERER = {
    zahl: rZahl, auswahl1: rAuswahl, auswahlN: rAuswahl, zuordnen: rZuordnen, karten: rKarten,
    term: rTerm, mehrere: rMehrere, tabelle: rTabelle, gegenbeispiel: rGegenbeispiel,
    richtigFalsch: rRichtigFalsch, zeile: rZeile, luecken: rLuecken, pascal: rPascal,
    menge: rMenge, weg: rWeg, ordnen: rOrdnen, detektiv: rDetektiv, gleichung: rGleichung,
    punkt: rPunkt, dmenge: rDMenge
  };

  /* Stellt eine Teilaufgabe dar (mit eigener Bildschirm-Tastatur, falls nötig). */
  function renderTeil(teil, optionen) {
    optionen = optionen || {};
    var r = RENDERER[teil.typ](teil, optionen);
    var tastatur = null;
    if (r.felder.length) {
      tastatur = new TW.eingabe.Tastatur({ bruch: teil.bruch, betrag: teil.betrag });
      r.el.appendChild(tastatur.el);
      r.felder.forEach(function (f) {
        f.onEnter = optionen.onEnter;
        f.onAenderung = optionen.onAenderung;
      });
      setTimeout(function () { if (document.body.contains(r.felder[0].el)) r.felder[0].aktivieren(); }, 0);
    }
    r.sperren = function () {
      r.el.classList.add('gesperrt');
      r.felder.forEach(function (f) { f.gesperrt = true; f.el.classList.remove('aktiv'); });
      if (tastatur) tastatur.el.remove();
      if (r.nachSperren) r.nachSperren();
    };
    return r;
  }

  // Nur die Lösung einer Teilaufgabe (z. B. für bereits erledigte Teilaufgaben beim Wiederöffnen).
  // kurz: nur das Ergebnis, ohne Lösungsweg (erledigte Teilaufgaben beim Wiederöffnen)
  function loesungTeil(teil, kurz) {
    if (kurz && teil.weg) teil = Object.assign({}, teil, { weg: null });
    if (kurz && teil.faelle) teil = Object.assign({}, teil, { faelle: null });   // Fallunterscheidung (ab M9): nur L
    return RENDERER[teil.typ](teil).loesungHTML();
  }

  /* ---------- Bilder ---------- */
  // Streichholz-Muster: Quadrate oder Dreiecke in einer Reihe, mehrere Figuren nebeneinander.
  function streichholzSVG(bild) {
    var L = 34;                 // Länge eines Holzes
    var hoehe = bild.form === 'dreieck' ? L * Math.sqrt(3) / 2 : L;
    var luecke = 34;
    var figuren = bild.anzahlen || [1, 2, 3];
    var hoelzer = [];
    var x0 = 10;
    var breiten = [];
    figuren.forEach(function (n) {
      var b;
      if (bild.form === 'dreieck') {
        // Zickzack aus n + 1 schrägen Hölzern, dazu die waagerechten Kanten
        var punkte = [];
        for (var k = 0; k < n + 2; k++) {
          var unten = k % 2 === 0;
          punkte.push([x0 + Math.floor(k / 2) * L + (unten ? 0 : L / 2), unten ? hoehe : 0]);
        }
        for (var i = 0; i < n + 1; i++) hoelzer.push([punkte[i], punkte[i + 1]]);
        for (var j = 0; j < n; j++) {
          var basis = j % 2 === 0 ? hoehe : 0;
          var start = x0 + Math.floor(j / 2) * L + (j % 2 === 0 ? 0 : L / 2);
          hoelzer.push([[start, basis], [start + L, basis]]);
        }
        b = Math.max.apply(null, punkte.map(function (p) { return p[0]; })) - x0;
      } else {
        for (var q = 0; q < n; q++) {
          hoelzer.push([[x0 + q * L, 0], [x0 + (q + 1) * L, 0]]);
          hoelzer.push([[x0 + q * L, L], [x0 + (q + 1) * L, L]]);
        }
        for (var v = 0; v <= n; v++) hoelzer.push([[x0 + v * L, 0], [x0 + v * L, L]]);
        b = n * L;
      }
      breiten.push([x0, b]);
      x0 += b + luecke;
    });
    var oben = 12;
    var w = x0 - luecke + 10;
    var h = hoehe + oben + 34;
    // feste Darstellungsgröße (1,6-fach), damit Quadrate und Dreiecke gleich groß wirken; schmaler wird es nur bei wenig Platz
    var svg = '<svg class="bild-svg" width="' + Math.round(w * 1.6) + '" height="' + Math.round(h * 1.6) + '" viewBox="0 0 ' + w.toFixed(1) + ' ' + h.toFixed(1) + '" role="img" aria-label="' +
      T().esc(bild.alt || 'Streichholz-Muster') + '" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 ' + oben + ')">';
    hoelzer.forEach(function (hz) {
      var a = hz[0], e = hz[1];
      // Holz etwas kürzer als die Kante, damit die einzelnen Hölzer zu sehen sind
      var dx = e[0] - a[0], dy = e[1] - a[1], len = Math.sqrt(dx * dx + dy * dy);
      var ux = dx / len, uy = dy / len, k = 2.5;
      var ax = a[0] + ux * k, ay = a[1] + uy * k, ex = e[0] - ux * k, ey = e[1] - uy * k;
      svg += '<line x1="' + ax.toFixed(1) + '" y1="' + ay.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) +
        '" class="holz"/><circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="3" class="holz-kopf"/>';
    });
    var name = bild.form === 'dreieck' ? ['Dreieck', 'Dreiecke'] : ['Quadrat', 'Quadrate'];
    figuren.forEach(function (n, i) {
      svg += '<text x="' + (breiten[i][0] + breiten[i][1] / 2).toFixed(1) + '" y="' + (hoehe + 26).toFixed(1) +
        '" text-anchor="middle" class="bild-text">' + n + ' ' + (n === 1 ? name[0] : name[1]) + '</text>';
    });
    return svg + '</g></svg>';
  }

  /* Term als SVG-Text: kursive Variablen, echtes Minus, Malpunkt, hochgestellte Exponenten. */
  var HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function termSVG(src) {
    var s = String(src).replace(/\*/g, '·').replace(/-/g, '−').replace(/\s+/g, '');
    var out = '', vorher = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '+' || c === '−' || c === '·' || c === ':' || c === '=') {
        var vz = (c === '−' || c === '+') && (vorher === '' || vorher === '(' || vorher === '=');
        out += vz ? c : ' ' + c + ' ';
      } else if (HOCH.indexOf(c) >= 0) {
        out += '<tspan dy="-7" font-size="11">' + HOCH.indexOf(c) + '</tspan><tspan dy="7"> </tspan>';   // Haarleerzeichen trägt die Rückverschiebung
      } else if (/[a-z]/i.test(c)) {
        out += '<tspan font-style="italic">' + c + '</tspan>';
      } else out += T().esc(c === '.' ? ',' : c);
      vorher = c;
    }
    return out;
  }

  function svgRahmen(w, h, alt, inhalt) {
    return '<svg class="bild-svg" width="' + Math.round(w * 1.3) + '" height="' + Math.round(h * 1.3) + '" viewBox="0 0 ' + w + ' ' + h +
      '" role="img" aria-label="' + T().esc(alt || '') + '" xmlns="http://www.w3.org/2000/svg">' + inhalt + '</svg>';
  }
  function svgText(x, y, term, anker, klasse) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" class="bild-term' + (klasse ? ' ' + klasse : '') + '">' + termSVG(term) + '</text>';
  }

  // Rechteck: seiten = [untere Seite, rechte Seite]
  function rechteckSVG(bild) {
    var s = bild.seiten;
    var inhalt = '<rect x="20" y="16" width="190" height="90" class="figur"/>' +
      svgText(115, 128, s[0]) + svgText(218, 66, s[1], 'start');
    return svgRahmen(300, 140, bild.alt || 'Rechteck mit den Seitenlängen ' + s[0] + ' und ' + s[1], inhalt);
  }

  // Dreieck: seiten = [linke Seite, rechte Seite, Grundseite]
  function dreieckSVG(bild) {
    var s = bild.seiten;
    var A = [30, 130], B = [250, 130], C = [100, 20];
    var inhalt = '<polygon points="' + [A, B, C].map(function (p) { return p.join(','); }).join(' ') + '" class="figur"/>' +
      svgText(56, 72, s[0], 'end') + svgText(184, 70, s[1], 'start') + svgText(140, 152, s[2]);
    return svgRahmen(300, 162, bild.alt || 'Dreieck mit den Seitenlängen ' + s.join(', '), inhalt);
  }

  // Zahlenmauer mit drei Steinen unten; die oberen Steine bleiben leer.
  function zahlenmauerSVG(bild) {
    var b = 100, h = 40, x0 = 10, y0 = 10;
    var inhalt = '';
    [[1, 0], [2, 1], [3, 2]].forEach(function (r) {
      var anzahl = r[0], zeile = r[1];
      var start = x0 + (3 - anzahl) * b / 2;
      for (var i = 0; i < anzahl; i++) {
        var x = start + i * b, y = y0 + zeile * h;
        inhalt += '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + h + '" class="figur"/>';
        if (anzahl === 3) inhalt += svgText(x + b / 2, y + 26, bild.unten[i]);
      }
    });
    return svgRahmen(3 * b + 2 * x0, 3 * h + 2 * y0, bild.alt || 'Zahlenmauer, untere Reihe: ' + bild.unten.join('; '), inhalt);
  }

  // Text mit Termen in Backticks als SVG-Inhalt (Terme gesetzt, übriger Text normal)
  function mixSVG(text) {
    return String(text).split('`').map(function (t, i) { return i % 2 ? termSVG(t) : T().esc(t); }).join('');
  }

  /* Rechteckmodell (ab M2): Breite links, Länge in zwei Teile geteilt, Teilflächen farbig hinterlegt.
     { typ: 'flaeche', breite: '3', teile: ['x', '4'], flaechen: ['3 · x = 3x', '3 · 4 = 12'] (optional),
       gesamt: 'x + 4' (optional, Klammer unter der ganzen Länge), titel, unter (optional, Terme in Backticks) } */
  function flaecheSVG(bild) {
    var x0 = 44, b1 = 170, b2 = 90, h = 100;
    var y0 = (bild.titel ? 26 : 0) + (bild.unter ? 20 : 0) + 30;
    var inhalt = '';
    if (bild.titel) inhalt += '<text x="177" y="20" text-anchor="middle" class="bild-titel">' + mixSVG(bild.titel) + '</text>';
    if (bild.unter) inhalt += '<text x="177" y="' + (bild.titel ? 42 : 18) + '" text-anchor="middle" class="bild-text">' + mixSVG(bild.unter) + '</text>';
    inhalt += '<rect x="' + x0 + '" y="' + y0 + '" width="' + b1 + '" height="' + h + '" class="fl-1"/>' +
      '<rect x="' + (x0 + b1) + '" y="' + y0 + '" width="' + b2 + '" height="' + h + '" class="fl-2"/>' +
      svgText(x0 + b1 / 2, y0 - 9, bild.teile[0]) + svgText(x0 + b1 + b2 / 2, y0 - 9, bild.teile[1]) +
      svgText(x0 - 10, y0 + h / 2 + 5, bild.breite, 'end');
    if (bild.flaechen) {
      inhalt += svgText(x0 + b1 / 2, y0 + h / 2 + 5, bild.flaechen[0]) + svgText(x0 + b1 + b2 / 2, y0 + h / 2 + 5, bild.flaechen[1]);
    }
    var hoehe = y0 + h + 12;
    if (bild.gesamt) {
      var y = y0 + h + 6, a = x0, e = x0 + b1 + b2, m = (a + e) / 2;
      inhalt += '<path class="klammer" d="M' + a + ' ' + y + ' Q' + a + ' ' + (y + 8) + ' ' + (a + 10) + ' ' + (y + 8) + ' L' + (m - 10) + ' ' + (y + 8) +
        ' Q' + m + ' ' + (y + 8) + ' ' + m + ' ' + (y + 16) + ' Q' + m + ' ' + (y + 8) + ' ' + (m + 10) + ' ' + (y + 8) +
        ' L' + (e - 10) + ' ' + (y + 8) + ' Q' + e + ' ' + (y + 8) + ' ' + e + ' ' + y + '"/>' + svgText(m, y + 36, bild.gesamt);
      hoehe = y + 46;
    }
    var alt = bild.alt || 'Rechteck mit der Breite ' + bild.breite + ', in zwei Teilrechtecke geteilt: Länge ' + bild.teile[0] + ' und Länge ' + bild.teile[1];
    return svgRahmen(354, hoehe, alt, inhalt);
  }

  /* Bögen-Bild (M2-Einführung): 2 · (a − 5) = 2 · a − 2 · 5 = 2a − 10, zwei farbige Bögen von der 2 zu den Summanden. */
  function boegenSVG(bild) {
    var y = 112;
    function t(x, s, klasse, anker) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '" class="bild-gross' + (klasse ? ' ' + klasse : '') + '">' + termSVG(s) + '</text>';
    }
    // jedes Zeichen einzeln gesetzt (gleichmäßige Abstände), damit die Bögen genau auf a und −5 zeigen
    var zeichen = [[30, '2'], [46, '·'], [60, '('], [73, 'a', 'farbe-1'], [91, '−', 'farbe-2'], [107, '5', 'farbe-2'], [120, ')'],
      [142, '='], [164, '2', 'farbe-1'], [178, '·', 'farbe-1'], [192, 'a', 'farbe-1'], [214, '−', 'farbe-2'], [232, '2', 'farbe-2'],
      [246, '·', 'farbe-2'], [260, '5', 'farbe-2'], [284, '=']];
    var inhalt = '<defs>' +
      '<marker id="pfeil-f1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="farbe-1"/></marker>' +
      '<marker id="pfeil-f2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="farbe-2"/></marker></defs>' +
      '<text x="200" y="20" text-anchor="middle" class="bild-titel">Jeder Bogen bedeutet „mal“</text>' +
      '<path d="M30 90 Q52 54 71 89" class="bogen-1" marker-end="url(#pfeil-f1)"/>' +
      '<path d="M30 90 Q66 26 98 89" class="bogen-2" marker-end="url(#pfeil-f2)"/>' +
      zeichen.map(function (z) { return t(z[0], z[1], z[2]); }).join('') + t(302, '2a − 10', 'fett', 'start');
    return svgRahmen(400, 128,bild.alt || 'Ausmultiplizieren mit Bögen: 2 · (a − 5) = 2 · a − 2 · 5 = 2a − 10', inhalt);
  }

  // Geschweifte Klammer von a bis e (waagerecht unter dem Rechteck oder senkrecht rechts daneben), Spitze nach außen.
  function klammerPfad(a, e, q, senkrecht) {
    var m = (a + e) / 2;
    function p(l, w) { return senkrecht ? (q + w) + ' ' + l : l + ' ' + (q + w); }
    return '<path class="klammer" d="M' + p(a, 0) + ' Q' + p(a, 8) + ' ' + p(a + 10, 8) + ' L' + p(m - 10, 8) +
      ' Q' + p(m, 8) + ' ' + p(m, 16) + ' Q' + p(m, 8) + ' ' + p(m + 10, 8) + ' L' + p(e - 10, 8) + ' Q' + p(e, 8) + ' ' + p(e, 0) + '"/>';
  }

  /* Rechteck mit vier Teilflächen (ab M3), nicht maßstäblich.
     { typ: 'flaeche4', spalten: ['x', '3'] (oben, Länge), zeilen: ['x', '2'] (links, Breite),
       flaechen: ['x · x = x²', 'x · 3 = 3x', '2 · x = 2x', '2 · 3 = 6'] (optional, Reihenfolge oben links, oben rechts, unten links, unten rechts),
       gesamt: ['x + 3', 'x + 2'] (optional: Klammer unten über die ganze Länge, rechts über die ganze Höhe), titel (optional) } */
  /* Ab M4 zusätzlich: quadrat: true (Quadrat mit großem und kleinem Teilquadrat), farben: [1, 2, 2, 3]
     (Farbe je Teilfläche; die beiden Rechtecke gleich), gesamtFett: true. Mit Titel steht „nicht maßstäblich“
     beim Quadrat klein unter dem Titel. */
  function flaeche4SVG(bild) {
    var q = !!bild.quadrat;
    var W = 440, b1 = q ? 170 : 180, b2 = q ? 96 : 104, h1 = q ? b1 : 96, h2 = q ? b2 : 58;
    var hinweisOben = q && !!bild.titel;
    var x0 = q ? 70 : 64, y0 = (bild.titel ? 34 : 0) + (hinweisOben ? 16 : 0) + 30;
    var farben = bild.farben || [1, 2, 3, 4];
    var inhalt = '';
    if (bild.titel) inhalt += '<text x="' + W / 2 + '" y="20" text-anchor="middle" class="bild-titel">' + mixSVG(bild.titel) + '</text>';
    if (hinweisOben) inhalt += '<text x="' + W / 2 + '" y="38" text-anchor="middle" class="bild-text">nicht maßstäblich</text>';
    var xs = [x0, x0 + b1], ws = [b1, b2], ys = [y0, y0 + h1], hs = [h1, h2];
    [0, 1].forEach(function (z) {
      [0, 1].forEach(function (s) {
        var i = 2 * z + s;
        inhalt += '<rect x="' + xs[s] + '" y="' + ys[z] + '" width="' + ws[s] + '" height="' + hs[z] + '" class="fl-' + farben[i] + '"/>';
        if (bild.flaechen) inhalt += svgText(xs[s] + ws[s] / 2, ys[z] + hs[z] / 2 + 6, bild.flaechen[i]);
      });
    });
    inhalt += svgText(x0 + b1 / 2, y0 - 9, bild.spalten[0]) + svgText(x0 + b1 + b2 / 2, y0 - 9, bild.spalten[1]) +
      svgText(x0 - 10, y0 + h1 / 2 + 6, bild.zeilen[0], 'end') + svgText(x0 - 10, y0 + h1 + h2 / 2 + 6, bild.zeilen[1], 'end');
    var unten = y0 + h1 + h2, rechts = x0 + b1 + b2;
    var hoehe = unten + 12;
    if (bild.gesamt) {
      var fett = bild.gesamtFett ? 'fett' : '';
      inhalt += klammerPfad(x0, rechts, unten + 6) + svgText((x0 + rechts) / 2, unten + 40, bild.gesamt[0], 'middle', fett) +
        klammerPfad(y0, unten, rechts + 6, true) + svgText(rechts + 28, (y0 + unten) / 2 + 6, bild.gesamt[1], 'start', fett);
      hoehe = unten + 50;
    }
    if (!hinweisOben) inhalt += '<text x="' + (W - 6) + '" y="' + (hoehe + 6) + '" text-anchor="end" class="bild-text">nicht maßstäblich</text>';
    var alt = bild.alt || 'Rechteck, nicht maßstäblich, in vier Teilrechtecke geteilt: Länge ' + bild.spalten.join(' und ') + ', Breite ' + bild.zeilen.join(' und ');
    return svgRahmen(W, hoehe + (hinweisOben ? 4 : 12), alt, inhalt);
  }

  /* Pfeil nach rechts mit kleiner Beschriftung darüber (M4: Beet, ausgeschnittene Ecke) */
  function pfeilSVG(x1, x2, y, text) {
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" class="pfeil-linie"/>' +
      '<path d="M' + (x2 - 10) + ' ' + (y - 6) + ' L' + x2 + ' ' + y + ' L' + (x2 - 10) + ' ' + (y + 6) + ' z" class="pfeil-spitze"/>' +
      (text ? '<text x="' + (x1 + x2) / 2 + '" y="' + (y - 10) + '" text-anchor="middle" class="bild-text">' + T().esc(text) + '</text>' : '');
  }

  /* Quadratisches Beet vorher und nachher (M4 S2.4), nur die Seiten beschriftet.
     { typ: 'beet', vorher: 'x', nachher: 'x + 2' } – im neuen Quadrat ist das alte gestrichelt angedeutet. */
  function beetSVG(bild) {
    var s1 = 100, s2 = 140, y0 = 50, xa = 40, xb = 250;
    var inhalt =
      '<text x="' + (xa + s1 / 2) + '" y="14" text-anchor="middle" class="bild-text">vorher</text>' +
      '<rect x="' + xa + '" y="' + y0 + '" width="' + s1 + '" height="' + s1 + '" class="fl-3"/>' +
      svgText(xa + s1 / 2, y0 - 8, bild.vorher) + svgText(xa - 8, y0 + s1 / 2 + 6, bild.vorher, 'end') +
      pfeilSVG(xa + s1 + 22, xb - 46, y0 + s1 / 2) +
      '<text x="' + (xb + s2 / 2) + '" y="14" text-anchor="middle" class="bild-text">nachher</text>' +
      '<rect x="' + xb + '" y="' + y0 + '" width="' + s2 + '" height="' + s2 + '" class="fl-3"/>' +
      '<rect x="' + xb + '" y="' + y0 + '" width="' + s1 + '" height="' + s1 + '" class="gestrichelt"/>' +
      svgText(xb + s2 / 2, y0 - 8, bild.nachher) + svgText(xb - 8, y0 + s2 / 2 + 6, bild.nachher, 'end');
    return svgRahmen(420, y0 + s2 + 26, bild.alt || 'Quadratisches Beet vorher mit der Seitenlänge ' + bild.vorher +
      ', nachher mit der Seitenlänge ' + bild.nachher + ', nicht maßstäblich', inhalt +
      '<text x="414" y="' + (y0 + s2 + 20) + '" text-anchor="end" class="bild-text">nicht maßstäblich</text>');
  }

  /* Pascalsches Dreieck (M4 S3.3): { typ: 'pascal', zeilen: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]], leer: 5 }
     – darunter eine leere Zeile mit „leer“ Feldern. */
  function pascalSVG(bild) {
    var dx = 46, dy = 38, n = bild.zeilen.length + 1, W = Math.max(300, (bild.leer + 1) * dx), mitte = W / 2;
    var inhalt = '';
    bild.zeilen.forEach(function (z, r) {
      z.forEach(function (zahl, i) {
        var x = mitte + (i - (z.length - 1) / 2) * dx;
        inhalt += '<text x="' + x + '" y="' + (30 + r * dy) + '" text-anchor="middle" class="bild-gross">' + zahl + '</text>';
      });
    });
    var yl = 30 + (n - 1) * dy;
    for (var i = 0; i < bild.leer; i++) {
      var x = mitte + (i - (bild.leer - 1) / 2) * dx;
      inhalt += '<rect x="' + (x - 17) + '" y="' + (yl - 24) + '" width="34" height="32" rx="5" class="leerfeld"/>';
    }
    var zeilenText = bild.zeilen.map(function (z) { return z.join(' '); }).join('; ');
    return svgRahmen(W, yl + 20, bild.alt || 'Pascalsches Dreieck mit den Zeilen ' + zeilenText + ', darunter eine leere Zeile mit ' + bild.leer + ' Feldern', inhalt);
  }

  /* Ausgeschnittene Ecke (M4 S3.4): Quadrat a × a, Ecke b × b gestrichelt herausgeschnitten,
     Rest als Rechteck (a + b) × (a − b) neu gelegt. { typ: 'ecke', a: 'a', b: 'b', differenz: 'a − b', summe: 'a + b' } */
  function eckeSVG(bild) {
    var S = 150, B = 54, x0 = 44, y0 = 64, xr = 320;
    var R = S - B;   // a − b
    function t(x, y, s, anker, klasse) { return svgText(x, y, s, anker, klasse); }
    var inhalt = '<text x="300" y="20" text-anchor="middle" class="bild-titel">Ausgeschnittene Ecke: Rest neu zusammengelegt</text>' +
      // links: Quadrat mit ausgeschnittener Ecke
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + S + '" height="' + R + '" class="fl-1"/>' +
      '<rect x="' + x0 + '" y="' + (y0 + R) + '" width="' + R + '" height="' + B + '" class="fl-2"/>' +
      '<rect x="' + (x0 + R) + '" y="' + (y0 + R) + '" width="' + B + '" height="' + B + '" class="gestrichelt"/>' +
      t(x0 + S / 2, y0 - 8, bild.a) + t(x0 - 8, y0 + S / 2 + 6, bild.a, 'end') +
      t(x0 + S + 8, y0 + R / 2 + 6, bild.differenz, 'start') +
      t(x0 + R / 2, y0 + S + 20, bild.differenz) +
      t(x0 + R + B / 2, y0 + S + 20, bild.b) + t(x0 + S + 8, y0 + R + B / 2 + 6, bild.b, 'start') +
      pfeilSVG(x0 + S + 58, xr - 22, y0 + S / 2, 'umlegen') +
      // rechts: neues Rechteck
      '<rect x="' + xr + '" y="' + y0 + '" width="' + S + '" height="' + R + '" class="fl-1"/>' +
      '<rect x="' + (xr + S) + '" y="' + y0 + '" width="' + B + '" height="' + R + '" class="fl-2"/>' +
      t(xr + S / 2, y0 - 8, bild.a) + t(xr + S + B / 2, y0 - 8, bild.b) +
      klammerPfad(xr, xr + S + B, y0 + R + 6) + t(xr + (S + B) / 2, y0 + R + 40, bild.summe, 'middle', 'fett') +
      klammerPfad(y0, y0 + R, xr + S + B + 6, true) + t(xr + S + B + 28, y0 + R / 2 + 6, bild.differenz, 'start', 'fett');
    return svgRahmen(600, y0 + S + 30, bild.alt || 'Links ein Quadrat mit der Seitenlänge ' + bild.a + ', in einer Ecke ist ein Quadrat mit der Seitenlänge ' +
      bild.b + ' herausgeschnitten; der Rest besteht aus einem Rechteck ' + bild.a + ' mal ' + bild.differenz + ' und einem Rechteck ' + bild.differenz +
      ' mal ' + bild.b + '. Rechts sind die beiden Rechtecke zu einem Rechteck mit den Seiten ' + bild.summe + ' und ' + bild.differenz + ' umgelegt.', inhalt);
  }

  /* Vier-Bögen-Bild (M3-Einführung): (x + 2)(x + 3) = x² + 3x + 2x + 6, darunter = x² + 5x + 6 („=“ untereinander).
     Vom x der ersten Klammer zwei Bögen oben (Farbe 1), von der 2 zwei Bögen unten (Farbe 2). */
  function boegen4SVG(bild) {
    var y = 112, y2 = 156, gl = 170;
    function t(x, s, klasse, anker, yy) {
      return '<text x="' + x + '" y="' + (yy || y) + '" text-anchor="' + (anker || 'middle') + '" class="bild-gross' + (klasse ? ' ' + klasse : '') + '">' + termSVG(s) + '</text>';
    }
    var zeichen = [[24, '('], [35, 'x', 'farbe-1'], [53, '+', 'farbe-2'], [70, '2', 'farbe-2'], [81, ')'],
      [92, '('], [104, 'x'], [122, '+'], [139, '3'], [150, ')'], [gl, '=']];
    var inhalt = '<defs>' +
      '<marker id="pfeil4-f1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="farbe-1"/></marker>' +
      '<marker id="pfeil4-f2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="farbe-2"/></marker></defs>' +
      '<text x="200" y="20" text-anchor="middle" class="bild-titel">Vier Bögen, vier Teilprodukte</text>' +
      '<path d="M35 92 Q70 52 102 91" class="bogen-1" marker-end="url(#pfeil4-f1)"/>' +
      '<path d="M35 92 Q88 22 137 91" class="bogen-1" marker-end="url(#pfeil4-f1)"/>' +
      '<path d="M70 118 Q87 150 102 119" class="bogen-2" marker-end="url(#pfeil4-f2)"/>' +
      '<path d="M70 118 Q105 176 137 119" class="bogen-2" marker-end="url(#pfeil4-f2)"/>' +
      zeichen.map(function (z) { return t(z[0], z[1], z[2]); }).join('') +
      '<text x="' + (gl + 14) + '" y="' + y + '" text-anchor="start" class="bild-gross"><tspan class="farbe-1">' + termSVG('x² + 3x') +
      '</tspan><tspan class="farbe-2"> + ' + termSVG('2x + 6') + '</tspan></text>' +
      t(gl, '=', '', 'middle', y2) + t(gl + 14, 'x² + 5x + 6', 'fett', 'start', y2);
    return svgRahmen(400, 172, bild.alt || 'Ausmultiplizieren mit vier Bögen: (x + 2)(x + 3) = x² + 3x + 2x + 6, nächste Zeile = x² + 5x + 6', inhalt);
  }

  /* ---------- Waagemodell (ab M5, nur Waagen, kein Streifenmodell) ----------
     Balkenwaage im Gleichgewicht. Eine Seite ist eine Liste: { x: 3 } (Kästchen x, Farbe 1), { kugel: 5 } (Kugeln, Farbe 1),
     { g: '17' } (Gewicht, Farbe 2). Gewichte liegen unten auf der Schale, darüber die Kästchen bzw. Kugeln. */
  var WAAGE_B = 310;
  function waageLast(seite, hx, py) {
    var teile = [];
    seite.forEach(function (s) { if (s.g != null) teile.push({ art: 'g', text: String(s.g), w: 16 + 8.5 * String(s.g).length, h: 28 }); });
    seite.forEach(function (s) {
      var k;
      for (k = 0; k < (s.x || 0); k++) teile.push({ art: 'x', w: 24, h: 24 });
      for (k = 0; k < (s.kugel || 0); k++) teile.push({ art: 'kugel', w: 22, h: 22 });
    });
    var reihen = [[]], breite = 0, maxB = 134;
    teile.forEach(function (t) {
      var r = reihen[reihen.length - 1];
      var neu = breite + (r.length ? 3 : 0) + t.w;
      if (r.length && neu > maxB) { reihen.push([t]); breite = t.w; } else { r.push(t); breite = neu; }
    });
    var svg = '', y = py - 2;
    reihen.forEach(function (r) {
      var b = r.reduce(function (s, t) { return s + t.w; }, 0) + 3 * (r.length - 1);
      var h = Math.max.apply(null, r.map(function (t) { return t.h; }));
      var x = hx - b / 2;
      r.forEach(function (t) {
        var oben = y - t.h;
        if (t.art === 'g') {
          svg += '<rect x="' + x.toFixed(1) + '" y="' + oben + '" width="' + t.w.toFixed(1) + '" height="' + t.h + '" rx="4" class="fl-2"/>' +
            '<text x="' + (x + t.w / 2).toFixed(1) + '" y="' + (oben + 19) + '" text-anchor="middle" class="waage-text">' + T().esc(t.text) + '</text>';
        } else if (t.art === 'x') {
          svg += '<rect x="' + x.toFixed(1) + '" y="' + oben + '" width="24" height="24" rx="2" class="fl-1"/>' +
            '<text x="' + (x + 12).toFixed(1) + '" y="' + (oben + 17) + '" text-anchor="middle" class="waage-text">' + termSVG('x') + '</text>';
        } else {
          svg += '<circle cx="' + (x + 11).toFixed(1) + '" cy="' + (oben + 11) + '" r="11" class="fl-1"/>';
        }
        x += t.w + 3;
      });
      y -= h + 3;
    });
    return svg;
  }
  // Eine Waage mit linker Kante ox, Balken auf Höhe y0. w = { links, rechts, unter (Gleichung, fett), labels: [links, rechts] }
  function waageEinzeln(ox, y0, w) {
    var cx = ox + WAAGE_B / 2, by = y0, py = y0 + 112, fy = y0 + 140;
    var hl = cx - 80, hr = cx + 80;
    var svg = '<rect x="' + (cx - 4) + '" y="' + by + '" width="8" height="' + (fy - by) + '" class="waage-saeule"/>' +
      '<rect x="' + (cx - 44) + '" y="' + fy + '" width="88" height="8" rx="3" class="waage-saeule"/>' +
      '<rect x="' + (cx - 140) + '" y="' + (by - 3) + '" width="280" height="6" rx="3" class="waage-saeule"/>' +
      '<path d="M' + (cx - 9) + ' ' + (by - 3) + ' L' + cx + ' ' + (by - 14) + ' L' + (cx + 9) + ' ' + (by - 3) + ' z" class="waage-saeule"/>';
    [[hl, w.links], [hr, w.rechts]].forEach(function (s) {
      var hx = s[0];
      svg += '<path d="M' + (hx - 66) + ' ' + py + ' L' + hx + ' ' + by + ' L' + (hx + 66) + ' ' + py + '" class="waage-linie"/>' +
        waageLast(s[1], hx, py) +
        '<line x1="' + (hx - 72) + '" y1="' + py + '" x2="' + (hx + 72) + '" y2="' + py + '" class="waage-schale"/>';
    });
    if (w.labels) {
      svg += '<text x="' + hl + '" y="' + (by - 12) + '" text-anchor="middle" class="bild-text">' + T().esc(w.labels[0]) + '</text>' +
        '<text x="' + hr + '" y="' + (by - 12) + '" text-anchor="middle" class="bild-text">' + T().esc(w.labels[1]) + '</text>';
    }
    if (w.unter) svg += svgText(cx, fy + 38, w.unter, 'middle', 'fett');
    return { svg: svg, unten: fy + (w.unter ? 48 : 16) };
  }
  // { typ: 'waage', titel?, links, rechts, unter?, labels?, alt } – eine Waage
  function waageSVG(bild) {
    var y0 = (bild.titel ? 34 : 0) + (bild.labels ? 30 : 20);
    var w = waageEinzeln(0, y0, bild);
    var inhalt = (bild.titel ? '<text x="' + WAAGE_B / 2 + '" y="20" text-anchor="middle" class="bild-titel">' + T().esc(bild.titel) + '</text>' : '') + w.svg;
    return svgRahmen(WAAGE_B, w.unten, bild.alt || 'Waage im Gleichgewicht', inhalt);
  }
  // { typ: 'waage2', titel, schritt: '| − 5', vorher: { links, rechts, unter }, nachher: {…}, alt } – zwei Waagen mit Pfeil
  function waage2SVG(bild) {
    var y0 = (bild.titel ? 34 : 0) + 20, abstand = 70, W = 2 * WAAGE_B + abstand;
    var a = waageEinzeln(0, y0, bild.vorher), b = waageEinzeln(WAAGE_B + abstand, y0, bild.nachher);
    var ym = y0 + 70;
    var inhalt = (bild.titel ? '<text x="' + W / 2 + '" y="20" text-anchor="middle" class="bild-titel">' + T().esc(bild.titel) + '</text>' : '') +
      a.svg + b.svg + pfeilSVG(WAAGE_B + 6, WAAGE_B + abstand - 6, ym) +
      '<text x="' + (WAAGE_B + abstand / 2) + '" y="' + (ym - 12) + '" text-anchor="middle" class="bild-term fett">' + T().esc(bild.schritt) + '</text>';
    return svgRahmen(W, Math.max(a.unten, b.unten), bild.alt || 'Zwei Waagen im Gleichgewicht', inhalt);
  }

  /* Koordinatensystem mit Geraden und Schnittpunkt (ab M6).
     { typ: 'koordinaten', titel, x: [−1, 6], y: [−1, 6], geraden: [{ m, b, label, farbe: 1|2, labelX }],
       punkt: { x, y, label }, alt } */
  function koordinatenSVG(bild) {
    var E = 48, R = 56, oben = bild.titel ? 48 : 20;
    var x0 = bild.x[0], x1 = bild.x[1], y0 = bild.y[0], y1 = bild.y[1];
    var W = R * 2 + (x1 - x0) * E, H = oben + 20 + (y1 - y0) * E;
    function px(x) { return R + (x - x0) * E; }
    function py(y) { return oben + (y1 - y) * E; }
    var s = '';
    for (var gx = x0; gx <= x1; gx++) s += '<line x1="' + px(gx) + '" y1="' + py(y0) + '" x2="' + px(gx) + '" y2="' + py(y1) + '" class="ks-gitter"/>';
    for (var gy = y0; gy <= y1; gy++) s += '<line x1="' + px(x0) + '" y1="' + py(gy) + '" x2="' + px(x1) + '" y2="' + py(gy) + '" class="ks-gitter"/>';
    // Achsen mit Pfeilspitzen
    s += '<line x1="' + px(x0) + '" y1="' + py(0) + '" x2="' + (px(x1) + 12) + '" y2="' + py(0) + '" class="ks-achse"/>' +
      '<polygon points="' + (px(x1) + 14) + ',' + py(0) + ' ' + (px(x1) + 6) + ',' + (py(0) - 4) + ' ' + (px(x1) + 6) + ',' + (py(0) + 4) + '" class="ks-pfeil"/>' +
      '<line x1="' + px(0) + '" y1="' + py(y0) + '" x2="' + px(0) + '" y2="' + (py(y1) - 12) + '" class="ks-achse"/>' +
      '<polygon points="' + px(0) + ',' + (py(y1) - 14) + ' ' + (px(0) - 4) + ',' + (py(y1) - 6) + ' ' + (px(0) + 4) + ',' + (py(y1) - 6) + '" class="ks-pfeil"/>' +
      '<text x="' + (px(x1) + 12) + '" y="' + (py(0) + 18) + '" text-anchor="middle" class="bild-term ks-beschr"><tspan font-style="italic">x</tspan></text>' +
      '<text x="' + (px(0) - 10) + '" y="' + (py(y1) - 6) + '" text-anchor="end" class="bild-term ks-beschr"><tspan font-style="italic">y</tspan></text>';
    for (var i = 1; i < x1; i++) s += '<text x="' + px(i) + '" y="' + (py(0) + 17) + '" text-anchor="middle" class="ks-zahl">' + i + '</text>';
    for (var j = 1; j < y1; j++) s += '<text x="' + (px(0) - 7) + '" y="' + (py(j) + 5) + '" text-anchor="end" class="ks-zahl">' + j + '</text>';
    // Geraden, auf das Gitter zugeschnitten
    (bild.geraden || []).forEach(function (g) {
      var xa = Math.max(x0, g.m > 0 ? (y0 - g.b) / g.m : (y1 - g.b) / g.m), xe = Math.min(x1, g.m > 0 ? (y1 - g.b) / g.m : (y0 - g.b) / g.m);
      if (!g.m) { xa = x0; xe = x1; }
      s += '<line x1="' + px(xa) + '" y1="' + py(g.m * xa + g.b) + '" x2="' + px(xe) + '" y2="' + py(g.m * xe + g.b) + '" class="ks-gerade ks-farbe' + (g.farbe || 1) + '"/>';
      // Beschriftung rechts neben der Geraden an der Stelle labelX
      var lx = g.labelX != null ? g.labelX : (xa + xe) / 2;
      s += '<text x="' + (px(lx) + 12) + '" y="' + (py(g.m * lx + g.b) + 6) + '" text-anchor="start" class="bild-term ks-label ks-farbe' + (g.farbe || 1) + '">' +
        termSVG(g.label) + '</text>';
    });
    if (bild.punkt) {
      var p = bild.punkt;
      s += '<line x1="' + px(p.x) + '" y1="' + py(p.y) + '" x2="' + px(p.x) + '" y2="' + py(0) + '" class="ks-hilfe"/>' +
        '<line x1="' + px(p.x) + '" y1="' + py(p.y) + '" x2="' + px(0) + '" y2="' + py(p.y) + '" class="ks-hilfe"/>' +
        '<circle cx="' + px(p.x) + '" cy="' + py(p.y) + '" r="5" class="ks-punkt"/>' +
        '<text x="' + (px(p.x) + 12) + '" y="' + (py(p.y) + 6) + '" text-anchor="start" class="bild-term fett">' + T().esc(p.label) + '</text>';
    }
    var titel = bild.titel ? '<text x="' + W / 2 + '" y="20" text-anchor="middle" class="bild-titel">' + T().esc(bild.titel) + '</text>' : '';
    return svgRahmen(W, H, bild.alt || 'Koordinatensystem', titel + s);
  }

  /* Zahlengerade mit Lösungsmenge (ab M7). Die Lösungsmenge liegt farbig AUF der Geraden; runde Klammer = Zahl gehört nicht
     dazu, eckige Klammer = Zahl gehört dazu; ein Strahl endet in einer Pfeilspitze, eine Strecke liegt zwischen zwei Klammern.
     { typ: 'zahlengerade', von: −1, bis: 7, menge: '{x | x < 4}' | '{x | −2 < x ≤ 3}', fett: [4], titel, notiz, alt } */
  /* Ab M9: Abstand an der Zahlengeraden. { typ: 'zahlengerade', von: −4, bis: 4, start: 0, abstand: 3, titel, notiz, alt }
     Startzahl als schwarzer Punkt, zwei farbige Bögen mit Pfeilspitze (je „Abstand 3“) zu start − abstand und
     start + abstand, dort farbige Lösungspunkte; Start und Lösungen fett. */
  function zahlengeradeSVG(bild) {
    var boegen = bild.start != null && bild.abstand != null;
    var E = 40, R = 34, oben = (bild.titel ? 42 : 16) + (boegen ? 56 : 0);
    var von = bild.von, bis = bild.bis, y = oben + 18;
    if (boegen) bild = Object.assign({ fett: [bild.start, bild.start - bild.abstand, bild.start + bild.abstand] }, bild);
    // Platz für Titel und Notiz: die Gerade wird dann mittig gesetzt
    var breit = Math.max(bild.titel ? bild.titel.length * 8.4 + 24 : 0, bild.notiz ? bild.notiz.length * 7 + 24 : 0);
    var W0 = 2 * R + (bis - von) * E, W = Math.max(W0, Math.round(breit));
    R += (W - W0) / 2;
    function px(x) { return R + (x - von) * E; }
    var links = px(von) - 22, rechts = px(bis) + 22;
    var m = alsMenge(bild.menge), fett = bild.fett || [];
    var s = '<line x1="' + links + '" y1="' + y + '" x2="' + rechts + '" y2="' + y + '" class="zg-achse"/>';
    for (var x = von; x <= bis; x++) {
      var istFett = fett.indexOf(x) >= 0;
      s += '<line x1="' + px(x) + '" y1="' + (y - 6) + '" x2="' + px(x) + '" y2="' + (y + 6) + '" class="zg-strich"/>' +
        '<text x="' + px(x) + '" y="' + (y + 28) + '" text-anchor="middle" class="zg-zahl' + (istFett ? ' fett' : '') + '">' + zahlHTML(x) + '</text>';
    }
    var P = 14, H2 = 9;   // Pfeilspitze: Länge, halbe Breite
    function strahl(x0, nachLinks) {
      var ende = nachLinks ? links : rechts, basis = nachLinks ? ende + P : ende - P;
      return '<line x1="' + px(x0) + '" y1="' + y + '" x2="' + basis + '" y2="' + y + '" class="zg-menge"/>' +
        '<polygon points="' + ende + ',' + y + ' ' + basis + ',' + (y - H2) + ' ' + basis + ',' + (y + H2) + '" class="zg-pfeil"/>';
    }
    // Klammer an der Stelle x0; mengeRechts: Die Lösungsmenge liegt rechts davon („(“ bzw. „[“)
    function klammer(x0, dazu, mengeRechts) {
      var X = px(x0), o = y - 14, u = y + 14, d = mengeRechts ? 1 : -1;
      var pfad = dazu ? 'M' + (X + 7 * d) + ' ' + o + ' L' + X + ' ' + o + ' L' + X + ' ' + u + ' L' + (X + 7 * d) + ' ' + u
        : 'M' + (X + 6 * d) + ' ' + o + ' Q' + (X - 6 * d) + ' ' + y + ' ' + (X + 6 * d) + ' ' + u;
      return '<path d="' + pfad + '" class="zg-klammer"/>';
    }
    if (m.art === 'halb') {
      var nachLinks = m.rel === '<' || m.rel === '≤', dazu = m.rel === '≤' || m.rel === '≥';
      s += strahl(m.g, nachLinks) + klammer(m.g, dazu, !nachLinks);
    } else if (m.art === 'intervall') {
      s += '<line x1="' + px(m.a) + '" y1="' + y + '" x2="' + px(m.b) + '" y2="' + y + '" class="zg-menge"/>' +
        klammer(m.a, m.ra === '≤', true) + klammer(m.b, m.rb === '≤', false);
    }
    if (boegen) {
      var hoehe = Math.min(44, 14 + bild.abstand * 9);
      [-1, 1].forEach(function (r) {
        var x1 = px(bild.start), x2 = px(bild.start + r * bild.abstand), y1 = y - 5;
        var cx = (x1 + x2) / 2, cy = y1 - 2 * hoehe;
        s += '<path d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y1 + '" class="zg-bogen"/>';
        // Pfeilspitze in Richtung der Tangente am Ende des Bogens
        var dx = x2 - cx, dy = y1 - cy, l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
        var bx = x2 - ux * 12, by = y1 - uy * 12;
        s += '<polygon points="' + x2 + ',' + y1 + ' ' + (bx - uy * 6) + ',' + (by + ux * 6) + ' ' + (bx + uy * 6) + ',' + (by - ux * 6) + '" class="zg-pfeil"/>';
        s += '<text x="' + cx + '" y="' + (y1 - hoehe - 8) + '" text-anchor="middle" class="zg-abstand">Abstand ' + zahlHTML(bild.abstand) + '</text>';
        s += '<circle cx="' + x2 + '" cy="' + y + '" r="6.5" class="zg-loesung"/>';
      });
      s += '<circle cx="' + px(bild.start) + '" cy="' + y + '" r="5.5" class="zg-start"/>';
    }
    var H = y + 38;
    if (bild.notiz) { s += '<text x="' + W / 2 + '" y="' + (y + 54) + '" text-anchor="middle" class="zg-notiz">' + T().esc(bild.notiz) + '</text>'; H = y + 64; }
    var titel = bild.titel ? '<text x="' + W / 2 + '" y="22" text-anchor="middle" class="bild-titel">' + T().esc(bild.titel) + '</text>' : '';
    return svgRahmen(W, H, bild.alt || 'Zahlengerade', titel + s);
  }

  function bildSVG(bild) {
    var svg = { streichhoelzer: streichholzSVG, rechteck: rechteckSVG, dreieck: dreieckSVG, zahlenmauer: zahlenmauerSVG,
      flaeche: flaecheSVG, boegen: boegenSVG, flaeche4: flaeche4SVG, boegen4: boegen4SVG,
      beet: beetSVG, pascal: pascalSVG, ecke: eckeSVG, waage: waageSVG, waage2: waage2SVG, koordinaten: koordinatenSVG,
      zahlengerade: zahlengeradeSVG }[bild && bild.typ];
    return svg ? svg(bild) : '';
  }
  function bildHTML(bild) {
    if (!bild) return '';
    var svg = bildSVG(bild);
    return svg ? '<div class="bild">' + svg + '</div>' : '';
  }

  TW.aufgaben = {
    vorbereiten: vorbereiten,
    modul: modul,
    aufgabe: aufgabe,
    renderTeil: renderTeil,
    loesungTeil: loesungTeil,
    bildHTML: bildHTML,
    pruefeTerm: pruefeTerm,
    rechnungHTML: rechnungHTML,
    wegHTML: wegHTML,
    wegFallHTML: wegFallHTML,
    fallPfeileZeichnen: fallPfeileZeichnen,
    // Gleichungen (ab M5), auch für die Tests
    loesungsmengeText: loesungsmengeText,
    mengeGleich: mengeGleich,
    alsMenge: alsMenge,
    leseMenge: leseMenge,
    leseUmformung: leseUmformung,
    pruefeZeile: pruefeZeile,
    teileGleichung: teileGleichung,
    wegZeile: wegZeile,
    // Ungleichungen (ab M7), auch für die Tests
    umkehren: umkehren,
    erfuellt: erfuellt,
    mengeText: mengeText,
    leseUngleichMenge: leseUngleichMenge,
    glieder: glieder,
    zahlHTML: zahlHTML,
    leseZahl: leseZahl,
    // Bruchgleichungen (ab M8), auch für die Tests
    dAus: dAus,
    leseDMenge: leseDMenge,
    // Betragsgleichungen (ab M9), auch für die Tests
    betragAllein: betragAllein,
    loesungsmenge: loesungsmenge,
    BUCHSTABEN: BUCHSTABEN
  };
})(window.TW);
