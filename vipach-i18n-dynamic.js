(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];
  if (!['hu','en','de'].includes(lang)) {
    try { lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase().split('-')[0]; }
    catch (_) { lang = 'hu'; }
  }
  if (!['en','de'].includes(lang)) return;

  const legacyExact = new Map([
    ['A böngésző helyi tárhelye nem elérhető, ezért az automatikus mentés nem aktív. Kapcsolja ki a privát módot vagy engedélyezze az oldaladatokat.', 'runtime.autosave.unavailable'],
    ['Automatikus mentés aktív ebben a böngészőben. A kitöltés újraindítás után is visszatölthető.', 'runtime.autosave.active'],
    ['A korábbi helyi mentés sérült volt, ezért törölve lett. Az automatikus mentés újraindult.', 'runtime.autosave.corrupt'],
    ['A helyi mentés nem sikerült. A böngésző tárhelye lehet, hogy megtelt vagy tiltva van.', 'runtime.autosave.failed'],
    ['Kezdje az alapadatokkal. A kitöltési állapot most 0%, mert az űrlap még tiszta lappal indul.', 'runtime.progress.zero'],
    ['Kezdje az alapadatokkal és az audit fókuszával. A többi blokk zárva marad, hogy ne legyen ijesztő a folyamat.', 'runtime.progress.low'],
    ['Jó úton halad. A legértékesebb válaszok általában ott születnek, ahol a múlt, a jelen és a cél végre egy mondatba kerül.', 'runtime.progress.mid'],
    ['Már csak a kötelező jogi és elfogadási pontok hiányozhatnak. A 96 órás audit innen tud tisztán elindulni.', 'runtime.progress.high'],
    ['Minden kötelező pont kész. Beküldés után indulhat a 96 órás deep search alapú előkészítés.', 'runtime.progress.complete'],
    ['Kérjük, válasszon legalább egy audit fókuszt: személyes márka, cég/márka, AI-érthetőség vagy piaci cél.', 'runtime.validation.focus'],
    ['Személyes márka fókusz esetén kérjük, adja meg a tulajdonos / ügyvezető nevét.', 'runtime.validation.owner'],
    ['Cég vagy márka fókusz esetén kérjük, adja meg legalább a cég/márka nevét vagy weboldalát.', 'runtime.validation.company'],
    ['Kérjük, erősítse meg, hogy elfogadta az általános szakmai tanácsadási feltételeket.', 'runtime.validation.terms'],
    ['Kérjük, erősítse meg, hogy megértette: ez a felmérés 2 000 EUR szakmai értékű, de csak előzetes írásos visszaigazolás alapján díjmentes; az esetleges későbbi megvalósítás külön ajánlat alapján történik.', 'runtime.validation.commercial'],
    ['Nincs megjeleníthető mező.', 'runtime.fields.none']
  ]);

  const legacyPatterns = [
    { re: /^(\d+)% kész$/, key: 'runtime.progress.percent', value: m => m[1] },
    { re: /^Automatikusan mentve:\s*(.+)$/, key: 'runtime.autosave.saved', value: m => m[1] },
    { re: /^Korábbi helyi mentés visszatöltve:\s*(.+)\. A mezők újraindítás után is megmaradtak\.$/, key: 'runtime.autosave.restored', value: m => m[1] }
  ];

  const keyed = () => window.VIPACH_I18N_KEYS;

  const translate = value => {
    if (!value || typeof value !== 'string') return value;
    const api = keyed();
    if (!api || typeof api.get !== 'function') return value;

    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    const clean = value.trim();

    const exactKey = legacyExact.get(clean);
    if (exactKey) return leading + api.get(exactKey, lang) + trailing;

    for (const item of legacyPatterns) {
      const match = clean.match(item.re);
      if (match) return leading + api.format(item.key, { value: item.value(match) }, lang) + trailing;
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