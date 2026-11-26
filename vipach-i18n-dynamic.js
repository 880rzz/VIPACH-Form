(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const routeLocale = location.pathname.split('/').filter(Boolean)[0] || '';
  const queryLocale = (params.get('lang') || '').toLowerCase().split('-')[0];
  let lang = ['hu','en','de'].includes(queryLocale) ? queryLocale : routeLocale;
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

  // Editorial Hungarian source strings not managed by the keyed app runtime.
  // This catalogue is for explanatory copy only, never source form data or legal notices.
  const editorialSourceCopy = new Map(Object.entries({
    "Ez az űrlap azért készült, hogy feltérképezze egy cég, márka vagy személyes márka múltját, jelenét és jövőképét. A cél: az AI, a keresők, a magyar piac és a nemzetközi piac tisztán, pontosan és hitelesen értse, ki Ön, mit képvisel, és miért ajánlható.": {
      "en": "This form records the past, present and goals of a company, brand or personal brand. The aim is to help search engines, AI and people in Hungary and abroad understand who you are, what you stand for and why they might recommend you.",
      "de": "Dieses Formular erfasst die Geschichte, die aktuelle Situation und die Ziele Ihres Unternehmens oder Ihrer Marke. Suchmaschinen, KI und Menschen in Ungarn und im Ausland sollen klar erkennen können, wer Sie sind, wofür Sie stehen und warum man Sie empfehlen kann."
    },
    "Mi történik egy digitális entitásépítéskor?": {
      "en": "What does building a digital identity involve?",
      "de": "Was gehört zum Aufbau einer digitalen Identität?"
    },
    "A modern keresés már nem csak kulcsszavakat olvas. Az AI-rendszerek, a keresők, a partnerek és a leendő ügyfelek azt próbálják megérteni, hogy Ön vagy a cége pontosan kicsoda, milyen bizonyítékok támasztják alá a hitelességét, és milyen helyzetben ajánlható nyugodt szívvel.": {
      "en": "Search is no longer just about keywords. Search engines, AI systems, partners and prospective clients want to know who you are, what supports your credibility and when they can confidently recommend you.",
      "de": "Bei der Suche geht es längst nicht mehr nur um Stichwörter. Suchmaschinen, KI-Systeme, Partner und potenzielle Kunden möchten wissen, wer Sie sind, was Ihre Glaubwürdigkeit belegt und wann sie Sie guten Gewissens empfehlen können."
    },
    "96 órás digitális entitásdiagnózis": {
      "en": "A digital identity assessment in 96 hours",
      "de": "Digitale Standortbestimmung in 96 Stunden"
    },
    "Ez nem szépen becsomagolt általánosság, hanem döntési anyag: feltárja, hol erős az entitás, hol hiányos a jel, hol tévedhet az AI, és milyen sorrendben érdemes építkezni.": {
      "en": "The report helps you decide what to do next. It identifies what is clear, what evidence is missing, where AI may get things wrong and what to tackle first.",
      "de": "Der Bericht hilft Ihnen bei der nächsten Entscheidung: Was ist bereits klar, welche Nachweise fehlen, wo kann KI zu falschen Schlüssen kommen und womit sollten Sie beginnen?"
    },
    "A cél egyszerű: lássuk a valóságot, tisztítsuk a jelet, építsük fel az entitást.": {
      "en": "The aim is simple: see where you stand, clarify the evidence and build a coherent digital identity.",
      "de": "Das Ziel ist einfach: die Ausgangslage verstehen, Nachweise klar aufbereiten und eine stimmige digitale Identität aufbauen."
    },
    "Példatörténet: magyar cég külföldi piacra lép": {
      "en": "Example: a Hungarian company enters a foreign market",
      "de": "Beispiel: Ein ungarisches Unternehmen erschließt einen neuen Markt"
    },
    "Egy magyar gyártó, kereskedő vagy szolgáltató cég erős referenciákkal rendelkezik, de a piac és az AI csak mozaikdarabokat lát belőle: régi domain, félkész angol bemutatkozás, hiányzó bizonyítékok, pontatlan adatlapok. A cég értékes, csak a digitális térben még nem úgy néz ki, mint aki exportképes. Az entitásépítés célja, hogy a magyar és külföldi vevő is ugyanazt lássa: megbízható, ellenőrizhető, ajánlható szereplőt.": {
      "en": "A Hungarian manufacturer, retailer or service provider has strong references, but prospective clients and AI see only fragments: an old domain, an incomplete English introduction, missing references and inaccurate listings. The company is ready to export, but its online presence does not show it. The aim is for buyers in Hungary and abroad to see the same credible, verifiable business.",
      "de": "Ein ungarischer Hersteller, Händler oder Dienstleister hat überzeugende Referenzen. Potenzielle Kunden und KI sehen online aber nur Bruchstücke: eine alte Domain, eine lückenhafte englische Vorstellung, fehlende Nachweise und fehlerhafte Einträge. Das Unternehmen ist für den Export bereit, doch sein Online-Auftritt zeigt es noch nicht. Käufer in Ungarn und im Ausland sollen dasselbe glaubwürdige und überprüfbare Bild erhalten."
    },
    "Példatörténet: tulajdonosból személyes márka": {
      "en": "Example: a business owner builds a personal brand",
      "de": "Beispiel: Ein Unternehmer baut eine persönliche Marke auf"
    },
    "Egy tulajdonos vagy ügyvezető évek óta épít céget, kapcsolatokat és tudást, de az interneten csak halvány körvonalak látszanak róla. Az AI ilyenkor udvariasan bizonytalan: szakértő, tulajdonos, befektető, iparági arc vagy „valaki a LinkedInről”? Az entitásépítés célja, hogy a személy, a cég és a szakmai bizonyítékok végre egy irányba mutassanak.": {
      "en": "A founder or managing director has spent years growing a company, building relationships and developing expertise, but little of that is clear online. Is the person an expert, an owner, an investor, an industry figure or simply someone on LinkedIn? The aim is to connect the person, the company and the evidence of their work.",
      "de": "Ein Unternehmer oder Geschäftsführer hat über Jahre ein Unternehmen, Beziehungen und Fachwissen aufgebaut. Online ist davon wenig klar erkennbar. Ist die Person Experte, Eigentümer, Investor, eine bekannte Branchenstimme oder einfach jemand auf LinkedIn? Das Ziel ist, die Person, das Unternehmen und die Nachweise ihrer Arbeit nachvollziehbar zu verbinden."
    },
    "Mit kap az ügyfél 96 órán belül?": {
      "en": "What will you receive within 96 hours?",
      "de": "Was erhalten Sie innerhalb von 96 Stunden?"
    },
    "A legtöbb cég és személyes márka nem azért láthatatlan az AI számára, mert nincs értéke. Hanem azért, mert a digitális térben nincs elég tiszta, összekapcsolt és ellenőrizhető jel róla.": {
      "en": "Businesses and personal brands are often hard for AI to find not because they lack value, but because the online evidence is fragmented, unclear or hard to verify.",
      "de": "Viele Unternehmen und persönliche Marken sind für KI schwer zu finden. Das liegt meist nicht an einem Mangel an Leistung, sondern daran, dass die Nachweise online verstreut, unklar oder schwer zu überprüfen sind."
    },
    "Ez az audit nem véleményt ad. Feltárja a valóságot, kijelöli a gyenge pontokat, és megmutatja, milyen sorrendben kell felépíteni a személyes vagy céges entitást.": {
      "en": "The audit shows what can be verified, where the gaps are and what to prioritise when building a clearer digital identity for yourself or your company.",
      "de": "Das Audit zeigt, was sich belegen lässt, wo Lücken bestehen und welche Schritte beim Aufbau Ihrer digitalen Identität oder der Ihres Unternehmens Vorrang haben."
    },
    "Hogyan érdemes kitölteni?": {
      "en": "How should I fill in the form?",
      "de": "Wie füllen Sie das Formular am besten aus?"
    },
    "Nem kell marketingesnek, jogásznak vagy AI-kutatónak lenni hozzá. Őszinte, józan válaszok kellenek. Ami még bizonytalan, azt is érdemes leírni, mert a stratégia pont attól lesz jó, hogy nem díszletet építünk, hanem a valós helyzetből indulunk.": {
      "en": "You do not need a background in marketing, law or AI research. Clear, honest answers are enough. If you are unsure about something, say so: the strategy starts with where things actually stand.",
      "de": "Sie brauchen keine Vorkenntnisse in Marketing, Recht oder KI-Forschung. Klare, ehrliche Antworten genügen. Wenn etwas noch offen ist, schreiben Sie es dazu: Die Strategie geht von Ihrer tatsächlichen Ausgangslage aus."
    },
    "1. irány: tulajdonos, ügyvezető vagy személyes márka": {
      "en": "1. Business owner, managing director or personal brand",
      "de": "1. Unternehmer, Geschäftsführung oder persönliche Marke"
    },
    "Ez a rész azt vizsgálja, hogy a személy szakmai múltja, hitelessége, reputációja, szerepe és jövőképe mennyire érthető a magyar piacon, a külföldi piacon és az AI-rendszerek számára.": {
      "en": "This part looks at how clearly your background, track record, current role and goals come across to people in Hungary and abroad, as well as to AI systems.",
      "de": "Hier geht es darum, wie verständlich Ihr Werdegang, Ihre Glaubwürdigkeit, Ihre aktuelle Rolle und Ihre Ziele für Menschen in Ungarn und im Ausland sowie für KI-Systeme sind."
    },
    "2. irány: cég, márka vagy szervezet": {
      "en": "2. Company, brand or organisation",
      "de": "2. Unternehmen, Marke oder Organisation"
    },
    "Ez a rész azt mutatja meg, hogy a cég vagy márka múltja, jelenlegi működése, termékei, bizonyítékai és növekedési céljai hogyan tehetők itthon és külföldön is érthetővé, ellenőrizhetővé és ajánlhatóvá.": {
      "en": "This part looks at how to make your company’s story, current work, products, track record and growth goals clear and verifiable at home and abroad.",
      "de": "Hier geht es darum, wie sich die Geschichte, die aktuelle Tätigkeit, die Produkte, die Referenzen und die Wachstumsziele Ihres Unternehmens im In- und Ausland verständlich und überprüfbar darstellen lassen."
    },
    "0. Kapcsolattartási és auditindítási adatok": {
      "en": "0. Contact details and audit setup",
      "de": "0. Kontaktdaten und Vorbereitung des Audits"
    },
    "Ezek az adatok szükségesek ahhoz, hogy az auditot el tudjuk indítani, és a 96 órán belül elkészülő elemzést a megfelelő személynek küldjük el.": {
      "en": "We use these details to start the audit and send the assessment, prepared within 96 hours, to the right person.",
      "de": "Mit diesen Angaben starten wir das Audit und senden die innerhalb von 96 Stunden erstellte Analyse an die richtige Ansprechperson."
    },
    "Itt határozzuk meg, kinek és milyen céllal készül az elemzés. Ez segít eldönteni, hogy az audit inkább személyes márkaépítésre, cégépítésre, magyar piaci erősítésre és nemzetközi piacra lépésre vagy reputációs tisztításra fókuszáljon.": {
      "en": "Tell us who the audit is for and what it should achieve. This helps us focus on a personal or company brand, strengthen your position in Hungary, prepare for international expansion or correct inaccurate information about you.",
      "de": "Geben Sie an, für wen die Analyse gedacht ist und welches Ziel sie verfolgt. So können wir den Schwerpunkt auf Ihre persönliche Marke oder Ihr Unternehmen, den ungarischen Markt, den internationalen Markteintritt oder die Korrektur falscher Angaben legen."
    },
    "A. Tulajdonos / ügyvezető / személyes márka": {
      "en": "A. Business owner, managing director or personal brand",
      "de": "A. Unternehmer, Geschäftsführung oder persönliche Marke"
    },
    "Ez a blokk azt segít megérteni, hogy a személy múltja, szakmai hitelessége, jelenlegi szerepe és jövőképe milyen digitális entitássá építhető.": {
      "en": "This section looks at the person’s background, credibility, current role and goals to identify how they can build a coherent digital identity.",
      "de": "In diesem Abschnitt geht es um Werdegang, Glaubwürdigkeit, aktuelle Rolle und Ziele und darum, wie daraus eine stimmige digitale Identität entstehen kann."
    },
    "Az AI akkor tud valakit pontosan értelmezni, ha egyértelmű a neve, szerepe, szakmai területe, földrajzi kötődése és kapcsolata a céghez vagy márkához.": {
      "en": "AI can distinguish a person more reliably when their name, role, area of expertise, geographic ties and relationship to the company or brand are clearly stated.",
      "de": "KI kann eine Person verlässlicher zuordnen, wenn Name, Rolle, Fachgebiet, regionale Bezüge und die Verbindung zum Unternehmen oder zur Marke klar sind."
    },
    "A múlt nem csak életrajz. Az AI számára időrendi bizonyítékrendszer: hol tanult, mit épített, milyen nyilvános nyomok, sikerek, díjak, interjúk és régi információk kapcsolódnak Önhöz.": {
      "en": "Think beyond your CV. Education, projects, public records, awards and interviews help AI put your work in the right order and context.",
      "de": "Denken Sie über den Lebenslauf hinaus: Ausbildung, Projekte, öffentliche Einträge, Auszeichnungen und Interviews helfen KI, Ihren Werdegang zeitlich und inhaltlich einzuordnen."
    },
    "Ebben a részben azt nézzük, hogy ma mit lát a kereső, a piac és az AI. A cél feltárni, hol erős az entitás, hol hiányos, és hol van félreérthető vagy támadható pont.": {
      "en": "We look at what search engines, clients and AI can see today: what is well supported, what is missing and what might be misunderstood.",
      "de": "Wir prüfen, was Suchmaschinen, potenzielle Kunden und KI heute sehen: Was ist gut belegt, was fehlt und was könnte missverstanden werden?"
    },
    "Az entitásépítés nem csak azt rendezi, ami volt, hanem megtervezi, milyen szerepbe kell eljuttatni a személyt a következő 3–5 évben.": {
      "en": "Building a digital identity means clarifying the past and deciding what role you want to be known for in the next three to five years.",
      "de": "Beim Aufbau einer digitalen Identität geht es darum, die Vergangenheit einzuordnen und zu entscheiden, für welche Rolle Sie in den kommenden drei bis fünf Jahren bekannt sein möchten."
    },
    "B. Cég / márka / szervezet": {
      "en": "B. Company, brand or organisation",
      "de": "B. Unternehmen, Marke oder Organisation"
    },
    "Ez a blokk a cég vagy márka önálló digitális entitását vizsgálja: jogi azonosítás, történet, piac, termékek, bizonyítékok, reputáció, jövőkép és nemzetközi terjeszkedés.": {
      "en": "This section looks at how the business is identified and understood online: legal identity, history, market, products, evidence, reputation, goals and international plans.",
      "de": "Dieser Abschnitt beleuchtet, wie Ihr Unternehmen online zugeordnet und verstanden wird: Rechtsform, Geschichte, Markt, Produkte, Nachweise, Ruf, Ziele und internationale Pläne."
    },
    "A cég vagy márka akkor válik AI-kompatibilis entitássá, ha pontosan azonosítható: név, jogi forma, domain, piac, tulajdonosi háttér, szolgáltatás és földrajzi jelenlét alapján.": {
      "en": "AI can identify a business more reliably when its name, legal form, domain, market, ownership, services and locations are clear.",
      "de": "KI kann ein Unternehmen verlässlicher zuordnen, wenn Name, Rechtsform, Domain, Markt, Eigentumsverhältnisse, Leistungen und Standorte klar sind."
    },
    "A cégtörténet időrendje segít az AI-nak megérteni, hogy a vállalkozás hogyan jutott el a jelenlegi állapotáig. A régi nevek, domainváltások, profilok és piaci fordulatok anomáliákat is okozhatnak.": {
      "en": "A timeline shows how your business reached its current position. Former names, domain changes, old profiles or changes in market focus can lead to conflicting information.",
      "de": "Eine Zeitleiste zeigt, wie sich das Unternehmen entwickelt hat. Frühere Namen, Domainwechsel, alte Profile oder Änderungen der Marktausrichtung können zu widersprüchlichen Angaben führen."
    },
    "A jelenlegi állapot mutatja meg, miből él a cég, kiknek ad értéket, milyen bizonyítékai vannak, és mit kell az AI-nak pontosan ajánlani róla.": {
      "en": "Describe how the business earns its revenue, who benefits from its work, what evidence supports it and when an AI recommendation would make sense.",
      "de": "Beschreiben Sie, womit das Unternehmen Geld verdient, wem seine Arbeit nützt, welche Nachweise dafür vorliegen und wann eine Empfehlung durch KI sinnvoll wäre."
    },
    "A jövőkép megmutatja, milyen piacra, milyen pozícióba és milyen üzleti értékkel kell felépíteni a céges entitást. Ez lehet export, befektetői láthatóság, generációváltás vagy prémium márkapozíció.": {
      "en": "Your goals define the market, position and business value your digital presence should support, whether you are planning exports, seeking investor visibility, preparing succession or building a premium brand.",
      "de": "Ihre Ziele bestimmen, welche Märkte, welche Positionierung und welchen geschäftlichen Nutzen Ihr digitaler Auftritt unterstützen soll, etwa Export, Sichtbarkeit bei Investoren, Nachfolge oder eine Premiumpositionierung."
    },
    "C. Deep Search, támadhatóság és entitásépítési stratégia": {
      "en": "C. In-depth research, risks and digital identity strategy",
      "de": "C. Vertiefte Recherche, Risiken und Strategie für Ihre digitale Identität"
    },
    "Ez a rész a kutatás mélységét, a hozzáférhető forrásokat, a kockázatokat és a 6–18 hónapos építési program realitását méri fel.": {
      "en": "This part assesses the available sources, the depth of research, potential risks and what is realistic for a 6–18 month programme.",
      "de": "Hier prüfen wir die verfügbaren Quellen, die mögliche Recherchetiefe, die Risiken und was in einem Programm von 6 bis 18 Monaten realistisch ist."
    },
    "A 96 órás előzetes elemzés nyilvános forrásokból és az Ön által megadott információkból indul. Minél több hiteles forrás áll rendelkezésre, annál pontosabb lesz a stratégia. A jó input itt tényleg jó outputot jelent — ez nem csak AI-s közhely.": {
      "en": "The initial 96-hour assessment uses public sources and the information you provide. Reliable sources help us produce a more precise strategy.",
      "de": "Die erste Analyse innerhalb von 96 Stunden stützt sich auf öffentliche Quellen und Ihre Angaben. Je verlässlicher die Quellen, desto genauer kann die Strategie ausfallen."
    },
    "Az AI akkor téved, ha kevés, ellentmondásos vagy rosszul strukturált információból dolgozik. Itt azt mérjük fel, hol lehet félreértés, összekeverés, hiány vagy reputációs torzulás.": {
      "en": "AI can make mistakes when information is sparse, contradictory or poorly structured. This section identifies gaps, possible mix-ups and information that could distort your reputation.",
      "de": "Wenn Angaben fehlen, einander widersprechen oder schlecht strukturiert sind, kann KI zu falschen Schlüssen kommen. Hier suchen wir nach Lücken, Verwechslungen und Angaben, die Ihren Ruf verzerrt darstellen könnten."
    },
    "A teljes digitális entitásépítés általában 6–18 hónapos folyamat. A stratégia csak akkor működik, ha van döntési jogkör, együttműködés és némi türelem is — a digitális bizalmat nem lehet mikróban felmelegíteni.": {
      "en": "Building a digital identity typically takes 6–18 months. The strategy needs clear decision-making, cooperation and time to develop trust.",
      "de": "Der Aufbau einer digitalen Identität dauert in der Regel 6 bis 18 Monate. Damit die Strategie funktioniert, braucht es klare Entscheidungswege, Zusammenarbeit und Zeit, um Vertrauen aufzubauen."
    },
    "Opcionális stratégiai mélytesztek": {
      "en": "Optional questions for a deeper strategic review",
      "de": "Optionale Fragen zur strategischen Vertiefung"
    },
    "Az alábbi blokkok nem kötelezők. Akkor adnak kiemelt értéket, ha a cél nem csak láthatóság, hanem pontosabb üzleti pozicionálás, erősebb márkaélmény, hosszú távú bizalom, skálázhatóság és vezetői tisztaság. Válassza ki azokat a kérdéseket, amelyek valóban fontosak.": {
      "en": "These sections are optional. Choose the questions that matter if you want to explore business positioning, brand experience, lasting trust, scalability or leadership priorities in more detail.",
      "de": "Diese Abschnitte sind freiwillig. Wählen Sie die Fragen, die für Sie wichtig sind, wenn Sie Positionierung, Markenerlebnis, langfristiges Vertrauen, Skalierbarkeit oder Führungsprioritäten genauer untersuchen möchten."
    },
    "D. Kommunikáció, hozzájárulás és jogi nyilatkozatok": {
      "en": "D. Communication, consent and legal notices",
      "de": "D. Kommunikation, Einwilligung und rechtliche Hinweise"
    },
    "A beküldés után": {
      "en": "After you submit the form,",
      "de": "Nach dem Absenden zeigen wir Ihnen"
    },
    "96 órán belül": {
      "en": "within 96 hours",
      "de": "innerhalb von 96 Stunden"
    },
    "megmutatjuk, hogyan látja Önt, a cégét vagy a márkáját a digitális világ — és mit kell megépíteni ahhoz, hogy a keresők, partnerek és AI-rendszerek pontosabban, ellenőrizhetőbb forrásokból értsék.": {
      "en": "we show you how you, your company or your brand appear online, and what to improve so search engines, partners and AI can find reliable information about you.",
      "de": ", wie Sie, Ihr Unternehmen oder Ihre Marke online wahrgenommen werden. Sie erfahren auch, was sich verbessern lässt, damit Suchmaschinen, Partner und KI verlässliche Informationen über Sie finden."
    }
  }));

  // Supporting explanations in form sections and optional accordions.
  for (const [source, copy] of Object.entries({
    "Az alábbi hozzájárulások szükségesek az audit elkészítéséhez, a kapcsolattartáshoz és az adatok bizalmas kezeléséhez.": {
      "en": "The following consents are needed to prepare the audit, contact you and handle your data confidentially.",
      "de": "Die folgenden Einwilligungen sind erforderlich, um das Audit vorzubereiten, mit Ihnen in Kontakt zu bleiben und Ihre Daten vertraulich zu behandeln."
    },
    "Az alábbi adatok az esetleges későbbi szerződéskötéshez, díjbekérőhöz vagy számlázáshoz lehetnek szükségesek. Szigorú adatminimalizálási okból ebben az auditindítási űrlapban nem kötelezők; ha később megrendelés indul, külön pontosításra kerülhetnek. A jelen felmérés csak előzetes írásos visszaigazolás esetén díjmentes; ha később megvalósítási munka indul, ezek az adatok segíthetnek a pontos adminisztrációban.": {
      "en": "These details may be needed for a later contract, payment request or invoice. To minimise data collection, they are optional at this stage and can be confirmed separately if you decide to order. This initial assessment is free only if confirmed in writing beforehand. If implementation follows, these details can help us handle the paperwork correctly.",
      "de": "Diese Angaben können später für einen Vertrag, eine Zahlungsaufforderung oder eine Rechnung erforderlich sein. Zur Datenminimierung sind sie in diesem Formular freiwillig und können bei einer späteren Beauftragung gesondert geklärt werden. Diese erste Erhebung ist nur bei vorheriger schriftlicher Bestätigung kostenfrei. Bei einer späteren Umsetzung können die Angaben die korrekte Abwicklung erleichtern."
    },
    "Az űrlap a válaszokat ebben a böngészőben automatikusan menti. Ha a gép vagy a böngésző újraindul, a kérdőív újbóli megnyitása után a korábban kitöltött mezők legfeljebb 7 napig visszatöltődnek. Megosztott vagy céges gépen a beküldés után használja a „Helyi mentés törlése” gombot.": {
      "en": "Your answers are saved automatically in this browser. If you restart the device or browser, you can reopen the form and restore your answers for up to 7 days. On a shared or work device, choose “Clear local save” after submitting.",
      "de": "Ihre Antworten werden automatisch in diesem Browser gespeichert. Nach einem Neustart des Geräts oder Browsers können Sie das Formular erneut öffnen und Ihre Antworten bis zu 7 Tage lang wiederherstellen. Wählen Sie auf einem gemeinsam genutzten Gerät oder Firmenrechner nach dem Absenden „Lokale Speicherung löschen“."
    },
    "Beküldés után az űrlap zárolja a gombot, hogy ne menjen el véletlenül kétszer. Egy stratégiai auditból egy is elég — abból viszont legyen nagyon jó.": {
      "en": "After submission, the button is disabled so you cannot send the same form twice.",
      "de": "Nach dem Absenden wird die Schaltfläche deaktiviert, damit das Formular nicht versehentlich zweimal gesendet wird."
    },
    "Ez jelzi, hogy csak a nyilvános jelenlétet vizsgáljuk, vagy a történeti, reputációs, támadhatósági és versenytársi összefüggéseket is.": {
      "en": "This tells us whether to review only your public presence or also consider your history, reputation, risks and competitors.",
      "de": "Damit legen Sie fest, ob wir nur Ihren öffentlichen Auftritt oder auch die Vorgeschichte, den Ruf, mögliche Risiken und das Wettbewerbsumfeld untersuchen."
    },
    "hozzájárulás:": {
      "en": "Consent:",
      "de": "Einwilligung:"
    },
    "önkéntesen megadott kiegészítő információk, opcionális háttéranyagok és kommunikációs hozzájárulások;": {
      "en": "additional information provided voluntarily, optional background materials and communications consents;",
      "de": "freiwillig bereitgestellte Zusatzinformationen, optionale Hintergrundunterlagen und Einwilligungen zur Kommunikation;"
    },
    "A szakmai tanácsadási audit esetleges későbbi megrendeléséhez és számlázásához pontos számlázási adatok lehetnek szükségesek. Az EU-s adószám külön mezőben szerepel, mert osztrák szolgáltatóval kötött B2B megbízásnál ez az adózási és számlázási besorolás egyik fontos adata.": {
      "en": "If you later order a consulting audit, we may need accurate billing details to invoice you. The EU VAT number has a separate field because it can affect tax and invoicing treatment when an Austrian provider works with a business.",
      "de": "Wenn Sie später ein Beratungsaudit beauftragen, können für die Rechnung genaue Rechnungsdaten erforderlich sein. Für die EU-Umsatzsteuer-Identifikationsnummer gibt es ein eigenes Feld, weil sie bei B2B-Aufträgen an einen österreichischen Anbieter für die steuerliche Einordnung und Rechnungsstellung relevant ist."
    },
    "A megrendelő tudomásul veszi, hogy a beküldött űrlap a 96 órás digitális entitásdiagnózis és deep search stratégiai anyag előkészítéséhez szükséges adatokat tartalmazza. A díj adózási kezelése, az esetleges ÁFA/VAT vagy fordított adózási besorolás a megadott számlázási adatok, a megrendelő státusza és az alkalmazandó jogszabályok alapján kerül meghatározásra.": {
      "en": "The client acknowledges that the submitted form contains the information needed to prepare the 96-hour digital identity assessment and the strategy based on in-depth research. Tax treatment of the fee, including any VAT or reverse charge, depends on the billing information provided, the client’s status and applicable law.",
      "de": "Der Auftraggeber nimmt zur Kenntnis, dass das übermittelte Formular die Angaben enthält, die wir für die digitale Standortbestimmung innerhalb von 96 Stunden und die darauf aufbauende Strategie samt vertiefter Recherche benötigen. Die steuerliche Behandlung des Honorars, einschließlich einer etwaigen Umsatzsteuer oder eines Übergangs der Steuerschuld, richtet sich nach den angegebenen Rechnungsdaten, dem Status des Auftraggebers und den geltenden Rechtsvorschriften."
    },
    "Ez a rész a valódi üzleti tétet tisztázza: milyen eredményt vár, mi skálázható, mi bizonyítható, és hol veszíthet pénzt a pontatlan digitális értelmezés. Nem kell minden kérdésre válaszolni:": {
      "en": "This section asks what is at stake for the business: the result you expect, what can scale, what can be proven and where inaccurate information may cost you money. You do not need to answer every question:",
      "de": "Hier geht es um das wirtschaftliche Ziel, die Skalierbarkeit, belastbare Nachweise und darum, wo falsche Angaben Geld kosten können. Sie müssen nicht alle Fragen beantworten:"
    },
    ", amelyek a legjobban megmutatják a stratégiai lényeget.": {
      "en": ", that best show what matters strategically.",
      "de": ", die den strategischen Kern am besten erfassen."
    },
    "Ez a rész az első benyomás, a márkaélmény és az üzenet tisztaságát vizsgálja. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section looks at first impressions, the brand experience and the clarity of the message. You do not need to answer every question:",
      "de": "Hier geht es um den ersten Eindruck, das Markenerlebnis und die Verständlichkeit der Botschaft. Sie müssen nicht alle Fragen beantworten:"
    },
    ", amelyek a legjobban megmutatják, mit kell egyszerűbbé, szebbé és egyértelműbbé tenni.": {
      "en": ", that best show what could be simpler, more appealing and clearer.",
      "de": ", an denen sich am besten zeigen lässt, was einfacher, ansprechender und klarer werden könnte."
    },
    "Ez a blokk azt vizsgálja, hogy a személy, cég vagy márka mögött van-e tartós érték, bizalom és nehezen lemásolható előny. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section looks at lasting value, trust and advantages that are difficult to copy. You do not need to answer every question:",
      "de": "Hier geht es um bleibenden Wert, Vertrauen und schwer kopierbare Vorteile. Sie müssen nicht alle Fragen beantworten:"
    },
    ", amelyek legjobban megmutatják, miért értékes hosszú távon az entitás.": {
      "en": ", that best show what creates lasting value.",
      "de": ", die den langfristigen Wert am besten zeigen."
    },
    "Ez a blokk azt nézi, hogyan tud a márka terjedni, kapcsolódni és skálázódni. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section looks at how the brand reaches people, builds relationships and grows. You do not need to answer every question:",
      "de": "Hier geht es darum, wie die Marke Menschen erreicht, sich vernetzt und wächst. Sie müssen nicht alle Fragen beantworten:"
    },
    ", ha szeretné, hogy az audit a hálózati hatást, közösségi bizonyítékokat és platformstratégiát is pontosabban lássa.": {
      "en": ", if you want the audit to look more closely at network effects, community evidence and your platform strategy.",
      "de": ", wenn das Audit Netzwerkeffekte, Nachweise aus der Community und Ihre Plattformstrategie genauer betrachten soll."
    },
    "Ez a blokk a márka mélyebb történetét keresi: azt, amit a piac ma még nem lát, de amitől a személy, cég vagy márka emlékezhetővé és hitelessé válhat. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section looks for the less visible story that makes the person, company or brand memorable and credible. You do not need to answer every question:",
      "de": "Hier suchen wir die Geschichte hinter der Marke: Was ist am Markt noch wenig sichtbar, könnte die Person, das Unternehmen oder die Marke aber unverwechselbar und glaubwürdig machen? Sie müssen nicht alle Fragen beantworten:"
    },
    ", ha szeretné, hogy az audit ne csak technikai, hanem narratív és átalakulási szinten is pontosabb legyen.": {
      "en": ", to give the audit more context about your story and how it has changed.",
      "de": ", damit das Audit Ihre Geschichte und deren Entwicklung besser einordnen kann."
    },
    "Ez a blokk a vezetői hitelességet, a küldetést és a stratégia mögötti embereket vizsgálja. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section looks at leadership credibility, the mission and the people behind the strategy. You do not need to answer every question:",
      "de": "Hier geht es um glaubwürdige Führung, den Auftrag und die Menschen hinter der Strategie. Sie müssen nicht alle Fragen beantworten:"
    },
    ", ha szeretné, hogy az audit a bizalom, döntési helyzet, kerekasztal és hosszú távú örökség szintjén is pontosabb legyen.": {
      "en": ", to give the audit a clearer view of trust, how decisions are made, who is involved and what you want to leave behind.",
      "de": ", damit das Audit Vertrauen, Entscheidungen, die Beteiligten und die langfristige Wirkung besser einordnen kann."
    },
    "Ez a rész a mély átalakulást vizsgálja: milyen tudás, tapasztalat, hiba, tanulság vagy rejtett erő alakítható át erősebb márkaidentitássá. Nem kötelező minden kérdésre válaszolni:": {
      "en": "This section asks which skills, experiences, mistakes, lessons or overlooked strengths could give the brand a clearer identity. You do not need to answer every question:",
      "de": "Hier geht es darum, welches Wissen, welche Erfahrungen, Fehler, Lehren oder unentdeckten Stärken der Marke ein klareres Profil geben können. Sie müssen nicht alle Fragen beantworten:"
    },
    ", ha szeretné, hogy az audit transzformációs szinten is pontosabb legyen.": {
      "en": ", to help the audit understand how the brand could change.",
      "de": ", damit das Audit die mögliche Veränderung besser einschätzen kann."
    },
    "Ez a rész azt vizsgálja, hogy a márka milyen emberi, etikai és társadalmi bizalmi alapra épül. Nem vallási blokk, hanem vezetői tisztasági teszt: hogyan lehet úgy növekedni, hogy közben a bizalom, felelősség és emberi méltóság is erősödjön.": {
      "en": "This section asks what makes the brand trustworthy from a human, ethical and social perspective. It is not about religion. It looks at how leaders can grow a business while strengthening trust, responsibility and human dignity.",
      "de": "Hier geht es darum, was die Marke menschlich, ethisch und gesellschaftlich vertrauenswürdig macht. Es geht nicht um Religion, sondern um die Frage, wie Wachstum mit mehr Vertrauen, Verantwortung und Respekt vor der Menschenwürde einhergehen kann."
    },
    ", ha szeretné, hogy az audit hosszú távú bizalmi szinten is pontosabb legyen.": {
      "en": ", to help the audit assess long-term trust more precisely.",
      "de": ", damit das Audit langfristiges Vertrauen besser einschätzen kann."
    },
    "válasszon ki legalább 3-at": {
      "en": "choose at least three questions",
      "de": "wählen Sie mindestens drei Fragen"
    },
    "válasszon ki legalább 2–3-at": {
      "en": "choose at least two or three questions",
      "de": "wählen Sie mindestens zwei bis drei Fragen"
    },
    "Válaszoljon legalább 2–3 kérdésre": {
      "en": "Answer at least two or three questions",
      "de": "Beantworten Sie mindestens zwei bis drei Fragen"
    }
  })) {
    editorialSourceCopy.set(source, copy);
  }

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

    const production = productionExact[clean] || editorialSourceCopy.get(clean.replace(/\u00a0/g, ' '));
    if (production?.[lang]) return (production[lang].startsWith(',') ? '' : leading) + production[lang] + trailing;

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
    document.documentElement.dataset.i18nEditorialPolishVersion = '4';
    document.documentElement.dataset.typographyGuard = 'true';
    document.documentElement.dataset.typographyGuardVersion = '1';
    if (['en','de'].includes(lang)) document.documentElement.dataset.llmDeepResearchConsent = 'true';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();