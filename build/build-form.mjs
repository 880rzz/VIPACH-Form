import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourcePath = path.join(root, 'index-google-workspace-final.html');
const dist = path.join(root, 'dist');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

let html = fs.readFileSync(sourcePath, 'utf8');

const oldAiHeading = '8. AI-eszközök használata';
const newLlmHeading = '8. LLM- és Deep Research eszközök használata';
const oldAiNotice = 'Az audit előkészítése során AI-alapú vagy deep search elemzőeszközök szakmai segédeszközként használhatók. Ezek nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést. A stratégiai következtetés emberi szakmai kontroll mellett készül. Ahol lehetséges, adatminimalizálást, anonimizálást vagy pszeudonimizálást kell alkalmazni.';
const newLlmNotice = 'Az audit és stratégiai elemzés elkészítése során LLM-alapú vagy Deep Research jellegű kutatási és elemzési eszközök szakmai segédeszközként használhatók. Ilyen feldolgozás nem minden megbízás vagy adat esetében történik automatikusan; alkalmazásáról a Szolgáltató az adott feladat szakmai igénye és célja alapján dönt. Amennyiben ilyen eszköz használatára kerül sor, a kérdőívben és a kapcsolódó dokumentumokban megadott adatok és információk – ideértve a kapcsolattartási, számlázási, üzleti és technikai adatokat is – részben vagy egészben bekerülhetnek az adott LLM-alapú vagy Deep Research kutatási és elemzési folyamatba, kizárólag a megbízás teljesítésével összefüggő célból. Ezek az eszközök nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést; a stratégiai következtetés emberi szakmai kontroll mellett készül.';
const oldResearchConsent = 'Tudomásul veszem, hogy az előzetes elemzés nyilvános forrásokra, az általam megadott adatokra, deep search kutatásra és emberi szakmai értelmezésre épülhet; az AI-eszközök csak elemzési segédeszközként használhatók, nem önálló döntéshozóként.';
const newResearchConsent = 'Tudomásul veszem, hogy az audit és stratégiai elemzés elkészítése során az általam megadott adatok és információk – szükség esetén részben vagy egészben – LLM-alapú vagy Deep Research jellegű kutatási és elemzési folyamatba kerülhetnek. Ez nem minden esetben történik automatikusan, és kizárólag a megbízás teljesítésének célját szolgálja; az ilyen eszközök nem önálló döntéshozók.';

html = html
  .replace(oldAiHeading, newLlmHeading)
  .replace(oldAiNotice, newLlmNotice)
  .replace(oldResearchConsent, newResearchConsent);

const scripts = [
  'analytics-consent.js',
  'vipach-i18n-keyed.js',
  'vipach-i18n-fields.js',
  'vipach-i18n-extra.js',
  'vipach-i18n-legal.js',
  'vipach-i18n.js',
  'vipach-i18n-form.js',
  'vipach-i18n-dynamic.js'
];

const ASSET_VERSION = '20261126-5';
const languageBootstrap = (lang) => `<script data-vipach-language="${lang}">(function(){try{var u=new URL(location.href);u.searchParams.set('lang','${lang}');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(_){}})();</script>`;
const scriptTags = (prefix = './') => scripts.map((file) => `<script src="${prefix}${file}?v=${ASSET_VERSION}" defer></script>`).join('\n');

