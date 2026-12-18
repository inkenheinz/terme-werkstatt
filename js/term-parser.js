/* Terme-Werkstatt – kleiner Term-Parser: Einlesen, Auswerten, Gleichwertigkeit, „vereinfacht?“ und Darstellung. */
(function (TW) {
  'use strict';

  var VARIABLEN = 'xyab';
  var HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';   // Index = Ziffer

  function Fehler(text) { this.text = text; }

  /* ---------- Tokenizer ---------- */
  function tokenize(src) {
    var s = String(src)
      .replace(/[−–—]/g, '-')
      .replace(/[·⋅×*]/g, '*')
      .replace(/[:÷]/g, '/')
      .replace(/\s+/g, '');
    var tokens = [];
    var i = 0;
    while (i < s.length) {
      var c = s[i];
      if (/[0-9,.]/.test(c)) {
        var j = i;
        while (j < s.length && /[0-9,.]/.test(s[j])) j++;
        var roh = s.slice(i, j).replace(',', '.');
        if (!/^(\d+\.?\d*|\.\d+)$/.test(roh)) throw new Fehler('Die Zahl „' + s.slice(i, j) + '“ kann ich nicht lesen.');
        tokens.push({ t: 'num', v: parseFloat(roh) });
        i = j;
      } else if (VARIABLEN.indexOf(c) >= 0) {
        tokens.push({ t: 'var', n: c }); i++;
      } else if ('+-*/'.indexOf(c) >= 0) {
        tokens.push({ t: 'op', o: c }); i++;
      } else if (c === '(') { tokens.push({ t: '(' }); i++; }
      else if (c === ')') { tokens.push({ t: ')' }); i++; }
      else if (HOCH.indexOf(c) >= 0) {
        // hochgestellte Ziffern (², ³, ⁴ …) bilden zusammen einen Exponenten
        var k = i, ziffern = '';
        while (k < s.length && HOCH.indexOf(s[k]) >= 0) { ziffern += HOCH.indexOf(s[k]); k++; }
        tokens.push({ t: 'sq', v: parseInt(ziffern, 10) });
        i = k;
      }
      else if (c === '^') { tokens.push({ t: '^' }); i++; }
      else if (c === '|') { tokens.push({ t: '|' }); i++; }   // Betragsstrich (ab M9)
      else throw new Fehler('Das Zeichen „' + c + '“ ist hier nicht erlaubt.');
    }
    return tokens;
  }

  /* ---------- Parser (rekursiver Abstieg) ---------- */
  function parse(src) {
    var tokens = tokenize(src);
    if (tokens.length === 0) throw new Fehler('Gib zuerst einen Term ein.');
    var pos = 0;
    var betragTiefe = 0;   // Betragsstriche (ab M9): innerhalb von |…| schließt ein „|“ den Betrag
    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }
    function istOp(tok, o) { return tok && tok.t === 'op' && tok.o === o; }

    function expr() {
      var links = term();
      while (istOp(peek(), '+') || istOp(peek(), '-')) {
        var o = next().o;
        var rechts = term();
        links = { t: o === '+' ? 'add' : 'sub', a: links, b: rechts };
      }
      return links;
    }
    function term() {
      var links = unary();
      for (;;) {
        var tok = peek();
        if (istOp(tok, '*') || istOp(tok, '/')) {
          next();
          var r = unary();
          links = { t: tok.o === '*' ? 'mul' : 'div', a: links, b: r };
        } else if (tok && (tok.t === 'num' || tok.t === 'var' || tok.t === '(' || (tok.t === '|' && betragTiefe === 0))) {
          links = { t: 'mul', a: links, b: power(), impl: true };
        } else break;
      }
      return links;
    }
    function unary() {
      var tok = peek();
      if (istOp(tok, '-')) { next(); return { t: 'neg', a: unary() }; }
      if (istOp(tok, '+')) { next(); return { t: 'pos', a: unary() }; }
      return power();
    }
    function power() {
      var basis = primary();
      for (;;) {
        var tok = peek();
        if (tok && tok.t === 'sq') { next(); basis = { t: 'pow', a: basis, b: { t: 'num', v: tok.v } }; }
        else if (tok && tok.t === '^') {
          next();
          var e = peek();
          if (!e || e.t !== 'num') throw new Fehler('Nach ^ muss eine Zahl stehen.');
          next();
          basis = { t: 'pow', a: basis, b: { t: 'num', v: e.v } };
        } else break;
      }
      return basis;
    }
    function primary() {
      var tok = next();
      if (!tok) throw new Fehler('Der Term hört zu früh auf.');
      if (tok.t === 'num') return { t: 'num', v: tok.v };
      if (tok.t === 'var') return { t: 'var', n: tok.n };
      if (tok.t === '(') {
        if (peek() && peek().t === ')') throw new Fehler('Die Klammer ist leer.');
        var inhalt = expr();
        if (!peek() || peek().t !== ')') throw new Fehler('Eine Klammer ist nicht geschlossen.');
        next();
        return { t: 'paren', a: inhalt };
      }
      if (tok.t === '|') {
        if (peek() && peek().t === '|') throw new Fehler('Zwischen den Betragsstrichen fehlt etwas.');
        betragTiefe++;
        var innen = expr();
        betragTiefe--;
        if (!peek() || peek().t !== '|') throw new Fehler('Ein Betragsstrich fehlt.');
        next();
        return { t: 'abs', a: innen };
      }
      if (tok.t === ')') throw new Fehler('Hier steht eine Klammer zu viel.');
      if (tok.t === 'sq' || tok.t === '^') throw new Fehler('Der Exponent steht an der falschen Stelle.');
      throw new Fehler('Zwei Rechenzeichen stehen direkt hintereinander.');
    }

    var baum = expr();
    if (pos < tokens.length) {
      throw new Fehler(tokens[pos].t === ')' ? 'Hier steht eine Klammer zu viel.' : 'Der Term ist nicht vollständig.');
    }
    return baum;
  }

  /* ---------- Auswerten ---------- */
  function evaluate(n, env) {
    switch (n.t) {
      case 'num': return n.v;
      case 'var': return env[n.n];
      case 'paren': case 'pos': return evaluate(n.a, env);
      case 'neg': return -evaluate(n.a, env);
      case 'abs': return Math.abs(evaluate(n.a, env));
      case 'add': return evaluate(n.a, env) + evaluate(n.b, env);
      case 'sub': return evaluate(n.a, env) - evaluate(n.b, env);
      case 'mul': return evaluate(n.a, env) * evaluate(n.b, env);
      case 'div': return evaluate(n.a, env) / evaluate(n.b, env);
      case 'pow': return Math.pow(evaluate(n.a, env), evaluate(n.b, env));
    }
    return NaN;
  }

  function variablen(n, menge) {
    menge = menge || {};
    if (n.t === 'var') menge[n.n] = true;
    if (n.a) variablen(n.a, menge);
    if (n.b) variablen(n.b, menge);
    return menge;
  }

  function fastGleich(u, v) {
    return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(u), Math.abs(v));
  }

  /* Gleichwertigkeit durch Einsetzen mehrerer Zufallswerte. */
  function gleichwertig(a, b) {
    var ta = typeof a === 'string' ? parse(a) : a;
    var tb = typeof b === 'string' ? parse(b) : b;
    var vars = Object.keys(Object.assign(variablen(ta), variablen(tb)));
    var gueltig = 0;
    for (var versuch = 0; versuch < 12 && gueltig < 6; versuch++) {
      var env = {};
      vars.forEach(function (v) { env[v] = Math.round((Math.random() * 14 - 7) * 1000) / 1000 || 1.234; });
      var u = evaluate(ta, env), w = evaluate(tb, env);
      if (!isFinite(u) || !isFinite(w)) continue;
      if (!fastGleich(u, w)) return false;
      gueltig++;
    }
    return gueltig >= 3;
  }

  /* ---------- „Vereinfacht?“ ---------- */
  // Liefert die Summanden (mit Vorzeichen) der obersten Ebene.
  function summanden(n, vz, liste) {
    if (n.t === 'add') { summanden(n.a, vz, liste); summanden(n.b, vz, liste); }
    else if (n.t === 'sub') { summanden(n.a, vz, liste); summanden(n.b, -vz, liste); }
    else if (n.t === 'neg') summanden(n.a, -vz, liste);
    else if (n.t === 'pos') summanden(n.a, vz, liste);
    else liste.push({ vz: vz, knoten: n });
    return liste;
  }

  // Zerlegt ein Produkt in Faktoren; null, wenn es kein einfaches Glied ist.
  function faktoren(n, liste) {
    if (n.t === 'mul') return faktoren(n.a, liste) && faktoren(n.b, liste);
    if (n.t === 'neg') { liste.push({ t: 'vz' }); return faktoren(n.a, liste); }   // −3b wird als (−3)·b gelesen
    if (n.t === 'num' || n.t === 'var') { liste.push(n); return true; }
    if (n.t === 'pow' && n.a.t === 'var' && n.b.t === 'num') { liste.push(n); return true; }
    return false;
  }

  function istVereinfacht(baum) {
    var hatKlammer = false;
    (function suche(n) {
      if (n.t === 'paren' || n.t === 'div' || n.t === 'abs') hatKlammer = true;
      if (n.a) suche(n.a);
      if (n.b) suche(n.b);
    })(baum);
    if (hatKlammer) return false;

    var gesehen = {};
    var teile = summanden(baum, 1, []);
    for (var i = 0; i < teile.length; i++) {
      var fs = [];
      if (!faktoren(teile[i].knoten, fs)) return false;
      var zahlen = 0, koeff = 1, potenzen = {};
      for (var k = 0; k < fs.length; k++) {
        var f = fs[k];
        if (f.t === 'vz') koeff = -koeff;
        else if (f.t === 'num') { zahlen++; koeff *= f.v; }
        else {
          var name = f.t === 'var' ? f.n : f.a.n;
          if (potenzen[name]) return false;          // z. B. x · x
          potenzen[name] = f.t === 'var' ? 1 : f.b.v;
        }
      }
      if (zahlen > 1) return false;                 // z. B. 2 · 3x
      if (koeff === 0) return false;                // z. B. 0x
      var schluessel = Object.keys(potenzen).sort().map(function (v) { return v + potenzen[v]; }).join('') || 'konst';
      if (gesehen[schluessel]) return false;        // gleichartige Glieder doppelt
      gesehen[schluessel] = true;
    }
    return true;
  }

  /* ---------- Ausklammern: „als Produkt geschrieben?“ und „größter gemeinsamer Faktor?“ ---------- */
  function ggT(a, b) { while (b) { var h = a % b; a = b; b = h; } return a; }

  // Glied als { k: Koeffizient, p: { x: Exponent, … } }; null, wenn es kein einfaches Glied ist.
  function monom(n) {
    var fs = [];
    if (!faktoren(n, fs)) return null;
    var m = { k: 1, p: {} };
    fs.forEach(function (f) {
      if (f.t === 'vz') m.k = -m.k;
      else if (f.t === 'num') m.k *= f.v;
      else { var name = f.t === 'var' ? f.n : f.a.n; m.p[name] = (m.p[name] || 0) + (f.t === 'var' ? 1 : f.b.v); }
    });
    return m;
  }

  /* Liefert { produkt, sauber, gemeinsam }:
     produkt   – zuletzt wird multipliziert, und mindestens ein Faktor ist eine Klammer mit einer Summe;
     sauber    – vor der Klammer höchstens eine Zahl und jede Variable höchstens einmal, in der Klammer vereinfacht;
     gemeinsam – in einer Klammer steckt in allen Summanden noch ein gemeinsamer Faktor (Zahl > 1 oder Variable). */
  // Quadrat (oder höhere Potenz) einer Klammer mit Summe, z. B. (x + 5)² – zählt als Produkt (ab M4)
  function klammerPotenz(k) {
    return k.t === 'pow' && k.b.t === 'num' && Number.isInteger(k.b.v) && k.b.v >= 2 &&
      k.a.t === 'paren' && summanden(k.a.a, 1, []).length > 1;
  }

  function ausklammerInfo(baum) {
    var n = baum;
    while (n.t === 'neg' || n.t === 'pos' || (n.t === 'paren' && summanden(n.a, 1, []).length === 1)) n = n.a;
    if (n.t !== 'mul' && !klammerPotenz(n)) return { produkt: false };
    var klammern = [], aussen = [];
    (function zerlege(k) {
      if (k.t === 'mul') { zerlege(k.a); zerlege(k.b); }
      else if (k.t === 'neg' || k.t === 'pos') zerlege(k.a);
      else if (klammerPotenz(k)) klammern.push(k.a.a);
      else if (k.t === 'paren') { if (summanden(k.a, 1, []).length > 1) klammern.push(k.a); else zerlege(k.a); }
      else aussen.push(k);
    })(n);
    if (!klammern.length) return { produkt: false };
    var sauber = true, zahlen = 0, vars = {};
    aussen.forEach(function (f) {
      if (f.t === 'num') zahlen++;
      else if (f.t === 'var' || (f.t === 'pow' && f.a.t === 'var' && f.b.t === 'num')) {
        var name = f.t === 'var' ? f.n : f.a.n;
        if (vars[name]) sauber = false;
        vars[name] = true;
      } else sauber = false;
    });
    if (zahlen > 1) sauber = false;
    var gemeinsam = false;
    klammern.forEach(function (innen) {
      if (!istVereinfacht(innen)) { sauber = false; return; }
      var ms = summanden(innen, 1, []).map(function (s) { var m = monom(s.knoten); if (m) m.k *= s.vz; return m; });
      if (ms.some(function (m) { return !m; })) { sauber = false; return; }
      if (ms.every(function (m) { return Number.isInteger(m.k); })) {
        var g = ms.reduce(function (g, m) { return ggT(g, Math.abs(m.k)); }, 0);
        if (g > 1) gemeinsam = true;
      }
      Object.keys(ms[0].p).forEach(function (v) {
        if (ms.every(function (m) { return m.p[v]; })) gemeinsam = true;
      });
    });
    return { produkt: true, sauber: sauber, gemeinsam: gemeinsam };
  }

  /* ---------- Darstellung ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* Brüche a/b und (Term)/(Term) (ab M8) für die Anzeige markieren: \u0001 Zähler \u0002 Nenner \u0003.
     Ein Operand ist eine Klammer (die Klammer selbst entfällt, der Bruchstrich ersetzt sie) oder eine Folge aus
     Ziffern, Komma, Buchstaben und Exponenten (z. B. 12, 2x, x²). */
  function istOperandZeichen(c) { return /[0-9a-z,.]/i.test(c) || HOCH.indexOf(c) >= 0; }
  function brueche(s) {
    var ab = 0, i;
    while ((i = s.indexOf('/', ab)) >= 0) {
      var von, zaehler, bis, nenner, k, t;
      if (s[i - 1] === ')') {
        for (k = i - 1, t = 0; k >= 0; k--) { if (s[k] === ')') t++; if (s[k] === '(') t--; if (t === 0) break; }
        von = k; zaehler = k >= 0 ? s.slice(k + 1, i - 1) : '';
      } else {
        for (k = i - 1; k >= 0 && istOperandZeichen(s[k]); k--);
        von = k + 1; zaehler = s.slice(von, i);
      }
      if (s[i + 1] === '(') {
        for (k = i + 1, t = 0; k < s.length; k++) { if (s[k] === '(') t++; if (s[k] === ')') t--; if (t === 0) break; }
        bis = k + 1; nenner = k < s.length ? s.slice(i + 2, k) : '';
      } else {
        for (k = i + 1; k < s.length && istOperandZeichen(s[k]); k++);
        bis = k; nenner = s.slice(i + 1, k);
      }
      if (!zaehler || !nenner || von < 0) { ab = i + 1; continue; }
      var neu = '\u0001' + zaehler + '\u0002' + nenner + '\u0003';
      s = s.slice(0, von) + neu + s.slice(bis);
      ab = von;
    }
    return s;
  }

  // Formatiert einen Term (auch mit „=“) als HTML: Malpunkt, echtes Minus, Exponent, kursive Variablen.
  function termHTML(src) {
    var s = String(src).replace(/\*/g, '·').replace(/-/g, '−').replace(/\s+/g, '');
    // Brüche wie a/2, 24/x, 5/(x + 2), (x + 1)/(x − 1) mit Bruchstrich (ab M8)
    s = brueche(s);
    var out = '';
    var vorher = '';   // letztes sichtbares Zeichen (für Vorzeichen-Erkennung)
    /* Zwei Rechenzeichen nebeneinander (z. B. „: −0,5“, „3 · −2“) werden nicht angezeigt: Ein Vorzeichen direkt hinter
       + − · : bekommt automatisch eine Klammer, die vor dem nächsten Rechenzeichen (auf derselben Klammerebene) schließt. */
    var tiefe = 0, auto = [], betrag = 0;
    function autoZu() { while (auto.length && auto[auto.length - 1] === tiefe) { out += ')'; auto.pop(); } }
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '\u0001') { out += '<span class="bruch"><span>'; vorher = ''; continue; }
      if (c === '\u0002') { autoZu(); out += '</span><span>'; vorher = ''; continue; }
      if (c === '\u0003') { autoZu(); out += '</span></span>'; vorher = '1'; continue; }
      // Definitionsmenge (ab M8): D = ℝ \ {0; −2}
      if (c === ';') { autoZu(); out += '; '; vorher = c; continue; }
      if (c === '\\') { out += ' \\ '; vorher = '('; continue; }
      if (c === '+' || c === '−' || c === '·' || c === ':' || c === '=') {
        var vorzeichen = (c === '−' || c === '+') && (vorher === '' || vorher === '(' || vorher === '{' || /[+−·:=<>≤≥;]/.test(vorher));
        if (vorzeichen && /[+−·:]/.test(vorher)) { out += '(' + c; auto.push(tiefe); vorher = c; continue; }
        if (!vorzeichen) autoZu();
        if (c === '=') out += ' = ';
        else out += vorzeichen ? c : ' ' + c + ' ';
        vorher = c;
        continue;
      }
      if (c === ')') { autoZu(); tiefe--; }
      if (c === '(') tiefe++;
      if (c === '<' || c === '>' || c === '≤' || c === '≥' || c === '}' || c === '↻') autoZu();
      /* „|“ (ab M9): Betragsstrich, wenn er am Anfang, nach einem Rechen- oder Relationszeichen bzw. „(“ steht (öffnet)
         oder einen offenen Betrag schließt; sonst Trennstrich wie in S(2 | 3) und {x | x < 4}. */
      if (c === '|') {
        // 2|x + 3| (Malpunkt weggelassen): öffnet, wenn noch ein schließender Strich folgt
        var oeffnet = vorher === '' || /[(+−·:=<>≤≥;]/.test(vorher) || (betrag === 0 && s.indexOf('|', i + 1) >= 0);
        if (oeffnet) { out += '|'; betrag++; tiefe++; vorher = '('; continue; }
        if (betrag > 0) { autoZu(); tiefe--; betrag--; out += '|'; vorher = ')'; continue; }
        autoZu(); out += ' | '; vorher = '('; continue;
      }
      if (c === '{' && s[i + 1] === '}') { out += '{ }'; i++; vorher = '}'; continue; }   // leere Menge (ab M5)
      if (c === '<' || c === '>' || c === '≤' || c === '≥') { out += ' ' + esc(c) + ' '; vorher = c; continue; }   // z. B. b < a, x ≥ 2 (ab M7)
      if (c === '↻') { out += ' <span class="umkehr">↻</span>'; vorher = c; continue; }   // Zeichen umkehren (ab M7)
      if (HOCH.indexOf(c) >= 0) {
        var hz = '';
        while (i < s.length && HOCH.indexOf(s[i]) >= 0) { hz += HOCH.indexOf(s[i]); i++; }
        i--;
        out += '<sup>' + hz + '</sup>';
      }
      else if (c === '^') {
        var m = /^\^(\d+)/.exec(s.slice(i));
        if (m) { out += '<sup>' + m[1] + '</sup>'; i += m[0].length - 1; }
        else out += '^';
      }
      else if (c === 'L' || c === 'D') out += c;   // Lösungsmenge L (ab M5) und Definitionsmenge D (ab M8) stehen aufrecht
      else if (/[a-zäöüß]/i.test(c)) out += '<i>' + esc(c) + '</i>';
      else out += esc(c === '.' ? ',' : c);
      vorher = c;
    }
    while (auto.length) { out += ')'; auto.pop(); }
    return out;
  }

  // Text mit Termen in Backticks: `3x − 5` wird als Term gesetzt, der Rest normal.
  // **fett** wird hervorgehoben (nur im Text, nicht in Termen).
  function textHTML(text) {
    return String(text).split('`').map(function (teil, i) {
      return i % 2 ? '<span class="term">' + termHTML(teil) + '</span>' : esc(teil).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    }).join('');
  }

  // Zwei Rechenzeichen nebeneinander (z. B. 3 · −2, x + −4) sind bei Eingaben nicht erlaubt: Klammer verlangen.
  var KLAMMER_TEXT = 'Zwei Rechenzeichen dürfen nicht nebeneinander stehen. Setze eine Klammer, z. B. 3 · (−2).';
  function zweiZeichen(src) {
    return /[+\-*\/][+\-]/.test(String(src).replace(/[−–—]/g, '-').replace(/[·⋅×*]/g, '*').replace(/[:÷]/g, '/').replace(/\s+/g, ''));
  }

  function parseSicher(src) {
    if (zweiZeichen(src)) return { fehler: KLAMMER_TEXT };
    try { return { baum: parse(src) }; }
    catch (e) {
      if (e instanceof Fehler) return { fehler: e.text };
      throw e;
    }
  }

  TW.term = {
    parse: parse,
    parseSicher: parseSicher,
    evaluate: evaluate,
    variablen: function (baum) { return Object.keys(variablen(baum)); },
    gleichwertig: gleichwertig,
    istVereinfacht: istVereinfacht,
    // Anzahl der Summanden auf oberster Ebene, z. B. x² + 4x + 2x + 8 → 4 (ab M3: „Summe aller Teilflächen“)
    summandenAnzahl: function (baum) { return summanden(baum, 1, []).length; },
    ausklammerInfo: ausklammerInfo,
    termHTML: termHTML,
    textHTML: textHTML,
    esc: esc,
    Fehler: Fehler
  };
})(window.TW);
