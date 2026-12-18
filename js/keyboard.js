/* Terme-Werkstatt – Eingabefelder mit eigener Bildschirm-Tastatur (keine Systemtastatur auf dem iPad). */
(function (TW) {
  'use strict';

  var TASTEN = [
    ['7', '8', '9', '+', '−', '(', ')'],
    ['4', '5', '6', '·', ':', 'x', 'y'],
    ['1', '2', '3', '²', ',', 'a', 'b'],
    ['0', { k: 'ⁿ', aria: 'Exponent: die nächste Ziffer wird hochgestellt' }, { k: '◀', label: '◀', aria: 'Cursor nach links' }, { k: '▶', label: '▶', aria: 'Cursor nach rechts' },
      { k: '⌫', label: '⌫', aria: 'Löschen' }, { k: 'leeren', span: 2, label: 'Leeren' }]
  ];
  /* Bruchgleichungen (ab M8): Taste „/“ für den Bruchstrich und „;“ für die Definitionsmenge. Die Variablen y, a, b
     werden dort nicht gebraucht und entfallen. */
  var TASTEN_BRUCH = [
    ['7', '8', '9', '+', '−', '(', ')'],
    ['4', '5', '6', '·', ':', 'x', { k: '/', label: '□/□', aria: 'Bruchstrich' }],
    ['1', '2', '3', '²', ',', ';', { k: 'ⁿ', aria: 'Exponent: die nächste Ziffer wird hochgestellt' }],
    ['0', { k: '◀', label: '◀', aria: 'Cursor nach links' }, { k: '▶', label: '▶', aria: 'Cursor nach rechts' },
      { k: '⌫', label: '⌫', aria: 'Löschen' }, { k: 'leeren', span: 3, label: 'Leeren' }]
  ];
  /* Betragsgleichungen (ab M9): Taste „|“ für die Betragsstriche und „;“ für Lösungsmengen mit mehreren Zahlen. */
  var TASTEN_BETRAG = [
    ['7', '8', '9', '+', '−', '(', ')'],
    ['4', '5', '6', '·', ':', 'x', { k: '|', label: '|□|', aria: 'Betragsstrich' }],
    ['1', '2', '3', '²', ',', ';', { k: 'ⁿ', aria: 'Exponent: die nächste Ziffer wird hochgestellt' }],
    ['0', { k: '◀', label: '◀', aria: 'Cursor nach links' }, { k: '▶', label: '▶', aria: 'Cursor nach rechts' },
      { k: '⌫', label: '⌫', aria: 'Löschen' }, { k: 'leeren', span: 3, label: 'Leeren' }]
  ];
  var ZAHL_ERLAUBT = '0123456789,−/⌫◀▶leeren';
  // Lösungsmenge (ab M5): Die geschweiften Klammern stehen fest um das Feld; eingegeben wird nur die Zahl (leer = { }).
  // Ab M9 mehrere Zahlen mit „;“. Definitionsmenge (ab M8, art 'dmenge'): Zahlen, mehrere mit „;“ getrennt.
  function erlaubt(art, k) {
    if (art === 'zahl') return ZAHL_ERLAUBT.indexOf(k) >= 0;
    if (art === 'menge' || art === 'dmenge') return ZAHL_ERLAUBT.indexOf(k) >= 0 || k === ';';
    return k !== ';';
  }
  var HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';   // hochgestellte Ziffern, Index = Ziffer

  // Darstellung eines einzelnen Zeichens (wie TW.term.termHTML, aber Zeichen für Zeichen, damit der Cursor dazwischen passt)
  function zeichenHTML(c, vorher) {
    if (c === '+' || c === '−' || c === '·' || c === ':') {
      var vorzeichen = (c === '−' || c === '+') && (vorher === '' || vorher === '(' || vorher === ';' || /[+−·:]/.test(vorher));
      return vorzeichen ? c : ' ' + c + ' ';
    }
    if (HOCH.indexOf(c) >= 0) return '<sup>' + HOCH.indexOf(c) + '</sup>';
    if (/[a-z]/i.test(c)) return '<i>' + c + '</i>';
    if (c === ';') return '; ';
    return TW.term.esc(c);
  }

  var aktivesFeld = null;
  var alleTastaturen = [];

  /* Ein Eingabefeld (Anzeige-Element, kein <input>). art: 'term' | 'zahl' */
  function Feld(art, platzhalter) {
    var self = this;
    this.art = art;
    this.wert = '';
    this.el = document.createElement('div');
    this.el.className = 'feld feld-' + art;
    this.el.setAttribute('role', 'textbox');
    this.el.setAttribute('tabindex', '0');
    this.el.setAttribute('aria-label', platzhalter || (art === 'zahl' ? 'Zahl' : 'Term'));
    this.platzhalter = platzhalter || (art === 'zahl' ? 'Zahl' : 'Term eingeben');
    this.pos = 0;   // Cursorposition (0 … Länge)
    this.el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      self.aktivieren();
      if (self.gesperrt || self.wert === '') return;
      // Cursor an die angetippte Stelle setzen
      var z = e.target.closest ? e.target.closest('.z') : null;
      if (z) {
        var r = z.getBoundingClientRect();
        self.pos = Number(z.dataset.i) + (e.clientX > r.left + r.width / 2 ? 1 : 0);
      } else {
        var erstes = self.el.querySelector('.z');
        self.pos = erstes && e.clientX < erstes.getBoundingClientRect().left ? 0 : self.wert.length;
      }
      self.zeichnen();
    });
    this.el.addEventListener('focus', function () { self.aktivieren(); });
    this.anzeigen();
  }
  Feld.prototype.aktivieren = function () {
    if (aktivesFeld && aktivesFeld !== this) aktivesFeld.el.classList.remove('aktiv');
    aktivesFeld = this;
    this.el.classList.add('aktiv');
    alleTastaturen.forEach(function (t) { t.aktualisieren(); });
  };
  Feld.prototype.setWert = function (w) { this.wert = w; this.pos = w.length; this.anzeigen(); };
  // Nur neu zeichnen (z. B. Cursor bewegt) – Markierungen bleiben.
  Feld.prototype.zeichnen = function () {
    var cursor = '<span class="cursor"></span>';
    if (this.wert === '') {
      this.el.innerHTML = cursor + '<span class="platzhalter">' + TW.term.esc(this.platzhalter) + '</span>';
      return;
    }
    var html = '', vorher = '', betragOffen = false;
    for (var i = 0; i < this.wert.length; i++) {
      if (i === this.pos) html += cursor;
      var c = this.wert[i];
      html += '<span class="z" data-i="' + i + '">' + zeichenHTML(c, vorher) + '</span>';
      // öffnender Betragsstrich wirkt wie „(“: ein Minus dahinter ist ein Vorzeichen (|−2x + 1|)
      if (c === '|') betragOffen = !betragOffen;
      vorher = c === '|' && betragOffen ? '(' : c;
    }
    if (this.pos >= this.wert.length) html += cursor;
    this.el.innerHTML = '<span class="term">' + html + '</span>';
  };
  // Wert geändert: neu zeichnen, Fehlermarkierung entfernen, Meldung zurücksetzen.
  Feld.prototype.anzeigen = function () {
    this.el.classList.remove('falsch', 'richtig');
    this.zeichnen();
    if (this.onAenderungIntern) this.onAenderungIntern();   // z. B. Lückenaufgabe: Vorlage mitschreiben (ab M4)
    if (this.onAenderung) this.onAenderung();
  };
  Feld.prototype.taste = function (k) {
    if (this.gesperrt) return;
    if (!erlaubt(this.art, k)) return;
    // Taste □ⁿ: die nächste Ziffer wird als Exponent hochgestellt (nochmal tippen = abbrechen)
    if (k === 'ⁿ') { this.setHoch(!this.hoch); return; }
    if (this.hoch) {
      this.setHoch(false);
      if (/^[0-9]$/.test(k)) k = HOCH[Number(k)];
    }
    var w = this.wert, p = Math.min(this.pos, w.length);
    if (k === '◀') { this.pos = Math.max(0, p - 1); return this.zeichnen(); }
    if (k === '▶') { this.pos = Math.min(w.length, p + 1); return this.zeichnen(); }
    if (k === '⌫') { if (p === 0) return; this.wert = w.slice(0, p - 1) + w.slice(p); this.pos = p - 1; }
    else if (k === 'leeren') { this.wert = ''; this.pos = 0; }
    else if (w.length < 40) { this.wert = w.slice(0, p) + k + w.slice(p); this.pos = p + 1; }
    this.anzeigen();
  };

  Feld.prototype.setHoch = function (an) {
    this.hoch = !!an;
    this.el.classList.toggle('hoch', this.hoch);
    alleTastaturen.forEach(function (t) { t.aktualisieren(); });
  };

  /* Tastatur unter einer Aufgabe; schreibt in das aktive Feld. */
  // opt.bruch (ab M8): Tastatur mit Bruchstrich „/“ und „;“
  function Tastatur(opt) {
    var self = this;
    this.bruch = !!(opt && opt.bruch);
    this.betrag = !this.bruch && !!(opt && opt.betrag);   // ab M9
    this.el = document.createElement('div');
    this.el.className = 'tastatur' + (this.bruch ? ' tastatur-bruch' : '') + (this.betrag ? ' tastatur-betrag' : '');
    this.knoepfe = [];
    (this.bruch ? TASTEN_BRUCH : this.betrag ? TASTEN_BETRAG : TASTEN).forEach(function (reihe) {
      reihe.forEach(function (t) {
        if (typeof t === 'string') t = { k: t };
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'taste' + (/[0-9,]/.test(t.k) ? ' taste-zahl' : '') + ('leeren⌫◀▶'.indexOf(t.k) >= 0 ? ' taste-funktion' : '');
        b.style.gridColumn = 'span ' + (t.span || 1);
        b.innerHTML = t.label ? TW.term.esc(t.label) : (t.k === '²' ? '□<sup>2</sup>' : t.k === 'ⁿ' ? '□<sup><i>n</i></sup>' : (/[xyab]/.test(t.k) ? '<i>' + t.k + '</i>' : t.k));
        if (t.aria) b.setAttribute('aria-label', t.aria);
        b.dataset.k = t.k;
        b.addEventListener('pointerdown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () { if (aktivesFeld) aktivesFeld.taste(t.k); });
        self.knoepfe.push(b);
        self.el.appendChild(b);
      });
    });
    alleTastaturen = alleTastaturen.filter(function (t) { return document.body.contains(t.el); });
    alleTastaturen.push(this);
    this.aktualisieren();
  }
  Tastatur.prototype.aktualisieren = function () {
    var art = aktivesFeld ? aktivesFeld.art : 'term';
    var hoch = !!(aktivesFeld && aktivesFeld.hoch);
    this.knoepfe.forEach(function (b) {
      b.disabled = !erlaubt(art, b.dataset.k);
      if (b.dataset.k === 'ⁿ') b.setAttribute('aria-pressed', hoch ? 'true' : 'false');
    });
  };

  /* Physische Tastatur (z. B. am Laptop der Lehrkraft beim Testen). */
  document.addEventListener('keydown', function (e) {
    if (!aktivesFeld || !document.body.contains(aktivesFeld.el)) return;
    var ziel = e.target;
    if (ziel && (ziel.tagName === 'INPUT' || ziel.tagName === 'TEXTAREA' || ziel.tagName === 'SELECT')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // „/“ ist bei Bruchgleichungen (Tastatur mit Bruchstrich, ab M8) der Bruchstrich, sonst „:“
    var bruch = alleTastaturen.some(function (t) { return t.bruch && document.body.contains(t.el); });
    var map = { '-': '−', '*': '·', '/': bruch ? '/' : ':', '.': ',', '^': '²', 'Backspace': '⌫', 'Delete': 'leeren', 'ArrowLeft': '◀', 'ArrowRight': '▶' };
    var k = map[e.key] || e.key;
    if (/^[0-9xyab+−·:(),²⌫◀▶\/;|]$/.test(k) || k === 'leeren') {
      e.preventDefault();
      aktivesFeld.taste(k);
    } else if (e.key === 'Enter' && aktivesFeld.onEnter) {
      e.preventDefault();
      aktivesFeld.onEnter();
    }
  });

  TW.eingabe = {
    Feld: Feld,
    Tastatur: Tastatur,
    aktivesFeld: function () { return aktivesFeld; }
  };
})(window.TW);
