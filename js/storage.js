/* Terme-Werkstatt – Speicherung im Browser und Fortschritts-Code (TW2-…, Präfix in js/config.js). */
(function (TW) {
  'use strict';

  /* ---------- localStorage (alle Zugriffe abgesichert) ---------- */
  var speicherOk = true;

  function lesen(schluessel) {
    try {
      var roh = window.localStorage.getItem(schluessel);
      return roh ? JSON.parse(roh) : null;
    } catch (e) { speicherOk = false; return null; }
  }

  function schreiben(schluessel, wert) {
    try { window.localStorage.setItem(schluessel, JSON.stringify(wert)); speicherOk = true; return true; }
    catch (e) { speicherOk = false; return false; }
  }

  function neueGeraeteId() {
    var zeichen = 'abcdefghijkmnpqrstuvwxyz23456789';
    var id = '';
    for (var i = 0; i < 6; i++) id += zeichen[Math.floor(Math.random() * zeichen.length)];
    return id;
  }

  function leererZustand() {
    return { v: TW.config.VERSION, name: '', geraet: neueGeraeteId(), hinweisGesehen: false, einfuehrung: {}, einstieg: {}, aufgaben: {} };
  }

  var zustand = null;

  function laden() {
    var z = lesen(TW.config.SPEICHER_SCHLUESSEL);
    if (!z || z.v !== TW.config.VERSION) z = leererZustand();
    z.einfuehrung = z.einfuehrung || {};
    z.einstieg = z.einstieg || {};
    z.aufgaben = z.aufgaben || {};
    zustand = z;
    return z;
  }

  function speichern() { return schreiben(TW.config.SPEICHER_SCHLUESSEL, zustand); }

  /* ---------- Base64url und Kompression ---------- */
  function bytesZuB64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64ZuBytes(b64) {
    var s = b64.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function strom(bytes, StreamTyp) {
    var stream = new Blob([bytes]).stream().pipeThrough(new StreamTyp('deflate-raw'));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  var kannKomprimieren = typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';

  function pruefsumme(text) {
    // FNV-1a, 32 Bit
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  /* ---------- Fortschritts-Code ---------- */
  // Kompakte Form: a = { id: [gelöst 0/1, xp, tipps, fehl, lösungAngesehen, variante, Teilstand, XP der Teile, Tippkosten] }
  // Teilstand = Text mit einer Ziffer je Teilaufgabe der aktuellen Fassung: 1 richtig, 2 Lösung angesehen.
  function kompakt(z) {
    var a = {};
    Object.keys(z.aufgaben).forEach(function (id) {
      var s = z.aufgaben[id];
      var t = (s.t || []).join('');
      if (!s.geloest && !s.tipps && !s.fehl && !s.lg && !t && !s.xpT && !s.zx) return;
      // zx (ab M5): Zeilen der laufenden Lösungsweg-Eingabe, für die es schon XP gab
      a[id] = [s.geloest ? 1 : 0, s.xp || 0, s.tipps || 0, s.fehl || 0, s.lg || 0, s.v || 0, t, s.xpT || 0, s.tk || 0, s.be || 0, s.zx || 0];
    });
    var e = {};
    Object.keys(z.einstieg).forEach(function (m) { e[m] = z.einstieg[m].bestanden ? 1 : 0; });   // 0 = gemacht, nicht bestanden
    return { n: z.name, g: z.geraet, z: Math.floor(Date.now() / 1000), e: e, a: a };
  }

  function ausKompakt(k) {
    var z = leererZustand();
    z.name = k.n || '';
    z.geraet = k.g || z.geraet;
    z.hinweisGesehen = true;
    Object.keys(k.e || {}).forEach(function (m) { z.einstieg[m] = { versucht: true, bestanden: k.e[m] === 1 }; });
    Object.keys(k.a || {}).forEach(function (id) {
      var r = k.a[id];
      z.aufgaben[id] = {
        geloest: !!r[0], xp: r[1], tipps: r[2], tippsAktuell: 0, fehl: r[3], fa: 0, lg: r[4], v: r[5],
        t: String(r[6] || '').split('').filter(Boolean).map(Number), xpT: r[7] || 0, tk: r[8] || 0, be: r[9] || 0, zx: r[10] || 0
      };
    });
    return z;
  }

  function codeErzeugen(z) {
    var json = JSON.stringify(kompakt(z || zustand));
    var bytes = new TextEncoder().encode(json);
    var p = kannKomprimieren
      ? strom(bytes, CompressionStream).then(function (c) { return 'Z' + bytesZuB64(c); })
      : Promise.resolve('J' + bytesZuB64(bytes));
    return p.then(function (daten) {
      return TW.config.CODE_PRAEFIX + '-' + daten + '-' + pruefsumme(daten);
    });
  }

  // Liefert ein Promise mit { daten } (kompakte Form) oder { fehler }.
  function codeLesen(code) {
    var m = new RegExp('^' + TW.config.CODE_PRAEFIX + '-([A-Za-z0-9_-]+)-([0-9a-f]{8})$').exec(String(code).trim());
    if (!m) return Promise.resolve({ fehler: 'Das sieht nicht wie ein Fortschritts-Code aus.' });
    var daten = m[1];
    if (pruefsumme(daten) !== m[2]) return Promise.resolve({ fehler: 'Der Code ist beschädigt (Prüfsumme stimmt nicht).' });
    var bytes;
    try { bytes = b64ZuBytes(daten.slice(1)); }
    catch (e) { return Promise.resolve({ fehler: 'Der Code ist beschädigt.' }); }
    var p;
    if (daten[0] === 'Z') {
      if (!kannKomprimieren) return Promise.resolve({ fehler: 'Dieser Browser kann den Code nicht entpacken.' });
      p = strom(bytes, DecompressionStream);
    } else if (daten[0] === 'J') p = Promise.resolve(bytes);
    else return Promise.resolve({ fehler: 'Unbekanntes Code-Format.' });
    return p.then(function (roh) {
      return { daten: JSON.parse(new TextDecoder().decode(roh)) };
    }).catch(function () { return { fehler: 'Der Code ist beschädigt.' }; });
  }

  // Sucht alle Codes in einem beliebigen Text (z. B. eine aus Excel kopierte Spalte mit Tabs, Anführungszeichen, Leerzellen).
  // Je Fundstelle des Präfixes gilt die längste Zeichenfolge, deren Prüfsumme stimmt – so stören direkt angehängter Text
  // („…-1a2b3c4dDanke“) oder ein Zeilenumbruch mitten im Code nicht. Ohne passende Prüfsumme wird die längste Form
  // trotzdem geliefert, damit codeLesen sie als beschädigt meldet.
  function codesFinden(text) {
    var P = TW.config.CODE_PRAEFIX + '-';
    var t = String(text).replace(/[\u00AD\u200B-\u200D\u2060\uFEFF]/g, '');   // weiche Trennstriche, unsichtbare Zeichen
    var ZEICHEN = /[A-Za-z0-9_-]/;
    var gefunden = [];

    function lauf(von) { var bis = von; while (bis < t.length && ZEICHEN.test(t[bis])) bis++; return bis; }
    function gueltig(daten) {   // längster Anfang von daten der Form …-xxxxxxxx mit stimmender Prüfsumme
      for (var i = daten.length - 9; i >= 2; i--) {
        if (daten[i] !== '-' || !/^[0-9a-f]{8}/.test(daten.slice(i + 1, i + 9))) continue;
        if (pruefsumme(daten.slice(0, i)) === daten.slice(i + 1, i + 9)) return daten.slice(0, i + 9);
      }
      return null;
    }

    var pos = t.indexOf(P);
    while (pos >= 0) {
      var start = pos + P.length;
      var ende = lauf(start);
      var daten = t.slice(start, ende), treffer = gueltig(daten), weiter = start + (treffer ? treffer.length : 0);
      // Zeilenumbruch/Leerzeichen mitten im Code: folgende Stücke anhängen (bis zum nächsten Präfix), solange die Prüfsumme nicht stimmt
      var j = ende, stuecke = daten;
      for (var n = 0; !treffer && n < 20 && j < t.length; n++) {
        var k = j; while (k < t.length && /[ \t\r\n"]/.test(t[k])) k++;
        if (k === j || k >= t.length || t.indexOf(P, k) === k || !ZEICHEN.test(t[k])) break;
        j = lauf(k);
        stuecke += t.slice(k, j);
        var z = gueltig(stuecke);
        if (z && z.length > daten.length) { treffer = z; weiter = j; }
      }
      if (treffer) gefunden.push(P + treffer);
      else {
        var m = /^(.*)-[0-9a-f]{8}/.exec(daten);   // ungültig, aber codeförmig → als beschädigt melden
        if (m) { gefunden.push(P + m[0]); weiter = start + m[0].length; } else weiter = start;
      }
      pos = t.indexOf(P, Math.max(weiter, pos + 1));
    }
    return gefunden;
  }

  TW.speicher = {
    laden: laden,
    speichern: speichern,
    zustand: function () { return zustand; },
    ersetzen: function (z) { zustand = z; speichern(); },
    leererZustand: leererZustand,
    ausKompakt: ausKompakt,
    codeErzeugen: codeErzeugen,
    codeLesen: codeLesen,
    codesFinden: codesFinden,
    pruefsumme: pruefsumme,
    lesen: lesen,
    schreiben: schreiben,
    istOk: function () { return speicherOk; }
  };
})(window.TW);
