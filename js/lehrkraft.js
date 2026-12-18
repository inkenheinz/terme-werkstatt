/* Terme-Werkstatt – Lehrkraft-Ansicht: Codes einlesen, Übersicht (Name, Stand, bearbeitete Module, XP und Medaille je Stufe,
   Checkpoint A/B/C, Tipps, Lösungen angesehen; Detailzeile je Modul), Fehler-Hotspots (ohne Namen), CSV. Keine Noten. */
(function (TW) {
  'use strict';

  var C = TW.config;
  var esc = TW.term.esc;
  var daten;   // { schueler: { "Name|Gerät": kompakter Stand } }
  var aufgeklappt = {};   // Schlüssel → Detailzeile offen (nur für diese Sitzung)
  var HOTSPOTS = 10;

  function laden() {
    daten = TW.speicher.lesen(C.LEHRKRAFT_SCHLUESSEL) || {};
    daten.schueler = daten.schueler || {};
  }
  function speichern() {
    var ok = TW.speicher.schreiben(C.LEHRKRAFT_SCHLUESSEL, daten);
    document.getElementById('speicher-warnung').hidden = ok;
  }

  function schluessel(k) { return k.n + '|' + k.g; }

  var STATUS_TEXT = { offen: 'nicht gestartet', arbeit: 'in Bearbeitung', fertig: 'Stufe 2 geschafft' };

  // Auswertung eines kompakten Stands: Status je Modul (offen/arbeit/fertig), XP je Stufe (g), Checkpoints, Tipps/Lösungen
  function auswerten(k) {
    var z = TW.speicher.ausKompakt(k);
    var g = TW.auswertung.gesamt(z);
    var status = {}, proModul = {};
    C.MODULE.forEach(function (d) {
      var m = TW.aufgaben.modul(d.id);
      var info = g.module[d.id] || (m && TW.auswertung.modulInfo(z, m));
      proModul[d.id] = { tipps: info ? info.tipps : 0, lg: info ? info.lg : 0 };
      if (!info) { status[d.id] = 'offen'; return; }
      var begonnen = z.einstieg[d.id] || Object.keys(z.aufgaben).some(function (id) { return id.indexOf(d.id + '-') === 0; });
      status[d.id] = info.s2fertig ? 'fertig' : (begonnen ? 'arbeit' : 'offen');
    });
    var cp = {};
    C.CHECKPOINTS.forEach(function (c) { cp[c.id] = TW.auswertung.checkpointFrei(z, c); });
    return { k: k, z: z, g: g, status: status, cp: cp, tipps: g.tipps, lg: g.lg, proModul: proModul };
  }

  // Höchste erreichte Medaille einer Stufe (oder null)
  function medaille(g, s) {
    var erreicht = TW.auswertung.medaillen(g.xpStufe[s], g.xpMaxStufe[s]).filter(function (md) { return md.erreicht; });
    return erreicht.length ? erreicht[erreicht.length - 1] : null;
  }

  function xpZelle(g, s) {
    var md = medaille(g, s);
    return '<td>' + g.xpStufe[s] +
      (md ? '<div class="lk-medaille ' + md.id + '"><span class="lk-medaille-punkt" aria-hidden="true"></span>' + md.name + '</div>' : '') + '</td>';
  }

  function cpText(frei) { return frei ? 'bereit' : '–'; }

  function modulKaestchen(status) {
    return '<div class="lk-module">' + C.MODULE.map(function (d) {
      return '<span class="lk-modul lk-' + status[d.id] + '" title="' + esc(d.id + ' ' + d.titel + ': ' + STATUS_TEXT[status[d.id]]) + '">' + d.id + '</span>';
    }).join('') + '</div>';
  }

  /* ---------- Fehler-Hotspots (ohne Namen) ---------- */
  // Aufgaben-ID (M6-2-3, M0-E-a) → lesbarer Text
  function aufgabeText(id) {
    var a = TW.aufgaben.aufgabe(id);
    var teile = id.split('-');
    var modul = a ? a.modul : teile[0], stufe = a ? a.stufe : teile[1], nr = a ? a.nr : teile[2];
    if (stufe === 0 || stufe === 'E') return modul + ', Einstiegs-Check ' + nr;
    return modul + ', Stufe ' + stufe + ', Aufgabe ' + nr;
  }

  // schueler: { key: kompakter Stand } → [{ id, text, fehl, sus }] absteigend nach Fehlversuchen (bei Gleichstand nach SuS, dann ID)
  function hotspots(schueler, anzahl) {
    var summe = {};
    Object.keys(schueler).forEach(function (key) {
      var z = TW.speicher.ausKompakt(schueler[key]);
      Object.keys(z.aufgaben).forEach(function (id) {
        var f = z.aufgaben[id].fehl || 0;
        if (f <= 0 || !TW.aufgaben.aufgabe(id)) return;
        var e = summe[id] || (summe[id] = { id: id, fehl: 0, sus: 0 });
        e.fehl += f; e.sus++;
      });
    });
    return Object.keys(summe).map(function (id) { summe[id].text = aufgabeText(id); return summe[id]; })
      .sort(function (a, b) { return b.fehl - a.fehl || b.sus - a.sus || a.id.localeCompare(b.id, 'de', { numeric: true }); })
      .slice(0, anzahl || HOTSPOTS);
  }

  function hotspotBereich() {
    var box = document.getElementById('hotspots');
    var liste = hotspots(daten.schueler, HOTSPOTS);
    if (!liste.length) { box.innerHTML = '<p class="gedaempft">Noch keine Fehlversuche.</p>'; return; }
    box.innerHTML = '<table class="lk-tabelle lk-hotspots"><thead><tr><th>Aufgabe</th><th>Fehlversuche gesamt</th><th>SuS mit Fehlversuchen</th></tr></thead><tbody>' +
      liste.map(function (e) {
        return '<tr><td class="lk-links">' + esc(e.text) + '</td><td>' + e.fehl + '</td><td>' + e.sus + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  /* ---------- Codes einlesen ---------- */
  // Übernimmt gelesene Codes in schueler (je Name+Gerät gilt der neueste Stand). Ohne DOM, damit tests.html es prüfen kann.
  function uebernehmen(schueler, ergebnisse) {
    var zahl = { neu: 0, aelter: 0, kaputt: 0 };
    ergebnisse.forEach(function (erg) {
      if (erg.fehler || !erg.daten || !erg.daten.n) { zahl.kaputt++; return; }
      var k = erg.daten;
      var key = schluessel(k);
      var alt = schueler[key];
      if (alt && alt.z >= k.z) { zahl.aelter++; return; }
      schueler[key] = k;
      zahl.neu++;
    });
    return zahl;
  }

  function einlesen() {
    var text = document.getElementById('codes').value;
    var codes = TW.speicher.codesFinden(text);
    var meldung = document.getElementById('einlese-meldung');
    if (codes.length === 0) { meldung.textContent = 'Im Text wurde kein Code gefunden.'; return; }
    Promise.all(codes.map(TW.speicher.codeLesen)).then(function (ergebnisse) {
      var zahl = uebernehmen(daten.schueler, ergebnisse);
      var neu = zahl.neu, aelter = zahl.aelter, kaputt = zahl.kaputt;
      speichern();
      meldung.textContent = codes.length + ' Code(s) gefunden: ' + neu + ' neu oder aktualisiert, ' +
        aelter + ' älter oder doppelt (ignoriert)' + (kaputt ? ', ' + kaputt + ' ungültig' : '') + '.';
      document.getElementById('codes').value = '';
      anzeigen();
    });
  }

  /* ---------- Tabelle ---------- */
  function sortierteKeys(schueler) {
    return Object.keys(schueler).sort(function (a, b) {
      return schueler[a].n.localeCompare(schueler[b].n, 'de');
    });
  }

  function stand(k) {
    return new Date(k.z * 1000).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' });
  }

  var SPALTEN = 12;

  function detailZeile(a) {
    function zeile(titel, feld) {
      return '<tr><th class="lk-links">' + titel + '</th>' + C.MODULE.map(function (d) {
        var w = a.proModul[d.id][feld];
        return '<td' + (w ? '' : ' class="gedaempft"') + '>' + w + '</td>';
      }).join('') + '</tr>';
    }
    return '<tr class="lk-detail"><td colspan="' + SPALTEN + '"><table class="lk-tabelle lk-klein"><thead><tr><th></th>' +
      C.MODULE.map(function (d) { return '<th>' + d.id + '</th>'; }).join('') + '</tr></thead><tbody>' +
      zeile('Tipps', 'tipps') + zeile('Lösungen angesehen', 'lg') + '</tbody></table></td></tr>';
  }

  function tabelle() {
    var box = document.getElementById('tabelle');
    var keys = sortierteKeys(daten.schueler);
    document.getElementById('anzahl').textContent = keys.length ? '(' + keys.length + ')' : '';
    if (keys.length === 0) { box.innerHTML = '<p class="gedaempft">Noch keine Codes eingelesen.</p>'; return; }

    var h = '<div class="lk-legende"><span class="lk-modul lk-offen">M</span> nicht gestartet ' +
      '<span class="lk-modul lk-arbeit">M</span> in Bearbeitung <span class="lk-modul lk-fertig">M</span> Stufe 2 geschafft' +
      '<span class="lk-legende-tipp">Name antippen: Tipps und Lösungen je Modul</span></div>' +
      '<table class="lk-tabelle"><thead><tr><th>Name</th><th>Stand</th><th>Module</th>' +
      '<th>XP Stufe 1</th><th>XP Stufe 2</th><th>XP Stufe 3</th>' +
      C.CHECKPOINTS.map(function (c) { return '<th>Checkpoint ' + c.id + '</th>'; }).join('') +
      '<th>Tipps</th><th>Lösungen angesehen</th><th></th></tr></thead><tbody>';
    keys.forEach(function (key) {
      var a = auswerten(daten.schueler[key]);
      var offen = !!aufgeklappt[key];
      h += '<tr data-key="' + esc(key) + '"' + (offen ? ' class="lk-aufgeklappt"' : '') + '>' +
        '<th class="lk-name"><button type="button" class="lk-name-knopf" data-details="1" aria-expanded="' + offen + '">' +
        '<span class="lk-pfeil" aria-hidden="true">' + (offen ? '▾' : '▸') + '</span>' + esc(a.k.n) + '</button></th>' +
        '<td class="klein">' + stand(a.k) + '</td>' +
        '<td>' + modulKaestchen(a.status) + '</td>' +
        xpZelle(a.g, 1) + xpZelle(a.g, 2) + xpZelle(a.g, 3) +
        C.CHECKPOINTS.map(function (c) { return '<td class="' + (a.cp[c.id] ? 'lk-bereit' : 'gedaempft') + '">' + cpText(a.cp[c.id]) + '</td>'; }).join('') +
        '<td>' + a.tipps + '</td><td>' + a.lg + '</td>' +
        '<td><button type="button" class="knopf sekundaer klein-knopf" data-entfernen="1" aria-label="Entfernen">✕</button></td></tr>';
      if (offen) h += detailZeile(a);
    });
    h += '</tbody></table>';
    box.innerHTML = h;
  }

  function anzeigen() { tabelle(); hotspotBereich(); }

  function aufKlick(ev) {
    var t = ev.target.closest('[data-entfernen], [data-details]');
    if (!t) return;
    var key = t.closest('tr[data-key]').getAttribute('data-key');
    if (t.dataset.details) {
      if (aufgeklappt[key]) delete aufgeklappt[key]; else aufgeklappt[key] = true;
      tabelle();
      var neu = document.querySelector('#tabelle tr[data-key="' + (window.CSS && CSS.escape ? CSS.escape(key) : key) + '"] [data-details]');
      if (neu) neu.focus();
      return;
    }
    var k = daten.schueler[key];
    if (!window.confirm('„' + k.n + '“ entfernen?')) return;
    delete daten.schueler[key];
    delete aufgeklappt[key];
    speichern();
    anzeigen();
  }

  /* ---------- CSV ---------- */
  // Zeilen der CSV (erste Zeile = Spaltenköpfe). Ohne DOM, damit tests.html es prüfen kann.
  function csvZeilen(schueler) {
    var zeilen = [['Name', 'Stand'].concat(C.MODULE.map(function (d) { return d.id; }),
      ['XP Stufe 1', 'XP Stufe 2', 'XP Stufe 3', 'Medaille Stufe 1', 'Medaille Stufe 2', 'Medaille Stufe 3'],
      C.CHECKPOINTS.map(function (c) { return 'Checkpoint ' + c.id; }), ['Tipps', 'Lösungen angesehen'])];
    sortierteKeys(schueler).forEach(function (key) {
      var a = auswerten(schueler[key]);
      zeilen.push([a.k.n, new Date(a.k.z * 1000).toLocaleString('de-DE')]
        .concat(C.MODULE.map(function (d) { return STATUS_TEXT[a.status[d.id]]; }),
          [a.g.xpStufe[1], a.g.xpStufe[2], a.g.xpStufe[3]],
          [1, 2, 3].map(function (s) { var md = medaille(a.g, s); return md ? md.name : '–'; }),
          C.CHECKPOINTS.map(function (c) { return cpText(a.cp[c.id]); }),
          [a.tipps, a.lg]));
    });
    return zeilen;
  }

  function csv() {
    var text = csvZeilen(daten.schueler).map(function (r) {
      return r.map(function (f) {
        var s = String(f);
        return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(';');
    }).join('\r\n');
    var blob = new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'terme-werkstatt_' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function init() {
    TW.aufgaben.vorbereiten();
    laden();
    document.getElementById('einlesen').addEventListener('click', einlesen);
    document.getElementById('csv').addEventListener('click', csv);
    document.getElementById('alles-loeschen').addEventListener('click', function () {
      if (!window.confirm('Alle eingelesenen Codes in diesem Browser löschen?')) return;
      daten = { schueler: {} };
      aufgeklappt = {};
      speichern();
      anzeigen();
    });
    document.getElementById('tabelle').addEventListener('click', aufKlick);
    anzeigen();
  }

  TW.lehrkraft = { auswerten: auswerten, uebernehmen: uebernehmen, hotspots: hotspots, aufgabeText: aufgabeText, csvZeilen: csvZeilen };
  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('tabelle')) init();
  });
})(window.TW);
