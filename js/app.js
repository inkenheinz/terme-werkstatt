/* Terme-Werkstatt – SuS-App: Ablauf, Regeln, Karte, Modulseite, Aufgaben, Code. */
(function (TW) {
  'use strict';

  var C = TW.config;
  var esc = TW.term.esc;
  var tx = TW.term.textHTML;
  var STUFEN_NAME = { 1: 'Stufe 1 (Grundlagen)', 2: 'Stufe 2 (Mindestniveau)', 3: 'Stufe 3 (Vertiefung)' };

  var z;           // Zustand
  var haupt;       // <main>

  function el(tag, klasse, html) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function knopf(text, klasse, aktion) {
    var b = el('button', 'knopf ' + (klasse || ''), text);
    b.type = 'button';
    b.addEventListener('click', aktion);
    return b;
  }

  function link(href, html, klasse) {
    var a = el('a', klasse || '', html);
    a.href = href;
    return a;
  }

  function speichern() {
    TW.speicher.speichern();
    zeigeSpeicherWarnung();
    zeigeXpKopf();
  }

  // XP oben rechts, getrennt nach Stufen; darunter je Stufe die Medaillen Bronze/Silber/Gold/Platin
  // (ab 25/50/75/100 % aller XP der Stufe über alle Module, MEDAILLEN in config.js)
  function zeigeXpKopf() {
    var k = document.getElementById('xp-kopf');
    if (!k) return;
    k.hidden = !z.name;
    if (!z.name) return;
    var g = TW.auswertung.gesamt(z);
    k.innerHTML = [1, 2, 3].map(function (s) {
      var md = TW.auswertung.medaillen(g.xpStufe[s], g.xpMaxStufe[s]);
      var erreicht = md.filter(function (m) { return m.erreicht; }).map(function (m) { return m.name; });
      return '<span class="xp-chip"><span class="xp-zeile"><span class="xp-stufe">Stufe ' + s + '</span> <strong>' + g.xpStufe[s] + '</strong> XP</span>' +
        '<span class="xp-medaillen" role="img" aria-label="Medaillen Stufe ' + s + ': ' + (erreicht.length ? erreicht.join(', ') : 'noch keine') + '">' +
        md.map(function (m) {
          return '<span class="medaille ' + m.id + (m.erreicht ? ' erreicht' : '') + '" title="' + m.name + '"></span>';
        }).join('') + '</span></span>';
    }).join('');
  }

  function zeigeSpeicherWarnung() {
    var w = document.getElementById('speicher-warnung');
    if (w) w.hidden = TW.speicher.istOk();
  }

  /* Zustand einer Aufgabe:
     geloest, xp (= max(0, xpT − tk)), xpT (XP der gelösten Teilaufgaben), tk (Tippkosten Stufe 3),
     tipps/fehl/lg (Summen für Baustellen und Code), tippsAktuell (Tipps der aktuellen Fassung),
     v (1 = Variante), t (Teilstand der aktuellen Fassung: 1 richtig, 2 Lösung angesehen), fa (Fehlversuche der aktuellen Teilaufgabe) */
  function st(id) {
    if (!z.aufgaben[id]) z.aufgaben[id] = { geloest: false, xp: 0, xpT: 0, tk: 0, tipps: 0, tippsAktuell: 0, fehl: 0, fa: 0, lg: 0, v: 0, t: [] };
    var s = z.aufgaben[id];
    if (!s.t) s.t = [];
    return s;
  }

  function stufe1Begonnen(m) {
    return (m.stufen[1] || []).some(function (a) {
      var s = z.aufgaben[a.id];
      return s && TW.auswertung.begonnen(s);
    });
  }

  // Bausteine (Sprache, Einsetzen, …) stehen nur in den Daten; den SuS werden sie nicht angezeigt (Wunsch Fr. Heinz).

  function hatFortschritt(m) {
    if (z.einstieg[m.id]) return true;
    return Object.keys(z.aufgaben).some(function (id) { return id.indexOf(m.id + '-') === 0; });
  }

  // Einführung ist beim ersten Öffnen Pflicht (nicht, wenn schon Fortschritt da ist, z. B. nach Code-Übernahme).
  function einfuehrungNoetig(m) {
    return !!m.einfuehrung && !z.einfuehrung[m.id] && !hatFortschritt(m);
  }

  function plainText(text) {
    return String(text).replace(/`/g, '');
  }

  function kurz(text, n) {
    var t = plainText(text);
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  function nachOben() { try { window.scrollTo(0, 0); } catch (e) { /* egal */ } }

  /* ================= Routing ================= */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    zeigeXpKopf();
    if (!z.name) return zeigeStart();
    if (!h || h === 'karte') return zeigeKarte();
    if (h === 'code') return zeigeCode();
    var teile = h.split('-');
    var m = TW.aufgaben.modul(teile[0]);
    if (!m || !TW.auswertung.modulOffen(z, m.id)) return gehe('karte');
    if (teile.length === 1) return einfuehrungNoetig(m) ? gehe(m.id + '-I') : zeigeModul(m);
    if (teile[1] === 'I') return zeigeEinfuehrung(m);
    if (einfuehrungNoetig(m)) return gehe(m.id + '-I');
    if (teile[1] === 'E') return zeigeEinstieg(m);
    var a = TW.aufgaben.aufgabe(h);
    // Aufgaben erst nach dem Einstiegs-Check
    if (a) return TW.auswertung.einstiegFertig(z, m) ? zeigeAufgabe(a) : gehe(m.id);
    zeigeKarte();
  }

  function gehe(hash) {
    if (location.hash === '#' + hash) route();
    else location.hash = hash;
  }

  /* ================= Start ================= */
  function zeigeStart() {
    haupt.innerHTML = '';
    var karte = el('section', 'karte start');
    karte.appendChild(el('h2', '', 'Willkommen'));
    karte.appendChild(el('p', '', 'Hier erarbeitest du dir das Thema „Terme und Gleichungen“ selbstständig. Trage den Namen ein, den dir deine Lehrkraft zugeteilt hat.'));
    var label = el('label', 'feld-label', 'Name (von deiner Lehrkraft zugeteilt)');
    var input = el('input', 'text-eingabe');
    input.type = 'text';
    input.autocomplete = 'name';
    input.maxLength = 40;
    label.appendChild(input);
    karte.appendChild(label);
    var meldung = el('p', 'meldung');
    var los = knopf('Los geht’s', 'primaer', function () {
      var name = input.value.trim().replace(/\s+/g, ' ');
      if (name.length < 2) { meldung.textContent = 'Bitte gib deinen Namen ein.'; meldung.className = 'meldung falsch'; return; }
      z.name = name;
      speichern();
      gehe('karte');
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') los.click(); });
    karte.appendChild(los);
    karte.appendChild(meldung);
    var wieder = el('p', 'gedaempft klein', 'Du hast schon einen Code von einem anderen Gerät? ');
    wieder.appendChild(link('#code', 'Stand aus Code übernehmen'));
    karte.appendChild(wieder);
    haupt.appendChild(karte);
    // Ohne Namen führt #code trotzdem zur Code-Seite
    if (location.hash === '#code') zeigeCode();
  }

  /* ================= Karte ================= */
  function zeigeKarte() {
    nachOben();
    haupt.innerHTML = '';
    var g = TW.auswertung.gesamt(z);

    var kopf = el('section', 'kopfzeile');
    kopf.appendChild(el('div', '', '<div class="gedaempft klein">Angemeldet als</div><div class="name">' + esc(z.name) + '</div>'));
    // Checkpoints in der Kopfzeile, damit sie immer sichtbar sind
    var cpLeiste = el('div', 'cp-leiste');
    C.CHECKPOINTS.forEach(function (cp) {
      var frei = TW.auswertung.checkpointFrei(z, cp);
      var bereich = cp.module[0] + '–' + cp.module[cp.module.length - 1];
      cpLeiste.appendChild(el('div', 'cp-chip' + (frei ? ' frei' : ''),
        '<span class="cp-titel">Checkpoint ' + cp.id + '</span> <span class="gedaempft">' + bereich + '</span>' +
        '<div class="cp-status">' + (frei ? '✓ freigeschaltet – melde dich bei deiner Lehrkraft' : '🔒 noch gesperrt') + '</div>'));
    });
    kopf.appendChild(cpLeiste);
    kopf.appendChild(knopf('Sprachspeicher', 'primaer klein-knopf', oeffneSprachspeicher));
    haupt.appendChild(kopf);

    if (!z.hinweisGesehen) {
      var h = el('section', 'karte hinweis');
      h.appendChild(el('p', '', '<strong>Tipp:</strong> Tippe in Safari auf <strong>Teilen</strong> (Quadrat mit Pfeil) und dann auf <strong>„Zum Home-Bildschirm“</strong>. Dann findest du die Werkstatt immer wieder.'));
      h.appendChild(knopf('Verstanden', 'sekundaer', function () { z.hinweisGesehen = true; speichern(); h.remove(); }));
      haupt.appendChild(h);
    }

    [['terme', 'Terme'], ['gleichungen', 'Gleichungen']].forEach(function (strang) {
      var sek = el('section', 'strang');
      sek.appendChild(el('h2', '', strang[1]));
      var raster = el('div', 'modul-raster');
      C.MODULE.filter(function (m) { return m.strang === strang[0]; }).forEach(function (mDef) {
        raster.appendChild(modulKachel(mDef, g));
      });
      sek.appendChild(raster);
      haupt.appendChild(sek);
    });

    var alleBaustellen = [];
    Object.keys(g.module).forEach(function (id) { alleBaustellen = alleBaustellen.concat(g.module[id].baustellen); });
    haupt.appendChild(baustellenListe(alleBaustellen, true));

    var codeSek = el('section', 'karte');
    codeSek.appendChild(el('h2', '', 'Mein Code'));
    codeSek.appendChild(el('p', '', 'Mit dem Code gibst du deinen Stand ab und kannst ihn wiederherstellen.'));
    codeSek.appendChild(link('#code', 'Zum Code', 'knopf primaer'));
    haupt.appendChild(codeSek);
  }

  function modulKachel(mDef, g) {
    var freigegeben = C.FREIGEGEBEN.indexOf(mDef.id) >= 0 && TW.aufgaben.modul(mDef.id);
    var inhalt = '<div class="modul-id">' + mDef.id + '</div><div class="modul-titel">' + esc(mDef.titel) + '</div>';
    if (!freigegeben) {
      return el('div', 'modul-kachel gesperrt', inhalt + '<div class="modul-status gedaempft">in Vorbereitung</div>');
    }
    var fehlt = TW.auswertung.fehlendeVoraussetzungen(z, mDef.id);
    if (fehlt.length) {
      return el('div', 'modul-kachel gesperrt', inhalt +
        '<div class="modul-status gedaempft">🔒 Wird freigeschaltet, wenn ' + fehlt.join(', ') + ' auf Stufe 2 abgeschlossen ' + (fehlt.length > 1 ? 'sind' : 'ist') + '.</div>');
    }
    var info = g.module[mDef.id];
    var a = link('#' + mDef.id, inhalt + '<div class="modul-status">' + info.xp + ' von ' + info.xpMax + ' XP</div>',
      'modul-kachel' + (info.s2fertig ? ' fertig' : ''));
    return a;
  }

  function baustellenListe(liste, mitModul) {
    var sek = el('section', 'karte');
    sek.appendChild(el('h2', '', 'Offene Baustellen'));
    if (liste.length === 0) {
      sek.appendChild(el('p', 'gedaempft', 'Keine – hier erscheinen Aufgaben, bei denen du mehrere Fehlversuche hattest.'));
      return sek;
    }
    sek.appendChild(el('p', 'gedaempft klein', 'Diese Aufgaben solltest du dir noch einmal ansehen.'));
    var ul = el('ul', 'baustellen');
    liste.forEach(function (a) {
      var s = z.aufgaben[a.id] || {};
      var merkmale = [];
      if ((s.fehl || 0) >= C.FEHL_BAUSTELLE) merkmale.push(s.fehl + ' Fehlversuche');
      if (s.lg) merkmale.push('Lösung angesehen');
      var li = el('li');
      li.appendChild(link('#' + a.id,
        (mitModul ? a.modul + ' · ' : '') + 'Stufe ' + a.stufe + ', Aufgabe ' + a.nr + (a.titel ? ' „' + esc(a.titel) + '“' : '') +
        ' <span class="gedaempft">(' + merkmale.join(', ') + ')</span>' +
        (s.geloest ? ' <span class="ok">✓</span>' : '')));
      ul.appendChild(li);
    });
    sek.appendChild(ul);
    return sek;
  }

  /* ================= Wissensspeicher (Overlay) ================= */
  function blockHTML(b) {
    var html = b.titel ? '<h3>' + esc(b.titel) + '</h3>' : '';
    if (b.typ === 'tabelle') {
      html += '<div class="tabelle-rahmen"><table class="wissen-tabelle"><thead><tr>' +
        b.spalten.map(function (s) { return '<th>' + esc(s) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.zeilen.map(function (z) {
          return '<tr>' + z.map(function (zelle, i) { return i === 0 ? '<th>' + tx(zelle) + '</th>' : '<td>' + tx(zelle) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    } else if (b.typ === 'liste') {
      var tag = b.nummeriert ? 'ol' : 'ul';
      html += '<' + tag + ' class="wissen-liste">' + b.punkte.map(function (p) { return '<li>' + tx(p) + '</li>'; }).join('') + '</' + tag + '>';
    } else if (b.typ === 'fehler') {
      html += b.eintraege.map(function (e) {
        return '<div class="fehler-karte">' +
          (e.situation ? '<div class="fehler-situation">' + tx(e.situation) + '</div>' : '') +
          (e.falsch ? '<div class="fehler-falsch"><span aria-label="falsch">✗</span> ' + tx(e.falsch) + '</div>' : '') +
          (e.richtig ? '<div class="fehler-richtig"><span aria-label="richtig">✓</span> ' + tx(e.richtig) + '</div>' : '') +
          (e.text ? '<div>' + tx(e.text) + '</div>' : '') + '</div>';
      }).join('');
    } else if (b.typ === 'text') {
      html += '<p>' + tx(b.text) + '</p>';
    } else if (b.typ === 'rechnung') {
      // Beispielrechnung: jede Umformung in einer neuen Zeile, „=“ untereinander
      html += TW.aufgaben.rechnungHTML(b.zeilen);
    } else if (b.typ === 'weg') {
      // Lösungsweg einer Gleichung (ab M5): „=“ und „|“ untereinander, Probe getrennt darunter
      html += b.faelle   // Fallunterscheidung (ab M9)
        ? TW.aufgaben.wegFallHTML({ weg: b.zeilen, faelle: b.faelle, loesung: b.loesung }) + (b.probe ? '<p class="probe">' + TW.term.textHTML(b.probe) + '</p>' : '')
        : TW.aufgaben.wegHTML(b.zeilen, { probe: b.probe });
    }
    return html;
  }

  // Videos erscheinen nur, wenn in den Daten Links stehen (einfuehrung.videos / videos). Ohne Links: kein Reiter, kein Hinweis.
  function alleVideos(m) {
    return (m.einfuehrung && m.einfuehrung.videos || []).concat(m.videos || []);
  }

  function videoHTML(m) {
    var videos = alleVideos(m);
    return '<div class="knopf-leiste">' + videos.map(function (v) {
      return '<a class="knopf sekundaer" href="' + esc(v.url) + '" target="_blank" rel="noopener">▶ ' + esc(v.titel) + '</a>';
    }).join('') + '</div>';
  }

  var letzterReiter = {};

  function oeffneWissen(m) {
    var reiter = m.wissen.map(function (r) { return { titel: r.titel, html: r.bloecke.map(blockHTML).join('') }; });
    if (alleVideos(m).length > 0) reiter.push({ titel: 'Video', html: videoHTML(m) });
    oeffneOverlay('Wissensspeicher ' + m.id, reiter, m.id);
  }

  /* ---------- Gesamt-Sprachspeicher: Fachbegriffe und Satzbausteine aller geöffneten Module ---------- */
  // Fachbegriffe: Tabellen, deren erste Spalte „Begriff“ heißt. Satzbausteine: Listen im Reiter „Satzbausteine“.
  function sprachDaten() {
    var begriffe = [], saetze = [];
    C.FREIGEGEBEN.forEach(function (id) {
      var m = TW.aufgaben.modul(id);
      if (!m || !(z.einfuehrung[id] || hatFortschritt(m))) return;
      (m.wissen || []).forEach(function (r) {
        r.bloecke.forEach(function (b) {
          if (b.typ === 'tabelle' && b.spalten[0] === 'Begriff') {
            b.zeilen.forEach(function (zeile) { begriffe.push({ modul: id, zeile: zeile }); });
          }
          if (b.typ === 'liste' && r.titel === 'Satzbausteine') {
            b.punkte.forEach(function (p) { saetze.push({ modul: id, text: p }); });
          }
        });
      });
    });
    function sortText(s) { return plainText(s).replace(/^[„"]/, '').toLowerCase(); }
    begriffe.sort(function (a, b) { return sortText(a.zeile[0]).localeCompare(sortText(b.zeile[0]), 'de'); });
    saetze.sort(function (a, b) { return sortText(a.text).localeCompare(sortText(b.text), 'de'); });
    return { begriffe: begriffe, saetze: saetze };
  }

  function oeffneSprachspeicher() {
    var d = sprachDaten();
    var leer = '<p class="gedaempft">Hier sammeln sich automatisch die Fachbegriffe und Satzbausteine der Module, die du geöffnet hast.</p>';
    var tab = d.begriffe.length ? '<div class="tabelle-rahmen"><table class="wissen-tabelle"><thead><tr><th>Begriff</th><th>Bedeutung</th><th>Beispiel</th><th>Modul</th></tr></thead><tbody>' +
      d.begriffe.map(function (b) {
        return '<tr><th>' + tx(b.zeile[0]) + '</th><td>' + tx(b.zeile[1] || '') + '</td><td>' + tx(b.zeile[2] || '') + '</td><td class="gedaempft">' + b.modul + '</td></tr>';
      }).join('') + '</tbody></table></div>' : leer;
    var saetze = d.saetze.length ? '<ul class="wissen-liste">' + d.saetze.map(function (s) {
      return '<li>' + tx(s.text) + ' <span class="modul-marke">' + s.modul + '</span></li>';
    }).join('') + '</ul>' : leer;
    oeffneOverlay('Sprachspeicher', [{ titel: 'Fachbegriffe', html: tab }, { titel: 'Satzbausteine', html: saetze }], '_sprache');
  }

  function oeffneOverlay(titel, reiter, merkKey) {
    var dlg = document.getElementById('wissen');
    dlg.querySelector('.wissen-titel').textContent = titel;
    var inhalt = dlg.querySelector('.wissen-inhalt');
    inhalt.innerHTML = '';
    var leiste = el('div', 'reiter-leiste');
    leiste.setAttribute('role', 'tablist');
    var panel = el('div', 'reiter-panel');
    panel.setAttribute('role', 'tabpanel');
    var knoepfe = reiter.map(function (r, i) {
      var b = el('button', 'reiter', esc(r.titel));
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { waehle(i); });
      leiste.appendChild(b);
      return b;
    });
    function waehle(i) {
      letzterReiter[merkKey] = i;
      knoepfe.forEach(function (b, j) { b.setAttribute('aria-selected', i === j ? 'true' : 'false'); });
      panel.innerHTML = reiter[i].html;
    }
    inhalt.appendChild(leiste);
    inhalt.appendChild(panel);
    waehle(letzterReiter[merkKey] || 0);
    dlg.hidden = false;
    document.body.classList.add('overlay-offen');
    dlg.querySelector('.wissen-schliessen').focus();
  }

  function schliesseWissen() {
    document.getElementById('wissen').hidden = true;
    document.body.classList.remove('overlay-offen');
  }

  function wissenKnopf(m) {
    return knopf('Wissensspeicher', 'primaer klein-knopf', function () { oeffneWissen(m); });
  }

  /* ================= Modulseite ================= */
  function zeigeModul(m) {
    nachOben();
    haupt.innerHTML = '';
    var info = TW.auswertung.modulInfo(z, m);

    var nav = el('nav', 'brotkrumen');
    nav.appendChild(link('#karte', '← Übersicht'));
    nav.appendChild(wissenKnopf(m));
    haupt.appendChild(nav);

    var kopf = el('section', 'modul-kopf');
    kopf.appendChild(el('div', 'modul-id', m.id));
    kopf.appendChild(el('h1', '', esc(m.titel)));
    kopf.appendChild(el('div', 'gedaempft', info.xp + ' XP' + (info.s2fertig ? ' · <span class="ok">✓ Stufe 2 abgeschlossen</span>' : '')));
    haupt.appendChild(kopf);

    if (m.einfuehrung) {
      var ein = el('section', 'karte');
      ein.appendChild(el('h2', '', 'Einführung'));
      ein.appendChild(el('p', '', 'Worum geht es in diesem Modul? Hier kannst du die Einführung noch einmal lesen.'));
      ein.appendChild(link('#' + m.id + '-I', 'Einführung ansehen', 'knopf sekundaer'));
      haupt.appendChild(ein);
    }

    // Vor dem Einstiegs-Check nur die Check-Box; danach verschwindet sie und die Stufen erscheinen.
    if (!TW.auswertung.einstiegFertig(z, m)) {
      var e = el('section', 'karte');
      e.appendChild(el('h2', '', 'Einstiegs-Check'));
      e.appendChild(el('p', '', 'Zwei kurze Aufgaben. Löst du beide richtig, überspringst du Stufe 1. Danach siehst du die Aufgaben der Stufen.'));
      e.appendChild(link('#' + m.id + '-E', 'Check starten', 'knopf primaer'));
      haupt.appendChild(e);
      return;
    }
    var bestanden = TW.auswertung.einstiegBestanden(z, m.id);

    [1, 2, 3].forEach(function (stufe) {
      var sek = el('section', 'karte');
      sek.appendChild(el('h2', '', STUFEN_NAME[stufe]));
      var mitZeilen = (m.stufen[stufe] || []).some(function (a) { return a.teile.some(function (t) { return t.typ === 'weg'; }); });
      var hinweis = C.XP[stufe] + ' XP je Teilaufgabe' + (mitZeilen ? ' bzw. je richtige Zeile' : '') + (stufe === 3 ?' · jeder Tipp kostet ' + C.TIPP_KOSTEN_STUFE3 + ' XP' : '');
      if (stufe === 1 && bestanden) hinweis = '<span class="ok">✓ Übersprungen</span> – Einstiegs-Check bestanden. Du kannst Stufe 1 freiwillig bearbeiten und dabei trotzdem XP sammeln (' + C.XP[1] + ' XP je Teilaufgabe).';
      sek.appendChild(el('p', 'gedaempft klein', hinweis));
      var liste = el('div', 'aufgaben-liste');
      (m.stufen[stufe] || []).forEach(function (a) {
        liste.appendChild(aufgabenZeile(a));
      });
      sek.appendChild(liste);
      haupt.appendChild(sek);
      // Portfolio-Hinweis direkt nach Stufe 2, erst wenn Stufe 2 abgeschlossen ist
      if (stufe === 2 && info.s2fertig) haupt.appendChild(portfolioKarte(m));
    });

    haupt.appendChild(baustellenListe(info.baustellen, false));
  }

  function aufgabenZeile(a) {
    var status = TW.auswertung.aufgabenStatus(z, a);
    var s = z.aufgaben[a.id] || {};
    var max = TW.auswertung.xpMaxAufgabe(a);
    var rechts;
    if (status === 'geloest') rechts = '<span class="ok">✓ ' + (s.xp || 0) + ' von ' + max + ' XP</span>';
    else if (status === 'uebersprungen') rechts = '<span class="gedaempft">übersprungen · ' + max + ' XP</span>';
    else if (s.v === 1 && a.variante) rechts = '<span class="gedaempft">Variante</span>';
    else if (status === 'begonnen') rechts = '<span class="gedaempft">begonnen</span>';
    else rechts = '<span class="gedaempft">' + max + ' XP</span>';
    var titel = a.titel ? esc(a.titel) : esc(kurz(a.auftrag || '', 70));
    return link('#' + a.id,
      '<span class="nr">' + a.nr + '</span><span class="aufgabe-kurz">' + titel + '</span><span class="aufgabe-status">' + rechts + '</span>',
      'aufgaben-zeile ' + status);
  }

  // Der Portfolio-Auftrag steht im Portfolio selbst, hier nur der Verweis.
  function portfolioKarte() {
    var sek = el('section', 'karte portfolio');
    sek.appendChild(el('h2', '', 'Portfolio'));
    sek.appendChild(el('p', '', 'Bearbeite die Aufgaben im Portfolio.'));
    return sek;
  }

  /* ================= Einführung ================= */
  function zeigeEinfuehrung(m) {
    nachOben();
    haupt.innerHTML = '';
    var ef = m.einfuehrung;
    if (!ef) return gehe(m.id);
    var erstesMal = einfuehrungNoetig(m);

    var nav = el('nav', 'brotkrumen');
    nav.appendChild(link(erstesMal ? '#karte' : '#' + m.id, erstesMal ? '← Übersicht' : '← ' + m.id));
    haupt.appendChild(nav);

    var karte = el('section', 'karte einfuehrung');
    karte.appendChild(el('div', 'modul-id', m.id));
    karte.appendChild(el('h1', '', esc(m.titel)));
    if (ef.entwurf) karte.appendChild(el('p', 'entwurf-label', 'Entwurf – noch nicht freigegeben'));
    // Absatz = Text; { bild: {...} } = Bild (ab M2); { zeilen: [...] } = jede Zeile einzeln (ab M3);
    // { tabelle: { spalten, zeilen } } = Tabelle wie im Wissensspeicher (ab M4)
    ef.absaetze.forEach(function (a) {
      if (typeof a === 'string') karte.appendChild(el('p', '', tx(a)));
      else if (a.zeilen) karte.appendChild(el('div', 'formel-zeilen', a.zeilen.map(tx).join('<br>')));
      else if (a.bild) karte.insertAdjacentHTML('beforeend', TW.aufgaben.bildHTML(a.bild));
      else if (a.tabelle) karte.insertAdjacentHTML('beforeend', blockHTML({ typ: 'tabelle', spalten: a.tabelle.spalten, zeilen: a.tabelle.zeilen }));
      else if (a.weg) karte.insertAdjacentHTML('beforeend', TW.aufgaben.wegHTML(a.weg));        // Lösungsweg (ab M5)
      else if (a.fall) karte.insertAdjacentHTML('beforeend', TW.aufgaben.wegFallHTML(a.fall));  // Fallunterscheidung (ab M9)
      else if (a.probe) karte.appendChild(el('p', 'probe', tx(a.probe)));                        // Probe getrennt darunter (ab M5)
    });

    if (ef.videos && ef.videos.length > 0) {   // ohne Links kein Video-Abschnitt
      karte.appendChild(el('h3', '', 'Erklärvideo'));
      var vl = el('div', 'knopf-leiste');
      ef.videos.forEach(function (v) {
        var a = link(v.url, '▶ ' + esc(v.titel), 'knopf sekundaer');
        a.target = '_blank';
        a.rel = 'noopener';
        vl.appendChild(a);
      });
      karte.appendChild(vl);
    }

    var einstiegOffen = !(z.einstieg[m.id] && z.einstieg[m.id].bestanden) && !stufe1Begonnen(m);
    var leiste = el('div', 'knopf-leiste');
    leiste.appendChild(knopf(einstiegOffen ? 'Weiter zum Einstiegs-Check' : 'Weiter zum Modul', 'primaer', function () {
      z.einfuehrung[m.id] = true;
      speichern();
      gehe(einstiegOffen ? m.id + '-E' : m.id);
    }));
    karte.appendChild(leiste);
    haupt.appendChild(karte);
  }

  /* ================= Einstiegs-Check ================= */
  function zeigeEinstieg(m) {
    nachOben();
    var es = z.einstieg[m.id] || {};
    if (es.bestanden || stufe1Begonnen(m)) return gehe(m.id);
    haupt.innerHTML = '';
    var nav = el('nav', 'brotkrumen');
    nav.appendChild(link('#' + m.id, '← ' + m.id));
    nav.appendChild(wissenKnopf(m));
    haupt.appendChild(nav);

    var ergebnisse = [];
    var karte = el('section', 'karte aufgabe');
    haupt.appendChild(karte);

    function schritt(i) {
      karte.innerHTML = '';
      if (i >= m.einstieg.length) return abschluss();
      var a = m.einstieg[i];
      karte.appendChild(el('div', 'aufgabe-kopf', '<span>Einstiegs-Check ' + m.id + '</span><span class="gedaempft">Aufgabe ' + (i + 1) + ' von ' + m.einstieg.length + '</span>'));
      var bereich = el('div', 'aufgabe-inhalt');
      karte.appendChild(bereich);
      bereich.appendChild(el('p', 'auftrag', tx(a.auftrag)));
      var meldung = el('p', 'meldung');
      var r = TW.aufgaben.renderTeil(a.teile[0], { onEnter: function () { pruefen.click(); }, onAenderung: function () { meldung.textContent = ''; } });
      bereich.appendChild(r.el);
      var leiste = el('div', 'knopf-leiste');
      var pruefen = knopf('Prüfen', 'primaer', function () {
        var erg = r.pruefen();
        if (erg.status === 'unvollstaendig') { meldung.textContent = erg.meldung; meldung.className = 'meldung hinweis'; return; }
        ergebnisse[i] = erg.status === 'ok';
        r.sperren();
        meldung.textContent = ergebnisse[i] ? 'Richtig!' : 'Leider nicht richtig.';
        meldung.className = 'meldung ' + (ergebnisse[i] ? 'richtig' : 'falsch');
        leiste.innerHTML = '';
        leiste.appendChild(knopf('Weiter', 'primaer', function () { schritt(i + 1); }));
      });
      leiste.appendChild(pruefen);
      karte.appendChild(meldung);
      karte.appendChild(leiste);
    }

    function abschluss() {
      var bestanden = ergebnisse.every(Boolean);
      z.einstieg[m.id] = { versucht: true, bestanden: bestanden };
      speichern();
      karte.appendChild(el('h2', '', 'Ergebnis'));
      karte.appendChild(el('p', '', bestanden
        ? '<span class="ok">Beide Aufgaben richtig!</span> Stufe 1 ist übersprungen. Mach direkt mit Stufe 2 weiter.'
        : 'Nicht beide Aufgaben waren richtig. Starte mit Stufe 1 – dort übst du die Grundlagen.'));
      var leiste = el('div', 'knopf-leiste');
      var ziel = bestanden ? m.stufen[2][0] : m.stufen[1][0];
      leiste.appendChild(link('#' + ziel.id, bestanden ? 'Zu Stufe 2' : 'Zu Stufe 1', 'knopf primaer'));
      if (!bestanden) leiste.appendChild(knopf('Check wiederholen', 'sekundaer', function () { zeigeEinstieg(m); }));
      leiste.appendChild(link('#' + m.id, 'Zurück zu ' + m.id, 'knopf sekundaer'));
      karte.appendChild(leiste);
    }

    schritt(0);
  }

  /* ================= Aufgabe ================= */
  /* Teilaufgaben werden nacheinander bearbeitet; jede wird einzeln geprüft und gibt XP.
     s.v: 0 = Original (XP möglich), 1 = Variante, 2 = Original nach einer Variante (keine XP mehr).
     Wurde in Stufe 2/3 bei einer Teilaufgabe die Lösung angesehen, folgt nach der letzten Teilaufgabe die ganze Variante. */
  function teilXp(a, s, uebung) {
    if (uebung) return 0;
    if (s.v) return 0;
    return C.XP[a.stufe];
  }

  function xpBerechnen(s) { s.xp = Math.max(0, (s.xpT || 0) - (s.tk || 0)); }

  // Nächste offene Aufgabe nur innerhalb derselben Stufe; null = Stufe abgeschlossen (dann zurück zur Übersicht).
  function naechsteAufgabe(a) {
    var m = TW.aufgaben.modul(a.modul);
    var liste = m.stufen[a.stufe];
    var idx = liste.indexOf(a);
    for (var k = 1; k < liste.length; k++) {
      var x = liste[(idx + k) % liste.length];
      if (!(z.aufgaben[x.id] || {}).geloest) return x;
    }
    return null;
  }

  function zeigeAufgabe(a) {
    nachOben();
    haupt.innerHTML = '';
    var m = TW.aufgaben.modul(a.modul);
    var s = st(a.id);
    var uebung = s.geloest;   // schon gelöst: nur noch üben, nichts wird verändert
    var offenVorher = offeneModule();
    var imVariante = s.v === 1 && !!a.variante;
    var fassung = imVariante ? a.variante : a;
    var stand = uebung ? [] : s.t;     // Teilstand der aktuellen Fassung
    var fa = uebung ? 0 : (s.fa || 0); // Fehlversuche der aktuellen Teilaufgabe
    var max = TW.auswertung.xpMaxAufgabe(a);
    var B = TW.aufgaben.BUCHSTABEN;
    var uebersprungen = a.stufe === 1 && TW.auswertung.einstiegBestanden(z, a.modul);
    var tippKostet = a.stufe === 3 && !uebung && !s.v;

    var nav = el('nav', 'brotkrumen');
    nav.appendChild(link('#' + m.id, '← ' + m.id));
    nav.appendChild(wissenKnopf(m));
    haupt.appendChild(nav);

    var karte = el('section', 'karte aufgabe');
    var kopf = el('div', 'aufgabe-kopf',
      '<span>' + STUFEN_NAME[a.stufe] + ' · Aufgabe ' + a.nr + (imVariante ? ' (Variante)' : '') + '</span><span class="aufgabe-xp"></span>');
    karte.appendChild(kopf);
    function xpKopf() {
      kopf.querySelector('.aufgabe-xp').innerHTML = uebung
        ? '<span class="ok">✓ gelöst, ' + (s.xp || 0) + ' von ' + max + ' XP</span>'
        : (s.xp || 0) + ' von ' + max + ' XP';
    }
    xpKopf();
    karte.appendChild(el('div', 'aufgabe-titelzeile', '<h2>' + esc(a.titel || '') + '</h2>'));
    var istBaustelle = uebung && TW.auswertung.istBaustelle(z, a);
    var uebFehler = false;   // Fehlversuch oder Lösung beim erneuten Üben
    if (uebung) karte.appendChild(el('p', 'gedaempft klein', 'Diese Aufgabe hast du schon gelöst. Du kannst sie hier noch einmal üben – dabei ändert sich nichts an deinen XP.' +
      (istBaustelle ? ' Schaffst du sie ohne Fehlversuch, verschwindet sie aus deinen offenen Baustellen.' : '')));
    else if (uebersprungen) karte.appendChild(el('p', 'gedaempft klein', 'Stufe 1 ist übersprungen. Du kannst sie freiwillig bearbeiten und bekommst trotzdem XP.'));
    else if (s.v) karte.appendChild(el('p', 'gedaempft klein', 'Die Aufgabe zählt als gelöst, wenn du alle Teilaufgaben ohne Lösung schaffst. Weitere XP gibt es dafür nicht.'));

    // erklaerung (ab M5): kurze Erklärung über dem Auftrag
    var erkl = fassung.erklaerung || a.erklaerung;
    if (erkl) karte.appendChild(el('div', 'zusatz', tx(erkl)));
    // anzeigeFall (ab M9): Beispiel einer Fallunterscheidung zur Erklärung
    var anzF = fassung.anzeigeFall || a.anzeigeFall;
    if (anzF) (erkl ? karte.lastChild : karte).insertAdjacentHTML('beforeend', TW.aufgaben.wegFallHTML(anzF));
    if (fassung.auftrag) karte.appendChild(el('p', 'auftrag', tx(fassung.auftrag)));
    if (fassung.text || fassung.anzeigeWeg || fassung.anzeigeTexte) {
      // anzeigeWeg (ab M5): ein vorgegebener Lösungsweg zum Text, „=“ und „|“ untereinander
      // anzeigeTexte (ab M6): mehrere kurze Texte, jeder in einer eigenen Zeile (z. B. A, B, C)
      var zusatz = el('div', 'zusatz', fassung.text ? tx(fassung.text) : '');
      if (fassung.anzeigeTexte) zusatz.insertAdjacentHTML('beforeend', '<div class="anzeige-texte">' +
        fassung.anzeigeTexte.map(function (t) { return '<div>' + tx(t) + '</div>'; }).join('') + '</div>');
      // anzeigeNummern (ab M9): „Zeile 1“ … vor jeder Zeile, wenn sich die Aufgabe auf Zeilen bezieht
      if (fassung.anzeigeWeg) zusatz.insertAdjacentHTML('beforeend', TW.aufgaben.wegHTML(fassung.anzeigeWeg, { nummern: fassung.anzeigeNummern }));
      karte.appendChild(zusatz);
    }
    if (fassung.bild) karte.insertAdjacentHTML('beforeend', TW.aufgaben.bildHTML(fassung.bild));

    var teileBox = el('div', 'teile');
    var tippBox = el('div', 'tipp-box');
    var meldung = el('p', 'meldung');
    meldung.setAttribute('aria-live', 'polite');
    var leiste = el('div', 'knopf-leiste');
    karte.appendChild(teileBox);
    karte.appendChild(tippBox);
    karte.appendChild(meldung);
    karte.appendChild(leiste);
    haupt.appendChild(karte);

    /* ---------- Tipps (gelten für die ganze Aufgabe) ---------- */
    // Variante kann eigene Tipps haben; eine Teilaufgabe auch (teil.tipps, ab M3) – sie gelten nur, solange diese Teilaufgabe dran ist.
    function tippsFuerTeil(i) {
      var t = fassung.teile[i];
      return (t && t.tipps) || fassung.tipps || a.tipps || [];
    }
    function maxTippsVon(liste) { return a.stufe === 3 ? Math.min(C.MAX_TIPPS_STUFE3, liste.length) : liste.length; }
    var tipps = tippsFuerTeil(Math.min(stand.length, fassung.teile.length - 1));
    var maxTipps = maxTippsVon(tipps);
    var gezeigteTipps = uebung ? 0 : Math.min(s.tippsAktuell || 0, tipps.length);
    function tippsZeichnen() {
      tippBox.innerHTML = tipps.slice(0, gezeigteTipps).map(function (t, i) {
        return '<div class="tipp"><strong>Tipp' + (tipps.length > 1 ? ' ' + (i + 1) : '') + ':</strong> ' + tx(t) + '</div>';
      }).join('');
    }
    tippsZeichnen();

    var aktuell = null;   // { r, box, lbox }
    var pruefenKnopf = knopf('Prüfen', 'primaer', pruefen);
    var tippKnopf = knopf('', 'sekundaer', tipp);
    var loesungKnopf = knopf('Lösung ansehen', 'sekundaer', loesungAnsehen);

    function leisteAktualisieren() {
      leiste.innerHTML = '';
      leiste.appendChild(pruefenKnopf);
      if (gezeigteTipps < maxTipps) {
        tippKnopf.textContent = tippKostet ? 'Tipp (−' + C.TIPP_KOSTEN_STUFE3 + ' XP)' : 'Tipp';
        leiste.appendChild(tippKnopf);
      }
      if (fa >= C.FEHL_LOESUNG) leiste.appendChild(loesungKnopf);
    }

    /* ---------- Teilaufgaben ---------- */
    function teilKasten(i) {
      var teil = fassung.teile[i];
      var box = el('div', 'teilaufgabe');
      box.appendChild(el('div', 'teil-kopf',
        '<span class="teil-buchstabe">' + B[i] + ')</span><span class="teil-auftrag">' + (teil.auftrag ? tx(teil.auftrag) : '') + '</span><span class="teil-status"></span>'));
      if (teil.bild) box.insertAdjacentHTML('beforeend', TW.aufgaben.bildHTML(teil.bild));   // Bild nur zu dieser Teilaufgabe
      teileBox.appendChild(box);
      return box;
    }

    function statusSetzen(box, wert, xp) {
      box.classList.add('erledigt');
      box.querySelector('.teil-status').innerHTML = wert === 1
        ? '<span class="ok">✓' + (xp ? ' +' + xp + ' XP' : '') + '</span>'
        : '<span class="gedaempft">Lösung angesehen</span>';
    }

    function starteTeil(i) {
      var box = teilKasten(i);
      var r = TW.aufgaben.renderTeil(fassung.teile[i], {
        onEnter: function () { if (pruefenKnopf.isConnected) pruefenKnopf.click(); },
        onAenderung: function () { if (meldung.classList.contains('hinweis')) meldung.textContent = ''; },
        wegStand: uebung ? null : s.zw     // Lösungsweg-Eingabe: schon richtige Zeilen (ab M5)
      });
      box.appendChild(r.el);
      var lbox = el('div', 'loesung-box');
      box.appendChild(lbox);
      aktuell = { r: r, box: box, lbox: lbox, zeilenXp: 0 };
      meldung.textContent = '';
      meldung.className = 'meldung';
      var neueTipps = tippsFuerTeil(i);
      if (neueTipps !== tipps) {   // andere Tipps für diese Teilaufgabe: von vorn anzeigen
        tipps = neueTipps;
        maxTipps = maxTippsVon(tipps);
        gezeigteTipps = 0;
        if (!uebung) { s.tippsAktuell = 0; speichern(); }
        tippsZeichnen();
      }
      leisteAktualisieren();
      if (i > 0) { try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* egal */ } }
    }

    function weiter() {
      if (stand.length < fassung.teile.length) starteTeil(stand.length);
      else fassungFertig();
    }

    function tipp() {
      if (!uebung) {
        s.tipps = (s.tipps || 0) + 1;
        s.tippsAktuell = (s.tippsAktuell || 0) + 1;
        if (tippKostet) { s.tk = (s.tk || 0) + C.TIPP_KOSTEN_STUFE3; xpBerechnen(s); }
        speichern();
        xpKopf();
      }
      gezeigteTipps++;
      tippsZeichnen();
      leisteAktualisieren();
    }

    function pruefen() {
      if (!aktuell) return;
      var erg = aktuell.r.pruefen();
      if (erg.status === 'unvollstaendig') {
        meldung.textContent = erg.meldung;
        meldung.className = 'meldung hinweis';
        return;
      }
      var teilJetzt = fassung.teile[stand.length];
      // Lösungsweg-Eingabe (ab M5): jede richtige Zeile gibt XP, höchstens so viele wie die Musterlösung Zeilen hat.
      // s.zx = Zeilen, für die es in dieser Teilaufgabe schon XP gab; s.zw = richtige Zeilen (zum Wiederöffnen).
      if (erg.status === 'zeile') {
        var plus = 0;
        fa = 0;
        if (!uebung) {
          var vorher = s.zx || 0;
          // erg.anzahl (Fallunterscheidung, ab M9): richtige Zeilen beider Fälle; sonst Zeilen ohne die Ausgangsgleichung
          var jetzt = Math.max(vorher, Math.min(erg.anzahl != null ? erg.anzahl : erg.zeilen.length - 1, teilJetzt.zeilen));
          if (!s.v) plus = (jetzt - vorher) * C.XP[a.stufe];
          s.zx = jetzt;
          s.zw = erg.zeilen;
          s.xpT = (s.xpT || 0) + plus;
          s.fa = 0;
          xpBerechnen(s); speichern(); xpKopf();
        }
        aktuell.zeilenXp += plus;
        aktuell.box.querySelector('.teil-status').innerHTML = aktuell.zeilenXp ? '<span class="ok">+' + aktuell.zeilenXp + ' XP</span>' : '';
        meldung.textContent = 'Richtig!' + (plus ? ' +' + plus + ' XP.' : '') + ' Weiter mit der nächsten Zeile.';
        meldung.className = 'meldung richtig';
        leisteAktualisieren();
        return;
      }
      if (erg.status === 'ok') {
        var okText = teilJetzt.okMeldung || '';   // z. B. Probe bestanden (ab M3)
        aktuell.r.sperren();
        var xp = teilXp(a, s, uebung);
        if (teilJetzt.typ === 'weg') {
          // Lösungsmenge richtig: der Rest bis zum Höchstwert (auch wer Schritte zusammengefasst hat)
          xp = uebung || s.v ? 0 : Math.max(0, teilJetzt.zeilen - (s.zx || 0)) * C.XP[a.stufe];
          if (!uebung) { s.zx = 0; s.zw = null; }
        }
        stand.push(1);
        fa = 0;
        if (!uebung) { s.xpT = (s.xpT || 0) + xp; s.fa = 0; xpBerechnen(s); speichern(); xpKopf(); }
        xp += aktuell.zeilenXp;
        statusSetzen(aktuell.box, 1, xp);
        aktuell = null;
        weiter();
        if (okText) {
          meldung.textContent = okText + (meldung.textContent ? ' ' + meldung.textContent : '');
          if (meldung.className.indexOf('hinweis') < 0) meldung.className = 'meldung richtig';
        }
        return;
      }
      fa++;
      if (uebung) uebFehler = true;
      else { s.fehl = (s.fehl || 0) + 1; s.fa = fa; speichern(); }
      var t = (erg.meldung || 'Das stimmt noch nicht.') + ' Versuche es noch einmal.';
      if (fa >= C.FEHL_LOESUNG) t += ' Du kannst dir jetzt auch die Lösung ansehen (dann gibt es für diese Teilaufgabe 0 XP).';
      else if (fa >= C.FEHL_HINWEIS) t += ' Nutze den Tipp oder schau in den Wissensspeicher.';
      meldung.textContent = t;
      meldung.className = 'meldung falsch';
      leisteAktualisieren();
    }

    function loesungAnsehen() {
      if (!aktuell) return;
      aktuell.r.sperren();
      aktuell.lbox.innerHTML = '<h3>Lösung</h3>' + aktuell.r.loesungHTML();
      stand.push(2);
      fa = 0;
      if (!uebung) { s.lg = (s.lg || 0) + 1; s.fa = 0; s.zx = 0; s.zw = null; speichern(); }
      statusSetzen(aktuell.box, 2);
      aktuell = null;
      leiste.innerHTML = '';
      if (stand.length < fassung.teile.length) {
        meldung.textContent = 'Sieh dir die Lösung genau an.' + (uebung ? '' : ' Für diese Teilaufgabe gibt es 0 XP.');
        meldung.className = 'meldung hinweis';
        leiste.appendChild(knopf('Weiter mit ' + B[stand.length] + ')', 'primaer', function () { starteTeil(stand.length); }));
      } else fassungFertig();
    }

    // Alle Teilaufgaben der aktuellen Fassung sind erledigt.
    function fassungFertig() {
      leiste.innerHTML = '';
      var mitLoesung = stand.indexOf(2) >= 0;
      if (uebung) {
        if (istBaustelle && !uebFehler && !mitLoesung) {
          s.be = 1;
          speichern();
          meldung.textContent = 'Fertig geübt – ohne Fehlversuch! Die Aufgabe ist aus deinen offenen Baustellen verschwunden.';
          meldung.className = 'meldung richtig';
          abschlussLeiste();
          return;
        }
        meldung.textContent = 'Fertig geübt!';
        meldung.className = 'meldung richtig';
        abschlussLeiste();
        return;
      }
      if (mitLoesung && a.variante && a.stufe >= 2) {
        s.v = s.v === 1 ? 2 : 1;
        s.t = [];
        s.fa = 0;
        s.zx = 0;
        s.zw = null;
        s.tippsAktuell = 0;
        speichern();
        meldung.textContent = 'Sieh dir die Lösung genau an. Danach bekommst du eine ähnliche Aufgabe. Die Aufgabe zählt als gelöst, wenn du sie ohne Lösung schaffst.';
        meldung.className = 'meldung hinweis';
        leiste.appendChild(knopf('Weiter zur ähnlichen Aufgabe', 'primaer', function () { zeigeAufgabe(a); }));
        return;
      }
      s.geloest = true;
      xpBerechnen(s);
      speichern();
      xpKopf();
      if (mitLoesung) {
        meldung.textContent = 'Die Aufgabe gilt als erledigt. Für Teilaufgaben mit angesehener Lösung gibt es 0 XP; die Aufgabe steht in deinen offenen Baustellen.';
        meldung.className = 'meldung hinweis';
      } else {
        meldung.textContent = 'Aufgabe gelöst!' + (s.v ? '' : ' Du hast ' + s.xp + ' von ' + max + ' XP bekommen.');
        meldung.className = 'meldung richtig';
      }
      abschlussLeiste();
    }

    function abschlussLeiste() {
      leiste.innerHTML = '';
      var n = naechsteAufgabe(a);
      if (n) {
        leiste.appendChild(link('#' + n.id, 'Nächste Aufgabe', 'knopf primaer'));
        leiste.appendChild(link('#' + m.id, 'Zur Aufgabenübersicht', 'knopf sekundaer'));
      } else {
        // Stufe fertig: nicht direkt weiter, sondern zurück zur Aufgabenübersicht
        karte.insertBefore(el('div', 'stufe-fertig', '<strong>' + STUFEN_NAME[a.stufe] + ' abgeschlossen!</strong> ' +
          (a.stufe === 2 && !uebung ? 'Bearbeite jetzt die Aufgaben im Portfolio. Danach geht es mit Stufe 3 weiter.' : 'Geh zurück zur Aufgabenübersicht.')), leiste);
        leiste.appendChild(link('#' + m.id, 'Zur Aufgabenübersicht', 'knopf primaer'));
      }
      // Neu freigeschaltete Module melden
      var neu = offeneModule().filter(function (id) { return offenVorher.indexOf(id) < 0; });
      if (neu.length) {
        var box = el('div', 'freigeschaltet');
        box.innerHTML = '<strong>Stufe 2 in ' + m.id + ' geschafft!</strong> Neu freigeschaltet: ' +
          neu.map(function (id) { return '<a href="#' + id + '">' + id + ' – ' + esc(C.MODULE.filter(function (d) { return d.id === id; })[0].titel) + '</a>'; }).join(', ');
        karte.appendChild(box);
      }
    }

    // Bereits erledigte Teilaufgaben (beim Wiederöffnen) kompakt mit dem Ergebnis zeigen (ohne Lösungsweg), dann weitermachen.
    stand.forEach(function (wert, i) {
      var box = teilKasten(i);
      box.appendChild(el('div', 'teil-ergebnis', TW.aufgaben.loesungTeil(fassung.teile[i], true)));
      statusSetzen(box, wert, 0);
    });
    if (stand.length < fassung.teile.length) {
      starteTeil(stand.length);
      if (fa >= C.FEHL_LOESUNG) leisteAktualisieren();
    } else fassungFertig();
  }

  function offeneModule() {
    return C.MODULE.map(function (d) { return d.id; }).filter(function (id) { return TW.auswertung.modulOffen(z, id); });
  }

  /* ================= Code ================= */
  function zeigeCode() {
    nachOben();
    haupt.innerHTML = '';
    var nav = el('nav', 'brotkrumen');
    nav.appendChild(link('#karte', '← Übersicht'));
    haupt.appendChild(nav);

    if (z.name) {
      var abgabe = el('section', 'karte');
      abgabe.appendChild(el('h2', '', 'Code abgeben'));
      abgabe.appendChild(el('p', '', 'Kopiere deinen Code und füge ihn in die <strong>itslearning-Umfrage „Fortschritts-Code“</strong> ein.'));
      var feld = el('textarea', 'code-feld');
      feld.readOnly = true;
      feld.rows = 4;
      feld.value = 'Code wird erstellt …';
      abgabe.appendChild(feld);
      var meldung = el('p', 'meldung');
      var kopieren = knopf('Code kopieren', 'primaer', function () {
        kopiereText(feld).then(function (ok) {
          meldung.textContent = ok ? 'Kopiert! Jetzt in die itslearning-Umfrage einfügen.' : 'Bitte markiere den Code und kopiere ihn selbst.';
          meldung.className = 'meldung ' + (ok ? 'richtig' : 'hinweis');
        });
      });
      abgabe.appendChild(kopieren);
      abgabe.appendChild(meldung);
      abgabe.appendChild(el('p', 'gedaempft klein', 'Der Code enthält deinen Namen und deinen Stand (' + esc(z.name) + ', Gerät ' + esc(z.geraet) + ').'));
      haupt.appendChild(abgabe);
      TW.speicher.codeErzeugen(z).then(function (code) { feld.value = code; })
        .catch(function () { feld.value = 'Der Code konnte nicht erstellt werden.'; });
    }

    var wieder = el('section', 'karte');
    wieder.appendChild(el('h2', '', 'Stand aus Code übernehmen'));
    wieder.appendChild(el('p', '', 'Füge hier einen Code ein, um deinen Stand wiederherzustellen (z. B. auf einem neuen Gerät). Dein jetziger Stand wird dabei ersetzt.'));
    var eingabe = el('textarea', 'code-feld');
    eingabe.rows = 4;
    eingabe.placeholder = C.CODE_PRAEFIX + '-…';
    wieder.appendChild(eingabe);
    var m2 = el('p', 'meldung');
    wieder.appendChild(knopf('Stand übernehmen', 'sekundaer', function () {
      var gefunden = TW.speicher.codesFinden(eingabe.value);
      if (gefunden.length === 0) { m2.textContent = 'Im Feld wurde kein Code gefunden.'; m2.className = 'meldung falsch'; return; }
      TW.speicher.codeLesen(gefunden[gefunden.length - 1]).then(function (erg) {
        if (erg.fehler) { m2.textContent = erg.fehler; m2.className = 'meldung falsch'; return; }
        var d = erg.daten;
        var wann = new Date(d.z * 1000).toLocaleString('de-DE');
        if (!window.confirm('Stand von „' + d.n + '“ vom ' + wann + ' übernehmen? Dein jetziger Stand auf diesem Gerät wird ersetzt.')) return;
        z = TW.speicher.ausKompakt(d);
        TW.speicher.ersetzen(z);
        zeigeSpeicherWarnung();
        gehe('karte');
      });
    }));
    wieder.appendChild(m2);
    haupt.appendChild(wieder);
  }

  function kopiereText(textarea) {
    var text = textarea.value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return altKopieren(); });
    }
    return Promise.resolve(altKopieren());
    function altKopieren() {
      try {
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, text.length);
        return document.execCommand('copy');
      } catch (e) { return false; }
    }
  }

  /* ================= Start ================= */
  function init() {
    TW.aufgaben.vorbereiten();
    z = TW.speicher.laden();
    haupt = document.getElementById('haupt');
    document.querySelector('#wissen .wissen-schliessen').addEventListener('click', schliesseWissen);
    document.getElementById('wissen').addEventListener('click', function (e) { if (e.target.id === 'wissen') schliesseWissen(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliesseWissen(); });
    window.addEventListener('hashchange', function () { schliesseWissen(); route(); });
    zeigeSpeicherWarnung();
    route();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window.TW);
