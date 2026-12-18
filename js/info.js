/* Info-Knopf „ⓘ Info“ unten auf jeder Seite + Pop-up (siehe CLAUDE.md, Abschnitt „Lizenz und Info“).
   Einbinden: <script src="js/info.js"></script> – der Rest passiert automatisch. */
(function () {
  'use strict';
  var TW = window.TW = window.TW || {};

  function einbauen() {
    if (document.getElementById('info-dialog')) return;

    // Fußzeile nutzen oder anlegen
    var fuss = document.querySelector('footer.fusszeile');
    if (!fuss) {
      fuss = document.createElement('footer');
      fuss.className = 'fusszeile';
      document.body.appendChild(fuss);
    }
    var knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.className = 'info-knopf';
    knopf.textContent = 'ⓘ Info';
    knopf.setAttribute('aria-haspopup', 'dialog');
    fuss.appendChild(knopf);

    // Pop-up im Stil der übrigen Overlays
    var dlg = document.createElement('div');
    dlg.id = 'info-dialog';
    dlg.className = 'overlay';
    dlg.hidden = true;
    dlg.innerHTML =
      '<div class="overlay-fenster info-fenster" role="dialog" aria-modal="true" aria-labelledby="info-titel">' +
        '<div class="overlay-kopf">' +
          '<strong id="info-titel">Terme-Werkstatt Klasse 8</strong>' +
          '<button type="button" class="knopf sekundaer info-schliessen" aria-label="Schließen">✕</button>' +
        '</div>' +
        '<p>Inken Heinz unter Mitarbeit von Claude (Anthropic), 2026.<br>Alle Rechte vorbehalten.</p>' +
      '</div>';
    document.body.appendChild(dlg);

    function oeffnen() {
      dlg.hidden = false;
      document.body.classList.add('overlay-offen');
      dlg.querySelector('.info-schliessen').focus();
    }
    function schliessen() {
      if (dlg.hidden) return;
      dlg.hidden = true;
      // Sperre nur lösen, wenn kein anderes Overlay mehr offen ist
      var offen = Array.prototype.some.call(document.querySelectorAll('.overlay'), function (o) { return !o.hidden; });
      if (!offen) document.body.classList.remove('overlay-offen');
      knopf.focus();
    }
    knopf.addEventListener('click', oeffnen);
    dlg.querySelector('.info-schliessen').addEventListener('click', schliessen);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) schliessen(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliessen(); });

    TW.info = { oeffnen: oeffnen, schliessen: schliessen };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', einbauen);
  else einbauen();
})();
