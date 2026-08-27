(() => {
  'use strict';

  const SUPPORTED = ['hu', 'en', 'de'];
  const STORAGE_KEY = 'vipach_form_language_v1';
  const requested = (new URLSearchParams(location.search).get('lang') || '').toLowerCase().split('-')[0];
  let lang = SUPPORTED.includes(requested) ? requested : null;
  if (!lang) {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase().split('-')[0];
      if (SUPPORTED.includes(saved)) lang = saved;
    } catch (_) {}
  }
  if (!lang) lang = 'hu';

  const messages = {
    'meta.title': {
      hu: 'VIPACH for Business | Stratégiai diagnózis és Digitális Entitás Audit',
      en: 'VIPACH for Business | Strategic Diagnosis and Digital Entity Audit',
      de: 'VIPACH for Business | Strategische Diagnose und Digital Entity Audit'
    },

    'shell.kicker': {
      hu: 'Digitális entitásépítés · Deep Search · AI-érthetőség',
      en: 'Digital Entity Building · Deep Search · AI Readiness',
      de: 'Digital Entity Building · Deep Search · KI-Verständlichkeit'
    },
    'shell.hero.title': {
      hu: 'Digitális Entitásépítési Audit és Deep Search Stratégia',
      en: 'Digital Entity Audit and Deep Search Strategy',
      de: 'Digital Entity Audit und Deep-Search-Strategie'
    },
    'shell.hero.intro': {
      hu: 'Ez az űrlap azért készült, hogy feltérképezze egy cég, márka vagy személyes márka múltját, jelenét és jövőképét. A cél: az AI, a keresők, a magyar piac és a nemzetközi piac tisztán, pontosan és hitelesen értse, ki Ön, mit képvisel, és miért ajánlható.',
      en: 'This form maps the past, present and future direction of a company, brand or personal brand. The goal is for AI systems, search engines, the Hungarian market and international markets to understand clearly, accurately and credibly who you are, what you stand for and why you can be recommended.',
      de: 'Dieses Formular erfasst Vergangenheit, Gegenwart und Zukunftsbild eines Unternehmens, einer Marke oder Personenmarke. Ziel ist, dass KI-Systeme, Suchmaschinen, der ungarische Markt und internationale Märkte klar, präzise und glaubwürdig verstehen, wer Sie sind, wofür Sie stehen und warum Sie empfohlen werden können.'
    },
    'shell.explainer.title': {
      hu: 'Mi történik egy digitális entitásépítéskor?',
      en: 'What happens during digital entity building?',
      de: 'Was geschieht beim Aufbau einer digitalen Entität?'
    },
    'shell.explainer.body': {
      hu: 'A modern keresés már nem csak kulcsszavakat olvas. Az AI-rendszerek, a keresők, a partnerek és a leendő ügyfelek azt próbálják megérteni, hogy Ön vagy a cége pontosan kicsoda, milyen bizonyítékok támasztják alá a hitelességét, és milyen helyzetben ajánlható nyugodt szívvel.',
      en: 'Modern search no longer reads keywords alone. AI systems, search engines, partners and prospective clients try to understand exactly who you or your company are, what evidence supports your credibility and in which situations you can be recommended with confidence.',
      de: 'Moderne Suche liest längst nicht mehr nur Schlüsselwörter. KI-Systeme, Suchmaschinen, Partner und potenzielle Kunden versuchen zu verstehen, wer Sie oder Ihr Unternehmen genau sind, welche Belege Ihre Glaubwürdigkeit stützen und in welchen Situationen Sie guten Gewissens empfohlen werden können.'
    },
    'shell.diagnosis.title': {
      hu: '96 órás digitális entitásdiagnózis',
      en: '96-hour digital entity diagnosis',
      de: '96-Stunden-Diagnose der digitalen Entität'
    },
    'shell.diagnosis.body': {
      hu: 'A beküldés után 96 órán belül megmutatjuk, hogyan látja Önt, a cégét vagy a márkáját a digitális világ — és mit kell megépíteni ahhoz, hogy a keresők, partnerek és AI-rendszerek pontosabban, ellenőrizhetőbb forrásokból értsék.',
      en: 'Within 96 hours of submission, we show how the digital world sees you, your company or your brand — and what needs to be built so that search engines, partners and AI systems understand you more accurately from verifiable sources.',
      de: 'Innerhalb von 96 Stunden nach der Übermittlung zeigen wir, wie die digitale Welt Sie, Ihr Unternehmen oder Ihre Marke wahrnimmt — und was aufgebaut werden muss, damit Suchmaschinen, Partner und KI-Systeme Sie präziser auf Basis überprüfbarer Quellen verstehen.'
    },
    'shell.diagnosis.decision': {
      hu: 'Ez nem szépen becsomagolt általánosság, hanem döntési anyag: feltárja, hol erős az entitás, hol hiányos a jel, hol tévedhet az AI, és milyen sorrendben érdemes építkezni.',
      en: 'This is not a polished collection of generalities but decision material: it reveals where the entity is strong, where signals are incomplete, where AI may be wrong and in what sequence the work should be done.',
      de: 'Das ist keine hübsch verpackte Allgemeinheit, sondern eine Entscheidungsgrundlage: Sie zeigt, wo die Entität stark ist, wo Signale fehlen, wo KI irren kann und in welcher Reihenfolge aufgebaut werden sollte.'
    },
    'shell.diagnosis.goal': {
      hu: 'A cél egyszerű: lássuk a valóságot, tisztítsuk a jelet, építsük fel az entitást.',
      en: 'The objective is simple: see reality, clean up the signal, build the entity.',
      de: 'Das Ziel ist einfach: Realität erkennen, Signal bereinigen, Entität aufbauen.'
    },
    'shell.examples.title': { hu: 'Példatörténetek', en: 'Example scenarios', de: 'Beispielszenarien' },
    'shell.process.truth.title': { hu: 'Know the truth', en: 'Know the truth', de: 'Die Wahrheit erkennen' },
    'shell.process.fix.title': { hu: 'Fix the signal', en: 'Fix the signal', de: 'Das Signal korrigieren' },
    'shell.process.build.title': { hu: 'Build the entity', en: 'Build the entity', de: 'Die Entität aufbauen' },
    'shell.process.truth.body': {
      hu: 'Feltárjuk, mit lát ma a digitális tér, a kereső és az AI a személyből, cégből vagy márkából.',
      en: 'We reveal what the digital ecosystem, search and AI currently see in the person, company or brand.',
      de: 'Wir zeigen, was digitaler Raum, Suche und KI heute von Person, Unternehmen oder Marke erkennen.'
    },
    'shell.process.fix.body': {
      hu: 'Megmutatjuk, hol hiányos, félreérthető vagy gyenge a digitális jel, és mit kell először rendezni.',
      en: 'We show where the digital signal is incomplete, ambiguous or weak and what should be fixed first.',
      de: 'Wir zeigen, wo das digitale Signal unvollständig, missverständlich oder schwach ist und was zuerst geordnet werden sollte.'
    },
    'shell.process.build.body': {
      hu: 'Időrendi, lépésről lépésre követhető stratégia készül a magyar és nemzetközi piaci célhoz.',
      en: 'A chronological, step-by-step strategy is created for Hungarian and international market objectives.',
      de: 'Es entsteht eine chronologische, Schritt für Schritt umsetzbare Strategie für ungarische und internationale Marktziele.'
    },
    'shell.deliverables.title': {
      hu: 'Mit kap az ügyfél 96 órán belül?',
      en: 'What does the client receive within 96 hours?',
      de: 'Was erhält der Kunde innerhalb von 96 Stunden?'
    },
    'shell.form.status': { hu: 'Kitöltési állapot', en: 'Completion status', de: 'Ausfüllstatus' },
    'shell.form.start': {
      hu: 'Kezdje az alapadatokkal. A lenyíló blokkok miatt csak annyit lát egyszerre, amennyire éppen szüksége van.',
      en: 'Start with the basic information. Collapsible sections keep the process focused by showing only what you need at each stage.',
      de: 'Beginnen Sie mit den Grunddaten. Aufklappbare Bereiche zeigen jeweils nur so viel, wie Sie gerade benötigen.'
    },
    'shell.form.howTo': { hu: 'Hogyan érdemes kitölteni?', en: 'How should you complete the form?', de: 'Wie sollte das Formular ausgefüllt werden?' },
    'shell.form.basic': { hu: 'Alapadatok és audit fókusz', en: 'Basic information and audit focus', de: 'Grunddaten und Audit-Schwerpunkt' },

    'form.contact.name.label': { hu: 'Kapcsolattartó teljes neve', en: 'Full name of contact person', de: 'Vollständiger Name der Kontaktperson' },
    'form.contact.email.label': { hu: 'E-mail-cím', en: 'Email address', de: 'E-Mail-Adresse' },
    'form.contact.phone.label': { hu: 'Telefonszám', en: 'Phone number', de: 'Telefonnummer' },
    'form.preferredLanguage.label': { hu: 'Elemzés preferált nyelve', en: 'Preferred language of the analysis', de: 'Bevorzugte Sprache der Analyse' },
    'form.owner.fullName.label': { hu: 'Tulajdonos / ügyvezető / személyes márka neve', en: 'Owner / managing director / personal brand name', de: 'Name des Eigentümers / Geschäftsführers / der Personenmarke' },
    'form.owner.role.label': { hu: 'Jelenlegi fő szerep vagy pozíció', en: 'Current primary role or position', de: 'Aktuelle Hauptrolle oder Position' },
    'form.owner.base.label': { hu: 'Földrajzi bázis', en: 'Geographic base', de: 'Geografischer Standort' },
    'form.owner.languages.label': { hu: 'Beszélt nyelvek', en: 'Languages spoken', de: 'Gesprochene Sprachen' },
    'form.company.name.label': { hu: 'Cég vagy márka neve', en: 'Company or brand name', de: 'Unternehmens- oder Markenname' },
    'form.company.legalName.label': { hu: 'Jogi név és cégforma', en: 'Legal name and company form', de: 'Rechtlicher Name und Rechtsform' },
    'form.company.website.label': { hu: 'Fő weboldal', en: 'Primary website', de: 'Hauptwebsite' },
    'form.company.base.label': { hu: 'Székhely, telephelyek, működési országok', en: 'Head office, locations and operating countries', de: 'Sitz, Standorte und Tätigkeitsländer' },
    'form.communication.label': { hu: 'Preferált kommunikációs csatorna', en: 'Preferred communication channel', de: 'Bevorzugter Kommunikationskanal' },
    'form.referral.label': { hu: 'Honnan találta meg a szolgáltatást?', en: 'How did you find the service?', de: 'Wie haben Sie den Service gefunden?' },
    'form.billing.name.label': { hu: 'Számlázási név', en: 'Billing name', de: 'Rechnungsname' },
    'form.billing.contact.label': { hu: 'Számlázási kapcsolattartó', en: 'Billing contact', de: 'Ansprechpartner für Rechnungen' },
    'form.billing.email.label': { hu: 'Számlázási e-mail-cím', en: 'Billing email address', de: 'E-Mail-Adresse für Rechnungen' },
    'form.billing.country.label': { hu: 'Számlázási ország', en: 'Billing country', de: 'Rechnungsland' },
    'form.billing.address.label': { hu: 'Számlázási cím', en: 'Billing address', de: 'Rechnungsadresse' },
    'form.billing.tax.label': { hu: 'Belföldi adószám / adóazonosító', en: 'Domestic tax number / tax identifier', de: 'Inländische Steuernummer / Steuer-ID' },
    'form.billing.vat.label': { hu: 'EU-s adószám / közösségi adószám', en: 'EU VAT ID', de: 'EU-Umsatzsteuer-ID' },
    'form.billing.po.label': { hu: 'Megrendelésszám / PO szám', en: 'Purchase order / PO number', de: 'Bestellnummer / PO-Nummer' },
    'form.billing.reference.label': { hu: 'Számlán feltüntetendő referencia', en: 'Reference to appear on the invoice', de: 'Referenz auf der Rechnung' },

    'button.clearDraft': { hu: 'HELYI MENTÉS TÖRLÉSE', en: 'CLEAR LOCAL DRAFT', de: 'LOKALEN ENTWURF LÖSCHEN' },
    'button.reset': { hu: 'ŰRLAP TÖRLÉSE', en: 'RESET FORM', de: 'FORMULAR ZURÜCKSETZEN' },
    'button.submit': { hu: 'AUDIT ELINDÍTÁSA', en: 'START AUDIT', de: 'AUDIT STARTEN' },
    'button.submitting': { hu: 'KÜLDÉS FOLYAMATBAN...', en: 'SUBMITTING...', de: 'WIRD GESENDET...' },

    'runtime.autosave.unavailable': {
      hu: 'A böngésző helyi tárhelye nem elérhető, ezért az automatikus mentés nem aktív. Kapcsolja ki a privát módot vagy engedélyezze az oldaladatokat.',
      en: 'Local browser storage is unavailable, so autosave is not active. Disable private browsing or allow site data to use autosave.',
      de: 'Der lokale Browserspeicher ist nicht verfügbar; die automatische Speicherung ist daher nicht aktiv. Deaktivieren Sie den privaten Modus oder erlauben Sie Websitedaten.'
    },
    'runtime.autosave.active': {
      hu: 'Automatikus mentés aktív ebben a böngészőben. A kitöltés újraindítás után is visszatölthető.',
      en: 'Autosave is active in this browser. Your entries can be restored after restarting the browser.',
      de: 'Die automatische Speicherung ist in diesem Browser aktiv. Ihre Eingaben können auch nach einem Neustart wiederhergestellt werden.'
    },
    'runtime.autosave.corrupt': {
      hu: 'A korábbi helyi mentés sérült volt, ezért törölve lett. Az automatikus mentés újraindult.',
      en: 'The previous local draft was corrupted and has been removed. Autosave has restarted.',
      de: 'Der vorherige lokale Entwurf war beschädigt und wurde gelöscht. Die automatische Speicherung wurde neu gestartet.'
    },
    'runtime.autosave.failed': {
      hu: 'A helyi mentés nem sikerült. A böngésző tárhelye lehet, hogy megtelt vagy tiltva van.',
      en: 'The local draft could not be saved. Browser storage may be full or blocked.',
      de: 'Der lokale Entwurf konnte nicht gespeichert werden. Der Browserspeicher ist möglicherweise voll oder blockiert.'
    },
    'runtime.progress.zero': {
      hu: 'Kezdje az alapadatokkal. A kitöltési állapot most 0%, mert az űrlap még tiszta lappal indul.',
      en: 'Start with the basic information. Completion is currently 0% because the form is still empty.',
      de: 'Beginnen Sie mit den Grunddaten. Der Ausfüllstatus liegt derzeit bei 0 %, da das Formular noch leer ist.'
    },
    'runtime.progress.low': {
      hu: 'Kezdje az alapadatokkal és az audit fókuszával. A többi blokk zárva marad, hogy ne legyen ijesztő a folyamat.',
      en: 'Start with the basic information and audit focus. The remaining sections stay collapsed to keep the process manageable.',
      de: 'Beginnen Sie mit den Grunddaten und dem Audit-Schwerpunkt. Die übrigen Bereiche bleiben zunächst geschlossen, damit der Prozess übersichtlich bleibt.'
    },
    'runtime.progress.mid': {
      hu: 'Jó úton halad. A legértékesebb válaszok általában ott születnek, ahol a múlt, a jelen és a cél végre egy mondatba kerül.',
      en: 'You are making good progress. The most valuable answers usually emerge where past, present and objective finally connect.',
      de: 'Sie kommen gut voran. Die wertvollsten Antworten entstehen meist dort, wo Vergangenheit, Gegenwart und Zielbild zusammenfinden.'
    },
    'runtime.progress.high': {
      hu: 'Már csak a kötelező jogi és elfogadási pontok hiányozhatnak. A 96 órás audit innen tud tisztán elindulni.',
      en: 'Only the mandatory legal and acknowledgement items may still be missing. From here, the 96-hour audit can begin on a clear basis.',
      de: 'Möglicherweise fehlen nur noch die verpflichtenden rechtlichen Bestätigungen. Von hier aus kann das 96-Stunden-Audit auf einer klaren Grundlage starten.'
    },
    'runtime.progress.complete': {
      hu: 'Minden kötelező pont kész. Beküldés után indulhat a 96 órás deep search alapú előkészítés.',
      en: 'All mandatory items are complete. After submission, the 96-hour deep-search preparation can begin.',
      de: 'Alle Pflichtangaben sind vollständig. Nach dem Absenden kann die 96-stündige Deep-Search-Vorbereitung beginnen.'
    },
    'runtime.validation.focus': {
      hu: 'Kérjük, válasszon legalább egy audit fókuszt: személyes márka, cég/márka, AI-érthetőség vagy piaci cél.',
      en: 'Please select at least one audit focus: personal brand, company/brand, AI readiness or market objective.',
      de: 'Bitte wählen Sie mindestens einen Audit-Schwerpunkt: Personenmarke, Unternehmen/Marke, KI-Verständlichkeit oder Marktziel.'
    },
    'runtime.validation.owner': {
      hu: 'Személyes márka fókusz esetén kérjük, adja meg a tulajdonos / ügyvezető nevét.',
      en: 'For a personal-brand focus, please enter the name of the owner or managing director.',
      de: 'Bei Schwerpunkt Personenmarke geben Sie bitte den Namen des Eigentümers bzw. Geschäftsführers an.'
    },
    'runtime.validation.company': {
      hu: 'Cég vagy márka fókusz esetén kérjük, adja meg legalább a cég/márka nevét vagy weboldalát.',
      en: 'For a company or brand focus, please provide at least the company/brand name or website.',
      de: 'Bei Schwerpunkt Unternehmen oder Marke geben Sie bitte mindestens den Unternehmens-/Markennamen oder die Website an.'
    },
    'runtime.validation.terms': {
      hu: 'Kérjük, erősítse meg, hogy elfogadta az általános szakmai tanácsadási feltételeket.',
      en: 'Please confirm that you accept the general professional consulting terms.',
      de: 'Bitte bestätigen Sie, dass Sie die allgemeinen Bedingungen für professionelle Beratungsleistungen akzeptieren.'
    },
    'runtime.validation.commercial': {
      hu: 'Kérjük, erősítse meg, hogy megértette: ez a felmérés 2 000 EUR szakmai értékű, de csak előzetes írásos visszaigazolás alapján díjmentes; az esetleges későbbi megvalósítás külön ajánlat alapján történik.',
      en: 'Please confirm that you understand: this assessment has a professional value of EUR 2,000 but is free of charge only with prior written confirmation; any subsequent implementation is subject to a separate proposal.',
      de: 'Bitte bestätigen Sie, dass Sie verstanden haben: Diese Analyse hat einen fachlichen Wert von 2.000 EUR, ist jedoch nur nach vorheriger schriftlicher Bestätigung kostenfrei; eine spätere Umsetzung erfolgt auf Basis eines separaten Angebots.'
    },
    'runtime.fields.none': { hu: 'Nincs megjeleníthető mező.', en: 'No fields to display.', de: 'Keine anzeigbaren Felder.' },
    'runtime.progress.percent': { hu: '{value}% kész', en: '{value}% complete', de: '{value} % abgeschlossen' },
    'runtime.autosave.saved': { hu: 'Automatikusan mentve: {value}', en: 'Automatically saved: {value}', de: 'Automatisch gespeichert: {value}' },
    'runtime.autosave.restored': {
      hu: 'Korábbi helyi mentés visszatöltve: {value}. A mezők újraindítás után is megmaradtak.',
      en: 'Previous local draft restored: {value}. Your entries remain available after restarting the browser.',
      de: 'Vorheriger lokaler Entwurf wiederhergestellt: {value}. Ihre Eingaben bleiben auch nach einem Neustart verfügbar.'
    }
  };

  const bindings = {
    contactName: 'form.contact.name.label',
    contactEmail: 'form.contact.email.label',
    contactPhone: 'form.contact.phone.label',
    preferredLanguage: 'form.preferredLanguage.label',
    ownerFullName: 'form.owner.fullName.label',
    ownerRole: 'form.owner.role.label',
    ownerBaseCountry: 'form.owner.base.label',
    ownerLanguages: 'form.owner.languages.label',
    companyName: 'form.company.name.label',
    legalName: 'form.company.legalName.label',
    companyWebsite: 'form.company.website.label',
    companyBase: 'form.company.base.label',
    communicationPreference: 'form.communication.label',
    referralSource: 'form.referral.label',
    billingName: 'form.billing.name.label',
    billingContact: 'form.billing.contact.label',
    billingEmail: 'form.billing.email.label',
    billingCountry: 'form.billing.country.label',
    billingAddress: 'form.billing.address.label',
    billingTaxNumber: 'form.billing.tax.label',
    billingEuVatId: 'form.billing.vat.label',
    purchaseOrderNumber: 'form.billing.po.label',
    billingReference: 'form.billing.reference.label'
  };

  const buttonBindings = {
    clearDraftButton: 'button.clearDraft',
    resetButton: 'button.reset',
    submitButton: 'button.submit'
  };

  const shellKeys = Object.keys(messages).filter((key) => key.startsWith('shell.'));

  const get = (key, locale = lang) => messages[key]?.[locale] || messages[key]?.hu || key;
  const format = (key, vars = {}, locale = lang) => Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    get(key, locale)
  );

  const bindLabel = (fieldId, key) => {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.dataset.i18nKey = key;
    const label = document.querySelector(`label[for="${CSS.escape(fieldId)}"]`);
    if (!label) return;
    label.dataset.i18nKey = key;
    const required = label.querySelector('.required');
    const text = get(key);
    if (required) {
      Array.from(label.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) node.nodeValue = '';
      });
      label.insertBefore(document.createTextNode(text + ' '), required);
    } else {
      label.textContent = text;
    }
  };

  const bindShellText = () => {
    if (!document.body) return;
    const lookup = new Map();
    for (const key of shellKeys) {
      for (const locale of SUPPORTED) {
        const value = messages[key]?.[locale];
        if (value) lookup.set(value.trim(), key);
      }
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'OPTION'].includes(parent.tagName)) continue;
      const clean = node.nodeValue.trim();
      if (!clean) continue;
      const key = lookup.get(clean);
      if (!key) continue;
      const leading = node.nodeValue.match(/^\s*/)?.[0] || '';
      const trailing = node.nodeValue.match(/\s*$/)?.[0] || '';
      node.nodeValue = leading + get(key) + trailing;
      parent.dataset.i18nKey = key;
    }
  };

  const apply = () => {
    document.documentElement.lang = lang;
    document.title = get('meta.title');
    Object.entries(bindings).forEach(([id, key]) => bindLabel(id, key));
    Object.entries(buttonBindings).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.dataset.i18nKey = key;
      if (!el.disabled) el.textContent = get(key);
    });
    bindShellText();
    document.documentElement.dataset.i18nKeyed = 'true';
    document.documentElement.dataset.i18nKeyedVersion = '3';
  };

  window.VIPACH_I18N_KEYS = Object.freeze({
    language: lang,
    get,
    format,
    messages,
    apply
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
})();