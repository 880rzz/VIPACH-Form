(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];
  if (!['hu','en','de'].includes(lang)) {
    try { lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase().split('-')[0]; }
    catch (_) { lang = 'hu'; }
  }
  if (!['en','de'].includes(lang)) return;

  const idx = lang === 'en' ? 0 : 1;
  const exact = new Map(Object.entries({
    'A böngésző helyi tárhelye nem elérhető, ezért az automatikus mentés nem aktív. Kapcsolja ki a privát módot vagy engedélyezze az oldaladatokat.': [
      'Local browser storage is unavailable, so autosave is not active. Disable private browsing or allow site data to use autosave.',
      'Der lokale Browserspeicher ist nicht verfügbar; die automatische Speicherung ist daher nicht aktiv. Deaktivieren Sie den privaten Modus oder erlauben Sie Websitedaten.'
    ],
    'Automatikus mentés aktív ebben a böngészőben. A kitöltés újraindítás után is visszatölthető.': [
      'Autosave is active in this browser. Your entries can be restored after restarting the browser.',
      'Die automatische Speicherung ist in diesem Browser aktiv. Ihre Eingaben können auch nach einem Neustart wiederhergestellt werden.'
    ],
    'A korábbi helyi mentés sérült volt, ezért törölve lett. Az automatikus mentés újraindult.': [
      'The previous local draft was corrupted and has been removed. Autosave has restarted.',
      'Der vorherige lokale Entwurf war beschädigt und wurde gelöscht. Die automatische Speicherung wurde neu gestartet.'
    ],
    'A helyi mentés nem sikerült. A böngésző tárhelye lehet, hogy megtelt vagy tiltva van.': [
      'The local draft could not be saved. Browser storage may be full or blocked.',
      'Der lokale Entwurf konnte nicht gespeichert werden. Der Browserspeicher ist möglicherweise voll oder blockiert.'
    ],
    'Kezdje az alapadatokkal. A kitöltési állapot most 0%, mert az űrlap még tiszta lappal indul.': [
      'Start with the basic information. Completion is currently 0% because the form is still empty.',
      'Beginnen Sie mit den Grunddaten. Der Ausfüllstatus liegt derzeit bei 0 %, da das Formular noch leer ist.'
    ],
    'Kezdje az alapadatokkal és az audit fókuszával. A többi blokk zárva marad, hogy ne legyen ijesztő a folyamat.': [
      'Start with the basic information and audit focus. The remaining sections stay collapsed to keep the process manageable.',
      'Beginnen Sie mit den Grunddaten und dem Audit-Schwerpunkt. Die übrigen Bereiche bleiben zunächst geschlossen, damit der Prozess übersichtlich bleibt.'
    ],
    'Jó úton halad. A legértékesebb válaszok általában ott születnek, ahol a múlt, a jelen és a cél végre egy mondatba kerül.': [
      'You are making good progress. The most valuable answers usually emerge where past, present and objective finally connect.',
      'Sie kommen gut voran. Die wertvollsten Antworten entstehen meist dort, wo Vergangenheit, Gegenwart und Zielbild zusammenfinden.'
    ],
    'Már csak a kötelező jogi és elfogadási pontok hiányozhatnak. A 96 órás audit innen tud tisztán elindulni.': [
      'Only the mandatory legal and acknowledgement items may still be missing. From here, the 96-hour audit can begin on a clear basis.',
      'Möglicherweise fehlen nur noch die verpflichtenden rechtlichen Bestätigungen. Von hier aus kann das 96-Stunden-Audit auf einer klaren Grundlage starten.'
    ],
    'Minden kötelező pont kész. Beküldés után indulhat a 96 órás deep search alapú előkészítés.': [
      'All mandatory items are complete. After submission, the 96-hour deep-search preparation can begin.',
      'Alle Pflichtangaben sind vollständig. Nach dem Absenden kann die 96-stündige Deep-Search-Vorbereitung beginnen.'
    ],
    'Kérjük, válasszon legalább egy audit fókuszt: személyes márka, cég/márka, AI-érthetőség vagy piaci cél.': [
      'Please select at least one audit focus: personal brand, company/brand, AI readiness or market objective.',
      'Bitte wählen Sie mindestens einen Audit-Schwerpunkt: Personenmarke, Unternehmen/Marke, KI-Verständlichkeit oder Marktziel.'
    ],
    'Személyes márka fókusz esetén kérjük, adja meg a tulajdonos / ügyvezető nevét.': [
      'For a personal-brand focus, please enter the name of the owner or managing director.',
      'Bei Schwerpunkt Personenmarke geben Sie bitte den Namen des Eigentümers bzw. Geschäftsführers an.'
    ],
    'Cég vagy márka fókusz esetén kérjük, adja meg legalább a cég/márka nevét vagy weboldalát.': [
      'For a company or brand focus, please provide at least the company/brand name or website.',
      'Bei Schwerpunkt Unternehmen oder Marke geben Sie bitte mindestens den Unternehmens-/Markennamen oder die Website an.'
    ],
    'Kérjük, erősítse meg, hogy elfogadta az általános szakmai tanácsadási feltételeket.': [
      'Please confirm that you accept the general professional consulting terms.',
      'Bitte bestätigen Sie, dass Sie die allgemeinen Bedingungen für professionelle Beratungsleistungen akzeptieren.'
    ],
    'Kérjük, erősítse meg, hogy megértette: ez a felmérés 2 000 EUR szakmai értékű, de csak előzetes írásos visszaigazolás alapján díjmentes; az esetleges későbbi megvalósítás külön ajánlat alapján történik.': [
      'Please confirm that you understand: this assessment has a professional value of EUR 2,000 but is free of charge only with prior written confirmation; any subsequent implementation is subject to a separate proposal.',
      'Bitte bestätigen Sie, dass Sie verstanden haben: Diese Analyse hat einen fachlichen Wert von 2.000 EUR, ist jedoch nur nach vorheriger schriftlicher Bestätigung kostenfrei; eine spätere Umsetzung erfolgt auf Basis eines separaten Angebots.'
    ],
    'Nincs megjeleníthető mező.': [
      'No fields to display.',
      'Keine anzeigbaren Felder.'
    ]
  }));

  const patterns = [
    {
      re: /^(\d+)% kész$/,
      en: m => `${m[1]}% complete`,
      de: m => `${m[1]} % abgeschlossen`
    },
    {
      re: /^Automatikusan mentve:\s*(.+)$/,
      en: m => `Automatically saved: ${m[1]}`,
      de: m => `Automatisch gespeichert: ${m[1]}`
    },
    {
      re: /^Korábbi helyi mentés visszatöltve:\s*(.+)\. A mezők újraindítás után is megmaradtak\.$/,
      en: m => `Previous local draft restored: ${m[1]}. Your entries remain available after restarting the browser.`,
      de: m => `Vorheriger lokaler Entwurf wiederhergestellt: ${m[1]}. Ihre Eingaben bleiben auch nach einem Neustart verfügbar.`
    }
  ];

  const translate = value => {
    if (!value || typeof value !== 'string') return value;
    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    const clean = value.trim();
    const pair = exact.get(clean);
    if (pair) return leading + pair[idx] + trailing;
    for (const item of patterns) {
      const match = clean.match(item.re);
      if (match) return leading + (lang === 'en' ? item.en(match) : item.de(match)) + trailing;
    }
    return value;
  };

  const translateText = node => {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(parent.tagName)) return;
    const next = translate(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  };

  const run = root => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) return translateText(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateText);
  };

  const start = () => {
    run(document.body);
    const observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        if (m.type === 'characterData') translateText(m.target);
        m.addedNodes.forEach(run);
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();