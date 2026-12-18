/* Terme-Werkstatt – zentrale Konstanten. Hier lassen sich Module, Freigaben, XP und Medaillen anpassen. */
var TW = window.TW || {};
window.TW = TW;

TW.config = {
  // Version 2: XP je Teilaufgabe (ältere Teststände mit Version 1 werden verworfen)
  VERSION: 2,
  CODE_PRAEFIX: 'TW2',
  SPEICHER_SCHLUESSEL: 'tw2_state',
  LEHRKRAFT_SCHLUESSEL: 'tw2_lehrkraft',

  // Module mit Inhalt (für Karte und Auswertung). Weitere Module hier ergänzen.
  FREIGEGEBEN: ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9'],

  // voraussetzungen: Module, die auf Stufe 2 abgeschlossen sein müssen, bevor das Modul freigeschaltet wird.
  MODULE: [
    { id: 'M0', titel: 'Terme und Variablen', strang: 'terme', voraussetzungen: [] },
    { id: 'M1', titel: 'Zusammenfassen, Klammern bei + und −', strang: 'terme', voraussetzungen: ['M0'] },
    { id: 'M2', titel: 'Multiplizieren, Ausmultiplizieren, Ausklammern', strang: 'terme', voraussetzungen: ['M1'] },
    { id: 'M3', titel: 'Multiplizieren von Summen', strang: 'terme', voraussetzungen: ['M2'] },
    { id: 'M4', titel: 'Binomische Formeln', strang: 'terme', voraussetzungen: ['M3'] },
    { id: 'M5', titel: 'Lineare Gleichungen', strang: 'gleichungen', voraussetzungen: ['M0', 'M1', 'M2'] },
    { id: 'M6', titel: 'Textaufgaben und Schnittpunkte', strang: 'gleichungen', voraussetzungen: ['M5'] },
    { id: 'M7', titel: 'Lineare Ungleichungen', strang: 'gleichungen', voraussetzungen: ['M5'] },
    { id: 'M8', titel: 'Bruchgleichungen', strang: 'gleichungen', voraussetzungen: ['M5'] },
    { id: 'M9', titel: 'Betragsgleichungen', strang: 'gleichungen', voraussetzungen: ['M5'] }
  ],

  CHECKPOINTS: [
    { id: 'A', module: ['M0', 'M1', 'M2', 'M3'] },
    { id: 'B', module: ['M4', 'M5', 'M6'] },
    { id: 'C', module: ['M7', 'M8', 'M9'] }
  ],

  XP: { 1: 5, 2: 5, 3: 10 },  // XP je Teilaufgabe. Regel: Stufe 3 gesamt > Stufe 1 gesamt (in jedem Modul).
  // Medaillen auf der Übersicht, je Stufe: ab diesem Anteil aller XP der Stufe (über alle freigegebenen Module)
  MEDAILLEN: [
    { id: 'bronze', name: 'Bronze', anteil: 0.25 },
    { id: 'silber', name: 'Silber', anteil: 0.5 },
    { id: 'gold',   name: 'Gold',   anteil: 0.75 },
    { id: 'platin', name: 'Platin', anteil: 1 }
  ],
  TIPP_KOSTEN_STUFE3: 1,     // je Tipp in Stufe 3, abgezogen von den XP der Aufgabe (nie unter 0)
  MAX_TIPPS_STUFE3: 2,        // je Aufgabe
  FEHL_HINWEIS: 2,      // ab so vielen Fehlversuchen (je Teilaufgabe): Hinweis auf Tipp/Wissensspeicher
  FEHL_LOESUNG: 3,      // ab so vielen Fehlversuchen (je Teilaufgabe): „Lösung ansehen“
  FEHL_BAUSTELLE: 2,    // ab so vielen Fehlversuchen (je Aufgabe) erscheint sie in den „Offenen Baustellen“

  BAUSTEINE: ['Sprache', 'Einsetzen', 'Umformen', 'Situation', 'Prüfen']   // ab M1 „Umformen“ statt „Einsetzen“
};

TW.modules = TW.modules || [];
