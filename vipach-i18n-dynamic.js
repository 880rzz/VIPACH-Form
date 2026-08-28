(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];
  if (!['hu','en','de'].includes(lang)) {
    try { lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase().split('-')[0]; }
    catch (_) { lang = 'hu'; }
  }

  /*
   * Shared multilingual typography guard.
   * Display text only: form values, field names, action URLs, page_language and
   * backend contracts are intentionally left untouched.
   */
  const NBSP = '\u00A0';
  const excludedTypographyTags = new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','INPUT','SELECT','OPTION','CODE','PRE']);

  const normalizeTypography = value => {
    if (!value || typeof value !== 'string') return value;
    let next = value;

    // Keep grouped amounts together: "2 000 EUR", "2.000 EUR", "2 000 HUF".
    next = next.replace(/\b(\d{1,3}(?:[ .]\d{3})+)[ \t]+(EUR|HUF|Ft)\b/g, (_, amount, currency) =>
      amount.replace(/[ .]/g, NBSP) + NBSP + currency
    );

    // Keep ordinary number + currency combinations together as well.
    next = next.replace(/\b(\d+(?:[.,]\d+)?)[ \t]+(EUR|HUF|Ft)\b/g, `$1${NBSP}$2`);
    next = next.replace(/(\d+(?:[.,]\d+)?)[ \t]*(€)/g, `$1${NBSP}$2`);

    // Keep numbers attached to short time/quantity units in all three languages.
    next = next.replace(
      /\b(\d+(?:[.,]\d+)?)[ \t]+(órás?|nap(?:os|ig)?|hét|hetes|hónap(?:os)?|év(?:es)?|hours?|hour|days?|day|weeks?|week|months?|month|years?|year|Stunden?|Stunde|Tage?|Tag|Wochen?|Woche|Monate?|Monat|Jahre?|Jahr)\b/gi,
      `$1${NBSP}$2`
    );

    // Never allow a percent sign to detach from its number.
    next = next.replace(/(\d+(?:[.,]\d+)?)[ \t]*%/g, '$1%');

    return next;
  };

  const normalizeTypographyNode = node => {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || excludedTypographyTags.has(parent.tagName)) return;
    const next = normalizeTypography(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  };

  const normalizeTypographyTree = root => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) return normalizeTypographyNode(root);
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(normalizeTypographyNode);
  };

  const installTypographyStyles = () => {
    if (document.getElementById('vipach-typography-guard')) return;
    const style = document.createElement('style');
    style.id = 'vipach-typography-guard';
    style.textContent = `
      h1, h2, h3, h4, summary, .field-label, .form-group label,
      .price-badge, .price-decision, .progress-meta, .eyebrow {
        word-break: normal;
        overflow-wrap: normal;
        hyphens: manual;
        text-wrap: balance;
      }
      p, li, .field-help, .micro-intro, .fineprint, .submit-note,
      .legal-note, .checkbox-item label, .radio-item label,
      .terms-body, .privacy-body, .commercial-card, .deliverable-item,
      .value-tile, .path-card, .story-box, .intro-box, .promise-box {
        word-break: normal;
        overflow-wrap: normal;
        hyphens: manual;
        text-wrap: pretty;
      }
      a, .utility-status {
        overflow-wrap: anywhere;
      }
      .price-badge strong, .price-decision strong {
        white-space: nowrap;
      }
    `;
    document.head.appendChild(style);
  };

  /*
   * Final editorial quality layer.
   * This intentionally changes display copy only. Backend field names, values,
   * form action, page_language and Apps Script contracts stay untouched.
   */
  const applyEditorialOverrides = () => {
    if (!['en','de'].includes(lang)) return;

    const keyedApi = window.VIPACH_I18N_KEYS;
    const messages = keyedApi?.messages;
    const setMessage = (key, locale, value) => {
      if (messages?.[key]) messages[key][locale] = value;
    };

    setMessage('shell.kicker', 'de', 'Aufbau digitaler Entitäten · Deep Search · KI-Verständlichkeit');
    setMessage('shell.hero.title', 'de', 'Audit digitaler Entitäten und Deep-Search-Strategie');
    setMessage('section.c3', 'en', 'C3. Programme feasibility, resources and decision-making context');
    setMessage('section.c3', 'de', 'C3. Umsetzbarkeit des Programms, Ressourcen und Entscheidungssituation');
    setMessage('section.c4', 'en', 'C4. Business reality test — objective, evidence and AI recommendation potential');
    setMessage('section.c4', 'de', 'C4. Business-Realitätstest — Ziel, Nachweise und Potenzial für KI-Empfehlungen');
    setMessage('option.focus.ai', 'en', 'AI clarity and reduction of inaccurate AI answers');
    setMessage('option.focus.reputation', 'en', 'Reputation clarification and exposure analysis');
    setMessage('option.focus.reputation', 'de', 'Reputationsklärung und Analyse von Angriffsflächen');
    setMessage('option.research.strategic', 'en', 'Strategic, export-market and vulnerability analysis');
    setMessage('option.research.strategic', 'de', 'Strategische Analyse von Exportchancen und Angriffsflächen');
    setMessage('runtime.validation.terms', 'de', 'Bitte bestätigen Sie, dass Sie die allgemeinen fachlichen Beratungsbedingungen akzeptieren.');

    const fields = window.VIPACH_I18N_FIELDS?.fields;
    const setField = (id, part, locale, value) => {
      if (fields?.[id]?.[part]) fields[id][part][locale] = value;
    };
    setField('ownerOneSentence', 'label', 'de', 'Wie möchten Sie, dass die Welt und KI Sie in einem Satz verstehen?');
    setField('ownerOriginStory', 'label', 'de', 'Berufliche Anfänge und wichtige Wendepunkte');
    setField('companyFutureMarkets', 'help', 'de', 'Dies bestimmt die geografische, sprachliche, Presse-, Domain- und Partnerstrategie.');
    setField('companyFuturePositioning', 'help', 'de', 'KI und Markt müssen verstehen, ob das Unternehmen günstiger Lieferant, Premium-Partner, spezialisierter Fachanbieter, exportfähiger Hersteller oder ein anderer strategischer Akteur ist.');
    setField('decisionMakers', 'help', 'en', 'Knowing the decision-makers helps ensure the strategy is commercially feasible, not only professionally sound.');

    const tail = window.VIPACH_I18N_FIELDS_TAIL?.fields;
    const setTail = (id, part, locale, value) => {
      if (tail?.[id]?.[part]) tail[id][part][locale] = value;
    };
    setTail('billingName', 'help', 'de', 'Der Unternehmens-, Einzelunternehmer- oder Organisationsname, auf den eine etwaige Auditgebühr in Rechnung gestellt wird.');
    setTail('billingContact', 'help', 'en', 'The person available for invoicing, payment requests or administrative questions.');
    setTail('billingContact', 'help', 'de', 'Die Person, die für Rechnungs-, Zahlungs- oder administrative Rückfragen erreichbar ist.');
    setTail('billingEmail', 'help', 'de', 'An diese Adresse können Rechnungen, Zahlungsaufforderungen oder Rückfragen zur Abrechnung gesendet werden.');

    const completion = window.VIPACH_I18N_COMPLETION;
    if (completion?.helpers) {
      if (completion.helpers.muskScalableOffer) {
        completion.helpers.muskScalableOffer[1] = 'Das zeigt, was sich skalieren lässt. Der Aufbau digitaler Entitäten ist dann besonders wirksam, wenn klar ist, welcher Marktwert verstärkt werden soll.';
      }
      if (completion.helpers.muskCostOfInaction) {
        completion.helpers.muskCostOfInaction[1] = 'Das zeigt, was tatsächlich auf dem Spiel steht: verlorene Marktchancen, ein unzutreffendes KI-Bild, schwache Exportpositionierung, Nachfolgerisiken, geringerer Unternehmenswert oder verpasste Möglichkeiten.';
      }
      if (completion.helpers.merlinKnownButNotDigital) {
        completion.helpers.merlinKnownButNotDigital[1] = 'Das ist eine der stärksten Fragen beim Aufbau digitaler Entitäten. Strategie erfindet oft keine neue Identität, sondern macht sichtbar, was bereits existiert.';
      }
      if (completion.helpers.merlinTransformation) {
        completion.helpers.merlinTransformation[1] = 'Der Aufbau digitaler Entitäten ist ein Entwicklungsbogen: wo Person, Unternehmen oder Marke startet, wohin sie sich entwickelt und welche Marktposition erreicht werden soll.';
      }
    }
  };

  applyEditorialOverrides();

  const consentDisclosure = {
    en: 'I understand that, when preparing the audit and strategic analysis, the data and information I provide may, where necessary, be included in whole or in part in an LLM-based or Deep Research research and analysis process. This does not happen automatically in every case and is used solely for the purpose of performing the engagement; such tools do not act as independent decision-makers.',
    de: 'Ich nehme zur Kenntnis, dass die von mir bereitgestellten Daten und Informationen bei der Erstellung des Audits und der strategischen Analyse erforderlichenfalls ganz oder teilweise in einen LLM-basierten oder Deep-Research-Recherche- und Analyseprozess einbezogen werden können. Dies erfolgt nicht automatisch in jedem Fall und dient ausschließlich der Auftragserfüllung; solche Werkzeuge handeln nicht als eigenständige Entscheidungsträger.'
  };

  const applyConsentDisclosure = () => {
    if (!['en','de'].includes(lang)) return;
    const label = document.querySelector('label[for="consent_2"]');
    if (!label || !consentDisclosure[lang]) return;
    label.replaceChildren(document.createTextNode(consentDisclosure[lang] + ' '));
    const required = document.createElement('span');
    required.className = 'required';
    required.textContent = '*';
    label.appendChild(required);
    label.dataset.llmDeepResearchConsent = 'true';
  };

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

  const productionExact = {
    'Ez az űrlap nem nyilvános marketingfelület, hanem stratégiai diagnosztikai eszköz. Célja a Digitális Entitás Audit, deep search alapú előkészítés, kapcsolatfelvétel, pontosító kérdések, auditdokumentum elkészítése és esetleges későbbi ajánlat előkészítése.': {
      en: 'This form is not a public marketing page; it is a strategic diagnostic tool. Its purpose is to prepare a Digital Entity Audit and deep-search analysis, support contact and clarification, produce the audit document and, where relevant, prepare a subsequent proposal.',
      de: 'Dieses Formular ist keine öffentliche Marketingseite, sondern ein strategisches Diagnoseinstrument. Es dient der Vorbereitung eines Digital Entity Audits und einer Deep-Search-Analyse, der Kontaktaufnahme und Klärung offener Fragen, der Erstellung des Auditdokuments sowie gegebenenfalls der Vorbereitung eines späteren Angebots.'
    },
    'stratégiai diagnosztikai űrlap': {
      en: 'strategic diagnostic form',
      de: 'strategisches Diagnoseformular'
    },
    'Ha a gép vagy a böngésző újraindul, a kérdőív újbóli megnyitása után a korábban kitöltött mezők legfeljebb 7 napig visszatöltődnek.': {
      en: 'If the computer or browser is restarted, previously completed fields can be restored for up to 7 days when the questionnaire is reopened.',
      de: 'Nach einem Neustart des Computers oder Browsers können zuvor ausgefüllte Felder beim erneuten Öffnen des Fragebogens bis zu 7 Tage lang wiederhergestellt werden.'
    }
  };

  const editorialExact = {
    en: new Map([
      ['What inner truth cannot be replaced by artificial marketing?', 'What inner truth cannot be replaced by inauthentic marketing?'],
      ['What single ingredient is missing today for the brand to present a more complete picture?', 'What single element is missing today for the brand to present a more complete picture?']
    ]),
    de: new Map([
      ['Welches eine konkrete Geschäftsergebnis erwarten Sie vom Entity Building?', 'Welches konkrete Geschäftsergebnis erwarten Sie vom Aufbau Ihrer digitalen Entität?'],
      ['Welche innere Wahrheit lässt sich nicht durch künstliches Marketing ersetzen?', 'Welche innere Wahrheit lässt sich nicht durch aufgesetztes Marketing ersetzen?'],
      ['Welcher eine Baustein fehlt heute, damit die Marke ein vollständigeres Bild zeigt?', 'Welcher einzelne Baustein fehlt heute, damit die Marke ein vollständigeres Bild zeigt?'],
      ['Auf Basis der ausgewählten Elemente kann das Entity-Building-Programm starten.', 'Auf Basis der ausgewählten Elemente kann das Programm zum Aufbau digitaler Entitäten starten.']
    ])
  };

  const keyed = () => window.VIPACH_I18N_KEYS;

  const translate = value => {
    if (!['en','de'].includes(lang)) return value;
    if (!value || typeof value !== 'string') return value;
    const api = keyed();
    if (!api || typeof api.get !== 'function') return value;

    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    const clean = value.trim();

    const production = productionExact[clean];
    if (production?.[lang]) return leading + production[lang] + trailing;

    const polished = editorialExact[lang]?.get(clean);
    if (polished) return leading + polished + trailing;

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
    const translated = translate(node.nodeValue);
    const next = normalizeTypography(translated);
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
    installTypographyStyles();
    applyEditorialOverrides();
    run(document.body);
    normalizeTypographyTree(document.body);
    applyConsentDisclosure();
    normalizeTypographyTree(document.body);
    if (lang === 'de') document.documentElement.lang = 'de-AT';

    const observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        if (m.type === 'characterData') translateText(m.target);
        m.addedNodes.forEach(run);
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });

    document.documentElement.dataset.i18nEditorialPolish = 'true';
    document.documentElement.dataset.i18nEditorialPolishVersion = '2';
    document.documentElement.dataset.typographyGuard = 'true';
    document.documentElement.dataset.typographyGuardVersion = '1';
    if (['en','de'].includes(lang)) document.documentElement.dataset.llmDeepResearchConsent = 'true';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();