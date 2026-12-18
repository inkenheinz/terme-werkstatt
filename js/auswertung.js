/* Terme-Werkstatt – Auswertung eines Fortschritts (für SuS-App und Lehrkraft-Ansicht). */
(function (TW) {
  'use strict';

  function s(z, id) { return z.aufgaben[id] || {}; }

  function einstiegBestanden(z, modulId) {
    return !!(z.einstieg[modulId] && z.einstieg[modulId].bestanden);
  }

  // Wurde an der Aufgabe schon etwas getan (Teilaufgabe gelöst, Tipp, Fehlversuch, Lösung)?
  function begonnen(st) {
    return !!(st.geloest || st.fehl || st.tipps || st.lg || (st.t && st.t.length) || st.zx);
  }

  // 'geloest' | 'uebersprungen' | 'begonnen' | 'offen'
  function aufgabenStatus(z, a) {
    var st = s(z, a.id);
    if (st.geloest) return 'geloest';
    if (a.stufe === 1 && einstiegBestanden(z, a.modul) && !begonnen(st)) return 'uebersprungen';
    if (begonnen(st)) return 'begonnen';
    return 'offen';
  }

  // Höchst-XP einer Aufgabe: Anzahl Teilaufgaben × XP der Stufe.
  // Lösungsweg-Eingabe (ab M5): je Zeile der Musterlösung (teil.zeilen) XP statt einmal je Teilaufgabe.
  function xpMaxTeil(teil, stufe) {
    // Fallunterscheidung (ab M9, weg mit faelle): zeilen zählt auch die Zeilen der Fälle
    return (teil.typ === 'weg' ? teil.zeilen : 1) * TW.config.XP[stufe];
  }
  function xpMaxAufgabe(a) {
    return a.teile.reduce(function (s, t) { return s + xpMaxTeil(t, a.stufe); }, 0);
  }

  function istBaustelle(z, a) {
    var st = s(z, a.id);
    // Nur Fehlversuche zählen (Tipps nicht). „Lösung angesehen“ setzt ohnehin 3 Fehlversuche voraus.
    // be = 1: Aufgabe später noch einmal ganz ohne Fehlversuch gelöst → Baustelle erledigt.
    return (st.fehl || 0) >= TW.config.FEHL_BAUSTELLE && !st.be;
  }

  function modulInfo(z, m) {
    var info = { id: m.id, xp: 0, xpStufe: { 1: 0, 2: 0, 3: 0 }, expXp: 0, tipps: 0, fehl: 0, lg: 0, s2geloest: 0, s2anzahl: 0, s3anzahl: 0, baustellen: [] };
    [1, 2, 3].forEach(function (stufe) {
      (m.stufen[stufe] || []).forEach(function (a) {
        var st = s(z, a.id);
        info.xp += st.xp || 0;
        info.xpStufe[stufe] += st.xp || 0;
        if (stufe === 3) { info.expXp += st.xp || 0; info.s3anzahl++; }
        info.tipps += st.tipps || 0;
        info.fehl += st.fehl || 0;
        info.lg += st.lg || 0;
        if (stufe === 2) { info.s2anzahl++; if (st.geloest) info.s2geloest++; }
        if (istBaustelle(z, a)) info.baustellen.push(a);
      });
    });
    info.s2fertig = info.s2anzahl > 0 && info.s2geloest === info.s2anzahl;
    info.xpMaxStufe = {};
    [1, 2, 3].forEach(function (stufe) {
      info.xpMaxStufe[stufe] = (m.stufen[stufe] || []).reduce(function (sum, a) { return sum + xpMaxAufgabe(a); }, 0);
    });
    info.expXpMax = info.xpMaxStufe[3];
    info.xpMax = info.xpMaxStufe[1] + info.xpMaxStufe[2] + info.xpMaxStufe[3];
    info.einstieg = einstiegBestanden(z, m.id);
    return info;
  }

  function freigegebeneModule() {
    return TW.config.FREIGEGEBEN.map(TW.aufgaben.modul).filter(Boolean);
  }

  function gesamt(z) {
    var g = { xp: 0, xpStufe: { 1: 0, 2: 0, 3: 0 }, xpMaxStufe: { 1: 0, 2: 0, 3: 0 }, expXp: 0, expXpMax: 0, tipps: 0, fehl: 0, lg: 0, module: {}, s2fertig: 0 };
    freigegebeneModule().forEach(function (m) {
      var info = modulInfo(z, m);
      g.module[m.id] = info;
      [1, 2, 3].forEach(function (s) { g.xpStufe[s] += info.xpStufe[s]; g.xpMaxStufe[s] += info.xpMaxStufe[s]; });
      g.xp += info.xp; g.expXp += info.expXp; g.expXpMax += info.expXpMax;
      g.tipps += info.tipps; g.fehl += info.fehl; g.lg += info.lg;
      if (info.s2fertig) g.s2fertig++;
    });
    return g;
  }

  // Checkpoint freigeschaltet, wenn ALLE seine Module (A: M0–M3, B: M4–M6, C: M7–M9) auf Stufe 2 abgeschlossen sind.
  function checkpointFrei(z, cp) {
    return cp.module.every(function (id) {
      return hatInhalt(id) && modulInfo(z, TW.aufgaben.modul(id)).s2fertig;
    });
  }

  // Medaillen einer Stufe: XP-Grenze je Medaille (aufgerundet) und ob sie erreicht ist.
  function medaillen(xp, xpMax) {
    return TW.config.MEDAILLEN.map(function (md) {
      var ab = Math.ceil(md.anteil * xpMax);
      return { id: md.id, name: md.name, anteil: md.anteil, ab: ab, erreicht: xpMax > 0 && xp >= ab };
    });
  }

  function modulDef(id) {
    return TW.config.MODULE.filter(function (d) { return d.id === id; })[0];
  }

  // Modul hat Inhalt (freigegeben) und alle Voraussetzungen sind auf Stufe 2 abgeschlossen.
  function modulOffen(z, id) {
    if (!hatInhalt(id)) return false;
    return fehlendeVoraussetzungen(z, id).length === 0;
  }

  function hatInhalt(id) {
    return TW.config.FREIGEGEBEN.indexOf(id) >= 0 && !!TW.aufgaben.modul(id);
  }

  function fehlendeVoraussetzungen(z, id) {
    var d = modulDef(id);
    return (d && d.voraussetzungen || []).filter(function (v) {
      var m = TW.aufgaben.modul(v);
      return !(m && TW.config.FREIGEGEBEN.indexOf(v) >= 0 && modulInfo(z, m).s2fertig);
    });
  }

  // Einstiegs-Check gilt als abgeschlossen, wenn er gemacht wurde (oder Stufe 1 schon begonnen ist, z. B. ältere Stände).
  function einstiegFertig(z, m) {
    if (z.einstieg[m.id] && z.einstieg[m.id].versucht !== false) return true;
    return (m.stufen[1] || []).some(function (a) {
      var s = z.aufgaben[a.id];
      return s && begonnen(s);
    });
  }

  TW.auswertung = {
    begonnen: begonnen,
    xpMaxAufgabe: xpMaxAufgabe,
    xpMaxTeil: xpMaxTeil,
    modulOffen: modulOffen,
    hatInhalt: hatInhalt,
    fehlendeVoraussetzungen: fehlendeVoraussetzungen,
    einstiegFertig: einstiegFertig,
    aufgabenStatus: aufgabenStatus,
    istBaustelle: istBaustelle,
    einstiegBestanden: einstiegBestanden,
    modulInfo: modulInfo,
    gesamt: gesamt,
    medaillen: medaillen,
    checkpointFrei: checkpointFrei,
    freigegebeneModule: freigegebeneModule
  };
})(window.TW);