const formEntryCopy = {
  hu: {
    privatecontextnote: "Ne írjon be jelszót, hozzáférési kódot, üzleti titkot vagy az audithoz nem szükséges személyes adatot.",
    accessnotice: "Az űrlapot a link birtokában bárki megnyithatja. Megnyitásához nem kell bejelentkezni.",
    draftnotice: "Az oldal nem menti a be nem küldött válaszokat. Kitöltés közben ne frissítse és ne zárja be a lapot.",
    processing: "A beküldést Google Workspace, Apps Script és Google Sheets dolgozza fel. A részletes adatkezelési tájékoztatót lejjebb, az űrlapon találja.",
    formpurpose: "Az űrlapot azoknak szánjuk, akik már kapcsolatba léptek velünk. A link birtokában azonban bárki megnyithatja. Célja a Digitális Entitás Audit és a Deep Search előkészítése, a kapcsolattartás és a pontosító kérdések, az auditdokumentum elkészítése, illetve az esetleges későbbi ajánlat előkészítése.",
    retentionunsent: "Az oldal nem tárol piszkozatot, és a korábban ezen a böngészőn tárolt űrlappiszkozatokat megnyitáskor törli, ha a böngésző engedi. Megosztott eszközön távozás előtt törölje a válaszokat, és zárja be a lapot.",
    analyticsheading: "11. Sütik és látogatottságmérés",
    analyticsnotice: "Az űrlap nem használ Meta Pixelt vagy remarketingkódot. Az opcionális Google Analytics 4 (G-QKLWTP62ZJ) csak az Ön külön jóváhagyása után indul. Elutasításkor nem indul analitikai kérés és nem keletkezik analitikai süti. A döntés erre az oldalmegnyitásra szól, és az űrlap alatti beállításnál visszavonható. A mezők értékeit nem küldjük el az Analyticsnek.",
    purpose: 'Kapcsolatfelvétel utáni kérdőív. Az audit azt vizsgálja, mit értenek Önről vagy a vállalkozásáról a keresők és az AI-rendszerek.',
    start: 'Kezdés', context: 'Mit tartalmaz az audit?', guidance: 'Segítség a kitöltéshez',
    privacylabel: 'Adatvédelem a kitöltéskor', privacydetail: 'Milyen adatokat ne adjon meg?', privacysummary: 'Csak az audithoz szükséges adatokat adja meg. Különleges személyes adatokat ne írjon be, mások bizalmas adatait pedig csak jogosultsággal ossza meg.'
  },
  en: {
    privatecontextnote: "Do not enter passwords, access codes, trade secrets or personal data that the audit does not need.",
    accessnotice: "Anyone with the link can open this form. No sign-in is required.",
    draftnotice: "This page does not save unsubmitted answers. Do not refresh or close the tab while filling it in.",
    processing: "Google Workspace, Apps Script and Google Sheets process submissions. The full privacy notice is further down in the form.",
    formpurpose: "This form is intended for people who have already contacted us. Anyone with the link can nevertheless open it. Its purpose is to prepare the Digital Entity Audit and Deep Search, communicate with you and clarify questions, prepare the audit report and, if relevant, prepare a subsequent proposal.",
    retentionunsent: "This page does not store a draft. When opened, it removes older drafts from this browser if storage access is available. On a shared device, clear your answers and close the tab before leaving.",
    analyticsheading: "11. Cookies and website analytics",
    analyticsnotice: "This form uses neither Meta Pixel nor remarketing code. Optional Google Analytics 4 (G-QKLWTP62ZJ) does not start unless you give separate consent. If you decline, there are no analytics requests or analytics cookies. Your choice applies to this page view and can be withdrawn in the controls below the form. Form field values are not sent to Analytics.",
    purpose: 'This questionnaire follows your initial enquiry. The audit looks at what search engines and AI understand about you or your business.',
    start: 'Start', context: 'What does the audit cover?', guidance: 'Help with completing the form',
    privacylabel: 'Privacy while completing this form', privacydetail: 'Which information should I leave out?', privacysummary: 'Provide only what the audit needs. Do not enter sensitive personal data. Share someone else’s confidential information only if you are authorised to do so.'
  },
  de: {
    privatecontextnote: "Geben Sie keine Passwörter, Zugangscodes, Geschäftsgeheimnisse oder für das Audit nicht erforderliche personenbezogene Daten an.",
    accessnotice: "Alle Personen mit dem Link können dieses Formular öffnen. Eine Anmeldung ist nicht erforderlich.",
    draftnotice: "Diese Seite speichert keine nicht abgesendeten Antworten. Laden Sie die Seite beim Ausfüllen nicht neu und schließen Sie den Tab nicht.",
    processing: "Google Workspace, Apps Script und Google Sheets verarbeiten die abgesendeten Angaben. Die ausführlichen Datenschutzhinweise stehen weiter unten im Formular.",
    formpurpose: "Dieses Formular ist für Personen gedacht, die bereits Kontakt mit uns aufgenommen haben. Es kann dennoch von allen Personen mit dem Link geöffnet werden. Es dient der Vorbereitung des Digital Entity Audits und von Deep Search, der Kommunikation und Klärung offener Fragen, der Erstellung des Auditberichts und gegebenenfalls der Vorbereitung eines späteren Angebots.",
    retentionunsent: "Diese Seite speichert keinen Entwurf. Beim Öffnen löscht sie ältere Entwürfe aus diesem Browser, sofern der Speicherzugriff möglich ist. Löschen Sie Ihre Antworten auf einem gemeinsam genutzten Gerät und schließen Sie den Tab, bevor Sie das Gerät verlassen.",
    analyticsheading: "11. Cookies und Besuchermessung",
    analyticsnotice: "Dieses Formular verwendet weder Meta Pixel noch Remarketing-Code. Das optionale Google Analytics 4 (G-QKLWTP62ZJ) startet erst nach Ihrer gesonderten Einwilligung. Bei Ablehnung erfolgen keine Analyseanfragen und es werden keine Analyse-Cookies gesetzt. Ihre Wahl gilt für diesen Seitenaufruf und kann in den Einstellungen unterhalb des Formulars widerrufen werden. Die Feldwerte werden nicht an Analytics übermittelt.",
    purpose: 'Dieser Fragebogen ist für die Zeit nach dem Erstkontakt gedacht. Im Audit prüfen wir, wie Suchmaschinen und KI Sie oder Ihr Unternehmen einordnen.',
    start: 'Beginnen', context: 'Was umfasst das Audit?', guidance: 'Hilfe beim Ausfüllen',
    privacylabel: 'Datenschutz beim Ausfüllen', privacydetail: 'Welche Angaben soll ich weglassen?', privacysummary: 'Geben Sie nur an, was für das Audit notwendig ist. Geben Sie keine sensiblen personenbezogenen Daten ein und teilen Sie vertrauliche Angaben über andere nur, wenn Sie dazu berechtigt sind.'
  }
};
const withLanguage = (baseHtml, lang, prefix) => {
  let page = baseHtml.replace(/<html\s+lang="[^"]*"/, `<html lang="${lang}"`);
  page = page.replace(/( data-entry-copy="([a-z]+)">)[^<]*/g, (full, prefix, key) => {
    if (!Object.hasOwn(formEntryCopy[lang], key)) throw new Error('Unknown form entry string: ' + key);
    return prefix + formEntryCopy[lang][key];
  });
  page = page.replace('</head>', `${languageBootstrap(lang)}\n${scriptTags(prefix)}\n</head>`);
  return page;
};

// Root stays the Hungarian entry point for backwards compatibility.
const rootHtml = withLanguage(html, 'hu', './');
fs.writeFileSync(path.join(dist, 'index.html'), rootHtml, 'utf8');

// Dedicated, stable language URLs. All three pages use the same form markup,
// the same runtime modules and the same Google Apps Script backend contract.
for (const lang of ['hu', 'en', 'de']) {
  const langDir = path.join(dist, lang);
  fs.mkdirSync(langDir, { recursive: true });
  fs.writeFileSync(path.join(langDir, 'index.html'), withLanguage(html, lang, '../'), 'utf8');
}

for (const file of scripts) {
  const target = path.join(dist, file);

  if (file === 'vipach-i18n-fields.js') {
    const bundledFields = [
      read('vipach-i18n-fields-core.js'),
      read('vipach-i18n-fields-tail.js'),
      read('vipach-i18n-completion.js')
    ].join('\n\n');
    fs.writeFileSync(target, bundledFields, 'utf8');
    continue;
  }

  if (file !== 'vipach-i18n.js') {
    fs.copyFileSync(path.join(root, file), target);
    continue;
  }

  let legacy = read('vipach-i18n-legacy.js');
  const originalGuard = "if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parent.tagName)) return;";
  const keyedGuard = "if (!parent || parent.closest('[data-i18n-key]') || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parent.tagName)) return;";
  if (!legacy.includes(originalGuard)) throw new Error('Legacy i18n text-node guard signature changed');
  legacy = legacy.replace(originalGuard, keyedGuard);

  const attrLoop = "root.querySelectorAll?.('[aria-label], [title], [placeholder]').forEach((el) => {";
  const guardedAttrLoop = "root.querySelectorAll?.('[aria-label], [title], [placeholder]').forEach((el) => {\n      if (el.closest('[data-i18n-key]')) return;";
  if (!legacy.includes(attrLoop)) throw new Error('Legacy i18n attribute loop signature changed');
  legacy = legacy.replace(attrLoop, guardedAttrLoop);

  const oldSwitchLanguage = `  const switchLanguage = (next) => {
    if (!SUPPORTED.includes(next)) return;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
    const url = new URL(window.location.href);
    if (next === 'hu') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    window.location.assign(url.toString());
  };`;
  const routedSwitchLanguage = `  const switchLanguage = (next) => {
    if (!SUPPORTED.includes(next)) return;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
    const url = new URL(window.location.href);
    const segments = url.pathname.split('/').filter(Boolean);
    if (SUPPORTED.includes(segments[segments.length - 1])) segments.pop();
    segments.push(next);
    url.pathname = '/' + segments.join('/') + '/';
    url.searchParams.delete('lang');
    window.location.assign(url.toString());
  };`;
  if (!legacy.includes(oldSwitchLanguage)) throw new Error('Legacy language switcher signature changed');
  legacy = legacy.replace(oldSwitchLanguage, routedSwitchLanguage);

  fs.writeFileSync(target, legacy, 'utf8');
}

for (const file of ['CNAME', 'robots.txt']) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dist, file));
}

const endpoint = 'https://script.google.com/macros/s/AKfycbzBg2mqGap0S3vJpyEeHx_awSHYsCBMY_elTMq0HOlTJ7yOypdpuAfny88H0r3YaV1ILg/exec';
const built = read('dist/index.html');
const builtEn = read('dist/en/index.html');
const builtDe = read('dist/de/index.html');
const builtHu = read('dist/hu/index.html');
const builtLegacy = read('dist/vipach-i18n.js');
const builtFields = read('dist/vipach-i18n-fields.js');
const builtLegal = read('dist/vipach-i18n-legal.js');
const languagePages = { hu: builtHu, en: builtEn, de: builtDe };

const assertions = [
  [!built.includes('document.write('), 'production HTML must not contain document.write'],
  [!built.includes("FORM_SOURCE = './index-google-workspace-final.html'"), 'production HTML must not runtime-fetch the source form'],
  [built.includes(`action="${endpoint}"`), 'Apps Script endpoint must remain unchanged'],
  [built.includes('<body class="unlocked">'), 'production form must render directly'],
  [built.includes('<main id="protectedContent">'), 'protected content must be directly visible'],
  [!built.includes('PASSWORD_HASH') && !built.includes('id="passwordGate"'), 'no misleading browser-side password gate'],
  [built.includes('purgeRetiredDrafts') && !built.includes('localStorage.setItem(AUTOSAVE_KEY'), 'purge legacy keys without saving field values'],
  [scripts.every((file) => built.includes(`${file}?v=${ASSET_VERSION}`)), 'all multilingual scripts must be cache-busted'],
  [built.indexOf('vipach-i18n-keyed.js') < built.indexOf('vipach-i18n-fields.js'), 'keyed core must load before field-ID translations'],
  [built.indexOf('vipach-i18n-fields.js') < built.indexOf('vipach-i18n.js'), 'field-ID translations must load before legacy sentence translator'],
  [builtFields.includes('VIPACH_I18N_FIELDS') && builtFields.includes('VIPACH_I18N_FIELDS_TAIL') && builtFields.includes('VIPACH_I18N_COMPLETION'), 'field-ID and completion migration modules are bundled into one production asset'],
  [builtLegacy.includes("parent.closest('[data-i18n-key]')"), 'legacy text translator must skip keyed-owned content'],
  [builtLegacy.includes("el.closest('[data-i18n-key]')"), 'legacy attribute translator must skip keyed-owned content'],
  [builtLegacy.includes("segments.push(next);") && builtLegacy.includes("url.searchParams.delete('lang');"), 'language switcher must route to dedicated HU/EN/DE paths'],
  [Object.entries(languagePages).every(([lang, page]) => page.includes(`<html lang="${lang}"`) && page.includes(`data-vipach-language="${lang}"`)), 'HU/EN/DE have dedicated forced-language entry points'],
  [Object.values(languagePages).every((page) => page.includes(`action="${endpoint}"`)), 'all language pages use the same Apps Script endpoint'],
  [builtHu.includes(`../vipach-i18n-keyed.js?v=${ASSET_VERSION}`) && builtEn.includes(`../vipach-i18n-keyed.js?v=${ASSET_VERSION}`) && builtDe.includes(`../vipach-i18n-keyed.js?v=${ASSET_VERSION}`), 'language pages share cache-busted root runtime assets'],
  [built.includes(newLlmHeading) && built.includes(newLlmNotice) && built.includes(newResearchConsent), 'production HU includes explicit optional LLM / Deep Research processing disclosure and consent'],
  [builtLegal.includes('LLM-based or Deep Research') && builtLegal.includes('LLM-basierte oder Deep-Research'), 'EN/DE legal runtime includes LLM / Deep Research disclosure translations']
];

let failed = false;
for (const [ok, message] of assertions) {
  if (ok) console.log('PASS:', message);
  else { console.error('FAIL:', message); failed = true; }
}
if (failed) process.exit(1);
console.log('Built static production form with dedicated /hu/, /en/ and /de/ entry points.');
