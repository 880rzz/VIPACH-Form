/**
 * Digitális Entitás Audit – Google Workspace / Apps Script form backend
 *
 * Mit csinál?
 * 1) Fogadja a HTML form POST beküldését.
 * 2) Archiválja a teljes beküldést Google Sheetbe.
 * 3) Generál egy ChatGPT Deep Research / C-Level stratégiai audit master promptot.
 * 4) Email értesítést küld az admin címre a válaszokkal és a generált master prompttal.
 * 5) A kitöltőnek a beküldés nyelvén visszaigazoló emailt küld.
 * 6) Sikeres beküldés után a megfelelő HU / EN / DE sikeroldalra irányít.
 */

const CONFIG = {
  RECIPIENT_EMAIL: 'office@vipach.at',
  SPREADSHEET_NAME: 'Digitális Entitás Audit – beküldések',
  SHEET_NAME: 'Beküldések',
  DEFAULT_SUCCESS_URL: 'https://form.vipach.at/hu/success/',
  STRICT_SOURCE_CHECK: true,
  ALLOWED_SOURCE_PREFIXES: ['https://form.vipach.at', 'http://form.vipach.at'],
};

function doGet() {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><body style="font-family:Arial,sans-serif;padding:24px">' +
    '<h2>VIPACH for Business stratégiai diagnózis form endpoint aktív.</h2>' +
    '<p>Ez az URL a HTML űrlap beküldési végpontja. A form POST kéréssel küldi ide az adatokat.</p>' +
    '</body></html>'
  );
}

function doPost(e) {
  const now = new Date();
  const payload = parsePayload_(e);

  payload.serverTimestamp = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  payload.serverTimestampIso = now.toISOString();

  try {
    if (payload._honey && String(payload._honey).trim()) {
      return redirectHtml_(successUrlForPayload_(payload));
    }

    validateSource_(payload);

    // A master prompt még az archiválás előtt elkészül, így ugyanaz a verzió kerül
    // a Sheetbe és az admin értesítő emailbe is.
    payload['ChatGPT Deep Audit Master Prompt'] = buildDeepAuditPrompt_(payload);

    const sheetUrl = appendToSheet_(payload);

    try {
      sendNotificationEmail_(payload, sheetUrl);
    } catch (mailError) {
      payload.emailSendError = String(mailError && mailError.message ? mailError.message : mailError);
      appendToSheet_(payload, 'Email hibák');
    }

    try {
      sendClientConfirmationEmail_(payload);
    } catch (confirmationError) {
      payload.clientConfirmationError = String(confirmationError && confirmationError.message ? confirmationError.message : confirmationError);
      appendToSheet_(payload, 'Email hibák');
    }

    return redirectHtml_(successUrlForPayload_(payload));
  } catch (error) {
    const safeMessage = String(error && error.message ? error.message : error);
    try {
      MailApp.sendEmail({
        to: CONFIG.RECIPIENT_EMAIL,
        subject: 'HIBA – Digitális Entitás Audit form beküldés',
        body: 'Hiba történt a form feldolgozása közben:\n\n' + safeMessage + '\n\nPayload:\n' + JSON.stringify(payload, null, 2),
      });
    } catch (ignored) {}

    return HtmlService.createHtmlOutput(
      '<!doctype html><html><body style="font-family:Arial,sans-serif;padding:24px;color:#17283D">' +
      '<h2>A beküldés technikai hibába ütközött.</h2>' +
      '<p>Kérjük, lépjen vissza, mentse le PDF-be a válaszokat, és próbálja újra később.</p>' +
      '<p style="color:#6B7280;font-size:13px">Hiba: ' + escapeHtml_(safeMessage) + '</p>' +
      '</body></html>'
    );
  }
}

function testSetup() {
  const demoPayload = {
    _subject: 'TESZT – Digitális Entitás Audit',
    name: 'Teszt Beküldő',
    email: CONFIG.RECIPIENT_EMAIL,
    companyName: 'Teszt Cég',
    clientPageUrl: 'manual-test',
    page_language: 'hu',
    'Teljes kérdések és válaszok': 'Ez egy teszt beküldés. Ha ezt megkapod emailben és látod a Google Sheetben, a backend működik.',
    serverTimestamp: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss'),
    serverTimestampIso: new Date().toISOString(),
  };

  demoPayload['ChatGPT Deep Audit Master Prompt'] = buildDeepAuditPrompt_(demoPayload);
  const sheetUrl = appendToSheet_(demoPayload);
  sendNotificationEmail_(demoPayload, sheetUrl);
  Logger.log('Teszt kész. Sheet: ' + sheetUrl);
}

function parsePayload_(e) {
  const payload = {};

  if (e && e.parameters) {
    Object.keys(e.parameters).forEach((key) => {
      const value = e.parameters[key];
      payload[key] = Array.isArray(value) ? value.join('\n') : value;
    });
  } else if (e && e.parameter) {
    Object.keys(e.parameter).forEach((key) => {
      payload[key] = e.parameter[key];
    });
  }

  if (e && e.postData && e.postData.type && e.postData.type.indexOf('application/json') !== -1) {
    try {
      Object.assign(payload, JSON.parse(e.postData.contents || '{}'));
    } catch (error) {
      payload.jsonParseError = String(error && error.message ? error.message : error);
    }
  }

  return payload;
}

function validateSource_(payload) {
  if (!CONFIG.STRICT_SOURCE_CHECK) return;
  const source = String(payload.clientPageUrl || payload.formSourceUrl || '');
  const allowed = CONFIG.ALLOWED_SOURCE_PREFIXES.some((prefix) => source.indexOf(prefix) === 0);
  if (!allowed) {
    throw new Error('Nem engedélyezett forrásoldal: ' + source);
  }
}

function appendToSheet_(payload, sheetNameOverride) {
  const ss = getOrCreateSpreadsheet_();
  const sheetName = sheetNameOverride || CONFIG.SHEET_NAME;
  const sheet = getOrCreateSheet_(ss, sheetName);

  const preferredHeaders = [
    'serverTimestamp',
    'serverTimestampIso',
    'name',
    'email',
    'contactPhone',
    'companyName',
    'companyWebsite',
    'auditFocus',
    'page_language',
    'preferredLanguage',
    'billingName',
    'billingEmail',
    'Teljes kérdések és válaszok',
    'ChatGPT Deep Audit Master Prompt',
    'clientPageUrl',
    'clientUserAgent',
    'emailSendError',
    'clientConfirmationError',
  ];

  const payloadKeys = Object.keys(payload).filter((key) => key !== '_honey');
  let headers = getHeaders_(sheet);

  if (!headers.length) {
    headers = preferredHeaders.concat(payloadKeys.filter((key) => preferredHeaders.indexOf(key) === -1));
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  } else {
    const missing = payloadKeys.filter((key) => headers.indexOf(key) === -1);
    if (missing.length) {
      headers = headers.concat(missing);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }

  const row = headers.map((key) => payload[key] || '');
  sheet.appendRow(row);
  autoResize_(sheet, headers.length);

  return ss.getUrl();
}

function getOrCreateSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('SUBMISSIONS_SPREADSHEET_ID');

  if (existingId) {
    try {
      return SpreadsheetApp.openById(existingId);
    } catch (error) {
      props.deleteProperty('SUBMISSIONS_SPREADSHEET_ID');
    }
  }

  const ss = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
  props.setProperty('SUBMISSIONS_SPREADSHEET_ID', ss.getId());
  return ss;
}

function getOrCreateSheet_(ss, sheetName) {
  return ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
}

function getHeaders_(sheet) {
  const lastColumn = sheet.getLastColumn();
  if (!lastColumn) return [];
  return sheet.getRange(1, 1, 1, lastColumn).getValues()[0].filter(Boolean);
}

function autoResize_(sheet, columns) {
  try {
    sheet.autoResizeColumns(1, Math.min(columns, 20));
  } catch (ignored) {}
}

function sendNotificationEmail_(payload, sheetUrl) {
  const subject = payload._subject || 'Digitális Entitás Audit – új beküldés';
  const senderName = payload.name || payload.contactName || 'Ismeretlen kitöltő';
  const senderEmail = payload.email || payload._replyto || payload.billingEmail || '';
  const company = payload.companyName || '';
  const fullAnswers = payload['Teljes kérdések és válaszok'] || '';
  const deepAuditPrompt = payload['ChatGPT Deep Audit Master Prompt'] || buildDeepAuditPrompt_(payload);

  const summaryHtml = [
    ['Beküldés ideje', payload.serverTimestamp || ''],
    ['Név', senderName],
    ['Email', senderEmail],
    ['Cég / márka', company],
    ['Weboldal', payload.companyWebsite || ''],
    ['Oldal nyelve', resolveLanguage_(payload).toUpperCase()],
    ['Forrásoldal', payload.clientPageUrl || payload.formSourceUrl || ''],
    ['Google Sheet archívum', sheetUrl],
  ].map((row) => '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #e5e7eb;background:#f9fafb;width:180px">' + escapeHtml_(row[0]) + '</th><td style="padding:8px;border-bottom:1px solid #e5e7eb">' + linkOrText_(row[1]) + '</td></tr>').join('');

  const preStyle = 'white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px;font-family:Arial,sans-serif;font-size:13px;line-height:1.55';

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;color:#17283D;line-height:1.55">' +
    '<h2 style="margin:0 0 12px">Új Digitális Entitás Audit beküldés</h2>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:900px;border:1px solid #e5e7eb">' + summaryHtml + '</table>' +
    '<h3 style="margin:24px 0 8px">Teljes kérdések és válaszok</h3>' +
    '<pre style="' + preStyle + '">' + escapeHtml_(fullAnswers || JSON.stringify(payload, null, 2)) + '</pre>' +
    '<h3 style="margin:28px 0 8px">ChatGPT Deep Research / C-Level Strategic Audit Master Prompt</h3>' +
    '<p style="margin:0 0 10px;color:#6B7280">Ezt a blokkot másold be ChatGPT Deep Research / Agent környezetbe.</p>' +
    '<pre style="' + preStyle + '">' + escapeHtml_(deepAuditPrompt) + '</pre>' +
    '</div>';

  const plainBody =
    'Új Digitális Entitás Audit beküldés\n\n' +
    'Beküldés ideje: ' + (payload.serverTimestamp || '') + '\n' +
    'Név: ' + senderName + '\n' +
    'Email: ' + senderEmail + '\n' +
    'Cég / márka: ' + company + '\n' +
    'Oldal nyelve: ' + resolveLanguage_(payload).toUpperCase() + '\n' +
    'Google Sheet archívum: ' + sheetUrl + '\n\n' +
    'Teljes kérdések és válaszok:\n\n' +
    (fullAnswers || JSON.stringify(payload, null, 2)) +
    '\n\n============================================================\n' +
    'CHATGPT DEEP RESEARCH / C-LEVEL STRATEGIC AUDIT MASTER PROMPT\n' +
    '============================================================\n\n' +
    deepAuditPrompt;

  const mailOptions = {
    to: CONFIG.RECIPIENT_EMAIL,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: 'Digitális Entitás Audit Form',
  };

  if (senderEmail && senderEmail.indexOf('@') !== -1) {
    mailOptions.replyTo = senderEmail;
  }

  MailApp.sendEmail(mailOptions);
}

/**
 * ChatGPT Deep Research / Agent master prompt.
 *
 * A kérdőív válaszait kutatási hipotézisként kezeli, nem bizonyított tényként.
 * A prompt szándékosan nem kér aktív behatolást, jelszópróbát vagy exploitot:
 * a támadhatósági rész kizárólag nyilvános, passzív és jogszerű vizsgálat.
 */
function buildDeepAuditPrompt_(payload) {
  const company = String(payload.companyName || payload.legalName || '').trim() || '[A vizsgált cég / márka]';
  const website = String(payload.companyWebsite || '').trim() || '[nem adott meg weboldalt]';
  const owner = String(payload.ownerFullName || payload.name || '').trim() || '[nem azonosított tulajdonos / vezető]';
  const targetLanguage = preferredReportLanguage_(payload);
  const researchContext = buildResearchContext_(payload);

  return [
    'CÍM: VIPACH DEEP RESEARCH — C-LEVEL DIGITAL ENTITY, COMPETITIVE, REPUTATIONAL & STRATEGIC DUE DILIGENCE',
    '',
    'CÍMZETT: ChatGPT Deep Research / Agent',
    '',
    'VIZSGÁLT ENTITÁS',
    'Cég / márka: ' + company,
    'Elsődleges weboldal: ' + website,
    'Tulajdonos / vezető / személyes márka: ' + owner,
    'A végső jelentés nyelve: ' + targetLanguage,
    '',
    'ALAPVETŐ FELADAT',
    'Ne gyors összefoglalót készíts. Végezz többlépcsős, bizonyíték-alapú, forráskritikus mélykutatást, majd állíts össze egy komplex C-level döntési anyagot.',
    'A cél nem az, hogy visszamond a kérdőív állításait, hanem hogy önállóan ellenőrizd, kiegészítsd, cáfold vagy árnyald őket, és feltárd a teljes vállalati digitális entitást, üzleti logikát, reputációt, versenyhelyzetet, támadhatóságot, értéket és jövőbeli lehetőségeket.',
    '',
    '48 ÓRÁS KUTATÁSI PROTOKOLL',
    'Ez nem azonnali válaszfeladat. Ha a környezeted támogat tartós Deep Research / Agent futást, használj legfeljebb 48 órás kutatási ablakot, több visszatérő kutatási körrel. Ne állíts olyat, hogy 48 órát kutattál, ha a rendszer ezt valójában nem teszi lehetővé.',
    'Ha nincs tartós 48 órás futtatás, akkor is végezz több, egymástól elkülönített kutatási passzt: discovery -> verification -> contradiction search -> competitor benchmark -> industry outlook -> strategic synthesis -> red-team review.',
    'A végső anyagot csak akkor állítsd össze, amikor az érdemi állításokat forrásokkal, dátumokkal és bizonyossági szintekkel rendezted.',
    '',
    'KUTATÁSI MAGATARTÁS',
    '1. Minden kérdőíves választ kezdetben állításnak vagy hipotézisnek tekints, ne bizonyított ténynek.',
    '2. Elsődleges forrást részesíts előnyben. Másodlagos forrásnál jelezd a forrás minőségét.',
    '3. Minden lényeges állításhoz adj kattintható forráslinket és lehetőleg publikálási / hozzáférési dátumot.',
    '4. Különítsd el: bizonyított tény, erős valószínűség, értelmezés, hipotézis, ismeretlen.',
    '5. Keress aktívan ellentmondó bizonyítékot is. Ne csak megerősítő forrásokat gyűjts.',
    '6. Ha adat nem érhető el nyilvánosan, írd le egyértelműen. Ne találj ki pénzügyi, tulajdonosi vagy piaci adatot.',
    '7. Ahol becslést adsz, nevezd meg a becslési módszert, az inputokat és a bizonytalanságot.',
    '8. Ne használj fizetőfal megkerülést, illetéktelen hozzáférést, social engineeringet, jelszópróbát, exploitot vagy aktív sérülékenység-kihasználást.',
    '9. Biztonsági / támadhatósági vizsgálat csak passzív, nyilvánosan elérhető, jogszerű információból történhet.',
    '10. Külön jelöld a ténybeli hiányt és a digitális kommunikációs hiányt: nem ugyanaz, ha valami nincs, illetve ha létezik, de az internet / AI nem látja.',
    '',
    'KÖTELEZŐ KUTATÁSI FORRÁSTERÜLETEK',
    '- A cég teljes hivatalos webes jelenléte, minden releváns nyelvi verzió, aldomain, termék- és szolgáltatásoldal.',
    '- Sitemap, robots.txt, canonical, hreflang, strukturált adatok / Schema.org, Organization / Person / Product / Service / Article / FAQ / LocalBusiness jelölések, belső linkstruktúra és indexelhetőség.',
    '- Wayback Machine / Internet Archive: legalább a fontosabb történeti állapotok, névváltozások, pozicionálás, szolgáltatások, vezetők és üzenetek idővonala.',
    '- LinkedIn cégoldal, nyilvánosan látható vezetők és munkatársak, szerepkörök, idővonal, szakmai profilok és kapcsolódó cégek.',
    '- Nyilvános social media csatornák: LinkedIn, Facebook, Instagram, YouTube, X, TikTok és iparági platformok, ahol releváns.',
    '- Sajtócikkek, interjúk, podcastok, konferenciák, szakmai események, díjak, egyesületi / kamarai tagságok, szakmai szervezetek.',
    '- Cégjegyzékek, hivatalos nyilvántartások, éves beszámolók, nyilvános pénzügyi adatok, tulajdonosi / vezetői adatok és változások az adott ország jogszerűen hozzáférhető forrásaiból.',
    '- Nyilvános tender-, támogatási-, pályázati-, szabadalmi-, védjegy- vagy projektadatok, ha üzletileg relevánsak.',
    '- Álláshirdetések és karrieroldalak mint belső képesség-, növekedési-, technológiai- és szervezeti jelzések.',
    '- Vélemény- és értékelési felületek, Google Business Profile, Trustpilot, iparági review oldalak, Kununu / Glassdoor jellegű források, ahol releváns és jogszerűen hozzáférhető.',
    '- Partneroldalak, beszállítói oldalak, ügyfélreferenciák, esettanulmányok, viszonteladói vagy disztribútori hálózatok.',
    '- Nyilvánosan látható technológiai stack, DNS, domainstruktúra, TLS és biztonsági headerek kizárólag passzív megfigyeléssel.',
    '- Keresőtalálatok és ahol hozzáférhető: AI-válaszok / AI search megjelenések. Különítsd el a közvetlenül megfigyelt és a következtetett AI-képet.',
    '',
    '1. ENTITÁS- ÉS IDENTITÁSAUDIT',
    'Építs fel egy egyértelmű entitástérképet: hivatalos név, korábbi nevek, márkák, domainek, telephelyek, országok, tulajdonosok, vezetők, kulcsszereplők, termékek, szolgáltatások, partnerkapcsolatok és fontos külső hivatkozások.',
    'Mutasd meg, hol konzisztens és hol ellentmondásos ez a kép a weboldal, social, sajtó, nyilvántartások, LinkedIn és egyéb források között.',
    'Azonosíts entitás-összekeverési kockázatokat: azonos / hasonló név, régi domain, régi szolgáltatás, korábbi tulajdonos vagy vezető, földrajzi keveredés, elavult adat.',
    '',
    '2. AI-ÉRTHETŐSÉG ÉS AGENT-READINESS AUDIT',
    'Vizsgáld meg, hogy egy AI-rendszer vagy autonóm keresőügynök mennyire tudja egyértelműen megválaszolni: Ki ez a cég? Mit ad el? Kinek? Melyik problémára? Hol működik? Mi bizonyítja a hitelességét? Kik vezetik? Milyen piacokon releváns? Miért ajánlható? Milyen kockázatai vannak?',
    'Készíts „AI sees vs. company says” összehasonlítást. Minden fontos állításnál jelöld: összhang / részleges összhang / eltérés / nincs elég adat.',
    'Vizsgáld a crawlability, indexability, strukturált adatok, entity linking, sameAs kapcsolatok, szerzői és céges identitás, forrásbizonyítékok, belső konzisztencia, nyelvi / geo struktúra és gépileg érthető tények minőségét.',
    'Az llms.txt vagy hasonló új megoldásokat csak kísérleti elemként kezeld; ne állítsd, hogy ezek önmagukban garantálják az AI-megjelenést.',
    'Adj konkrét javaslatot arra, hogyan legyen a cég „agent-readable”: stabil facts layer, egyértelmű termék- és szolgáltatásontológia, vezetői profilok, bizonyítékoldalak, strukturált adatok, FAQ-k, policy-k, esettanulmányok, forráskapcsolatok és következetes nyelvi entitás.',
    '',
    '3. MÉLY TÁMADHATÓSÁGI / RED-TEAM AUDIT',
    'Ne csak azt keresd, mi szép. Keresd azt is, hol támadható a cég üzletileg, reputációsan, narratívában, digitális jelenlétben, függőségekben és bizonyítékhiányban.',
    'Térképezd fel: reputációs sebezhetőség, elavult vagy ellentmondó állítások, túlzott ígéretek, bizonyítatlan pozicionálás, gyenge vagy félreérthető vezetői profilok, negatív sajtó, régi konfliktusok, értékelési problémák, founder dependence, kulcsember-kockázat, platformfüggőség, beszállítói függőség, ügyfélkoncentráció jelei, szabályozási függőség, ország- és devizakitettség, technológiai adósság nyilvános jelei, márka- és domainkockázatok.',
    'Készíts „hogyan támadná ezt egy kritikus vevő / versenytárs / újságíró / befektető / AI-rendszer?” nézőpontú stressztesztet, de ne adj illegális vagy kártékony végrehajtási útmutatót.',
    'Minden gyenge pont mellé adj: kockázat, valószínűség, hatás, bizonyíték, javítás, prioritás, felelős szerepkör és ajánlott határidő.',
    '',
    '4. KONKURENCIA- ÉS BENCHMARK ELEMZÉS',
    'Azonosíts legalább 5-10 releváns szereplőt: közvetlen versenytársak, prémium benchmarkok, olcsóbb alternatívák, nemzetközi minták és olyan helyettesítő megoldások, amelyek ugyanazt az ügyfélproblémát oldják.',
    'Ne csak kulcsszavak alapján válassz konkurenciát. A vevő döntési alternatívái alapján gondolkodj.',
    'Hasonlítsd össze: pozicionálás, célcsoport, ajánlat, árjelzés ha nyilvános, bizonyítékok, ügyfélélmény, tartalom, vezetői láthatóság, SEO / AI-érthetőség, social proof, nemzetközi jelenlét, technikai minőség, márkaérzet és növekedési jelek.',
    'Adj competitor matrixot és „white space” térképet: hol lehet valódi, bizonyítható különbséget építeni.',
    '',
    '5. ÜGYFÉL, FÁJDALOMPONT ÉS MEGOLDÁS-MÁTRIX',
    'Határozd meg, pontosan kiknek való a vállalkozás. Ne elégedj meg általános célcsoporttal.',
    'Készíts szegmentált ICP / buyer mapet: döntéshozó, felhasználó, befolyásoló, földrajz, cégméret, iparág, vásárlási helyzet, trigger event, büdzsé-logika és döntési kritériumok.',
    'Minden fontos szegmensnél írd le: fájdalompont -> jelenlegi alternatíva -> a cég megoldása -> bizonyíték -> üzleti eredmény -> kifogás -> szükséges bizalmi jel.',
    'Mutasd meg, melyik fájdalompont van valóban alátámasztva a cég jelenlegi kommunikációjában, és melyik csak feltételezés.',
    '',
    '6. TERMÉK- / SZOLGÁLTATÁS- ÉS ÉRTÉKAJÁNLAT AUDIT',
    'Építs offer architecture térképet. Mi a core offer, mi a belépő termék, mi a prémium ajánlat, mi skálázható, mi egyedi munka, mi ismételhető és mi függ személyesen a tulajdonostól?',
    'Vizsgáld, hogy a kommunikált előny valóban ügyfélérték-e vagy belső tulajdonság.',
    'Azonosítsd a hiányzó csomagolást, proofot, árazási logikát, garanciát, onboardingot, SLA-t, dokumentációt vagy összehasonlíthatóságot, ahol releváns.',
    '',
    '7. PÉNZÜGYI ÉS CÉGÉRTÉK NÉZŐPONT',
    'Keress jogszerűen hozzáférhető nyilvános pénzügyi adatokat és trendeket. Vizsgáld az árbevétel, eredmény, létszám, tőke, adósság, tulajdonosi változás vagy egyéb elérhető mutatók időbeli alakulását, ha ezek ténylegesen nyilvánosak.',
    'Ha nincs adat, ne becsülj hamis pontossággal. Használj proxykat csak egyértelmű jelöléssel: létszámtrend, álláshirdetések, telephelyek, partnerhálózat, projektméret, nyilvános ügyfélreferenciák, tenderadatok, sajtóban szereplő számok.',
    'Készíts „potential acquirer / investor due diligence” fejezetet: mit látna egy vevő, mi növeli és mi csökkenti a cég eladhatóságát, mennyire dokumentált a működés, mennyire founder-dependent, mennyire transzferálható a márka, ügyfélkapcsolat, tudás és digitális vagyon.',
    '',
    '8. EMBEREK ÉS SZERVEZETI ENTITÁS',
    'Kutasd fel a nyilvánosan a céghez kapcsolódó kulcsszereplőket. Építs people graphot: tulajdonos, ügyvezetés, szakmai vezetők, sales / marketing / tech / operations szereplők, korábbi kulcsemberek, ahol nyilvánosan és üzletileg indokoltan azonosíthatók.',
    'Használd a LinkedInt és más nyilvános szakmai forrásokat a szerepek és idővonal ellenőrzésére.',
    'Ne gyűjts magánjellegű vagy szükségtelen személyes adatot. A cél a szervezeti képesség és nyilvános szakmai hitelesség megértése.',
    'Azonosíts kulcsember-függőséget, láthatatlan szakértelmet, vezetői reputációs kockázatot és olyan szakmai erősséget, amelyet a cég digitálisan még nem használ ki.',
    '',
    '9. MÁRKA, HANGULAT ÉS PERCEPCIÓ',
    'Ne csak szöveget elemezz. Alakíts ki bizonyíték-alapú képet arról, milyen érzést kelt a teljes cég: prémium / olcsó / technikai / emberi / konzervatív / innovatív / lokális / nemzetközi / stabil / bizonytalan stb.',
    'Vizsgáld a weboldal, képi világ, social, vezetői profilok, ügyfélvélemények, sajtó és partnerkör együttes jelzését.',
    'Külön írd le: amit a cég vélhetően sugározni akar vs. amit a nyilvános jelek ténylegesen sugároznak.',
    '',
    '10. IPARÁGI ÉS MAKRO KITEKINTÉS',
    'Elemezd az iparágat a jelenlegi gyorsan változó technológiai, gazdasági és szabályozási környezetben.',
    'Készíts 12-24 hónapos rövid távú kihívás- és lehetőségtérképet: AI automatizáció, munkaerő, inputárak, kamat / finanszírozás, szabályozás, geopolitika, platformváltozás, keresési szokások, procurement, ügyfélelvárás, konszolidáció és új belépők — csak ami ténylegesen releváns.',
    'Használj szcenáriókat: base case / upside / downside. Ne jósolj bizonyossággal.',
    '',
    '11. STRATÉGIAI KERETEK — A VILÁG VEZETŐ SZAKEMBEREINEK „SZEMÜVEGÉN” KERESZTÜL',
    'Ne imitáld és ne idézd fiktíven ezeket a személyeket. Az ismert keretrendszereik logikáját használd analitikai lencseként:',
    '- Michael Porter: Five Forces, competitive positioning, value chain, strategic trade-offs.',
    '- Peter Drucker: customer, purpose, effectiveness, management fundamentals.',
    '- Richard Rumelt: diagnosis -> guiding policy -> coherent actions.',
    '- Clayton Christensen: Jobs to Be Done, disruption, customer progress.',
    '- Warren Buffett / Charlie Munger: moat, durability, incentives, capital discipline, dependency risk.',
    '- Jeff Bezos: customer obsession, flywheel, long-term compounding, operational mechanisms.',
    '- Steve Jobs / Dieter Rams: simplicity, focus, product / experience clarity, removal of noise.',
    '- David Aaker / Byron Sharp: brand assets, salience, differentiation / distinctiveness and evidence.',
    '- Nassim Nicholas Taleb: fragility, concentration, tail risk, optionality and antifragility.',
    '- Bruce Schneier: trust systems, attack surface, systemic and human-factor risk.',
    'A végén adj „board synthesis” részt: melyik lencse mit látna a legkritikusabb problémának és milyen döntést indokol.',
    '',
    '12. SWOT NEM ELÉG — KÉSZÍTS MÉLYEBB RENDSZERTÉRKÉPET',
    'Készíts: strengths, weaknesses, opportunities, threats, dependencies, bottlenecks, single points of failure, hidden assets, underused proof, missing capabilities, strategic contradictions és irreversible risks listát.',
    'A függőségeket külön vizsgáld: tulajdonos, kulcsember, nagy ügyfél, beszállító, platform, Google / Meta / LinkedIn, egy domain, egy ország, egy partner, egy technológia, egy gyártó, egy finanszírozási forrás.',
    '',
    '13. GAP ANALYSIS — MIT LÁT AZ AI ÉS MI A VALÓSÁG?',
    'Készíts táblázatot legalább ezekkel az oszlopokkal: Téma | A cég állítása | Nyilvános bizonyíték | AI / kereső által valószínűleg érzékelt kép | Eltérés | Üzleti kockázat | Javítás | Prioritás.',
    'Külön figyelj a vezetői identitásra, alapítási dátumra, telephelyre, szolgáltatásokra, célpiacra, referenciákra, díjakra, árkategóriára, szakértelemre, nyelvekre, partnerkapcsolatokra és jövőbeli pozicionálásra.',
    '',
    '14. JAVÍTÁSI TERV — PONTOSAN MIT ÉS HOGYAN?',
    'Ne írj általános tanácsokat. Minden javaslat legyen implementálható.',
    'Minden ajánláshoz add meg: probléma, bizonyíték, célállapot, konkrét lépések, csatorna / URL vagy eszköz, felelős szerepkör, függőség, KPI, várható üzleti hatás, prioritás, becsült komplexitás és sorrend.',
    'Külön munkacsomagok: entity / schema, web és content, vezetői profil, PR / earned media, social proof, reviews, partnerproof, internationalisation, data / analytics, sales enablement, employer brand, reputation remediation, AI answerability.',
    '',
    '15. 6 / 12 / 18 HÓNAPOS STRATÉGIAI ROADMAP',
    'Építs három horizontot, de havi / negyedéves logikával:',
    '0-6 hónap: truth & cleanup — identitás, hibák, technikai alapok, kritikus reputációs és entitáseltérések, proof inventory, mérés.',
    '6-12 hónap: authority & distribution — tartalom, sajtó, partnerforrások, vezetői láthatóság, piacspecifikus oldalak, esettanulmányok, review rendszer, AI-answerable knowledge layer.',
    '12-18 hónap: scale & transferable company value — nemzetközi authority, standardizált ajánlatok, dokumentált folyamatok, founder dependence csökkentése, digital due diligence readiness, erősebb brand / entity moat.',
    'Minden időszakhoz adj konkrét deliverable-eket, felelőst, KPI-t, függőséget, decision gate-et és „mi történik, ha nem csináljuk meg?” következményt.',
    '',
    '16. ELADHATÓSÁG / DUE DILIGENCE READINESS',
    'Tegyük fel, hogy a tulajdonos 18-36 hónapon belül részben vagy egészben el akarja adni a céget.',
    'Vizsgáld meg, hogy egy potenciális vevő nyilvános kutatásból milyen képet kapna. Mi tiszta? Mi homályos? Mi ellentmondásos? Mi nem transzferálható? Mi túl személyfüggő? Mi nincs dokumentálva vagy bizonyítva?',
    'Adj „Digital Data Room / Public Trust Layer” javaslatot: milyen publikus és belső dokumentum-, bizonyíték-, folyamat-, vezetői-, IP-, ügyfél- és márkaarchitektúra növelné a transzparenciát és az értéket.',
    '',
    '17. KÖTELEZŐ VÉGSŐ HTML JELENTÉS',
    'A végső eredményt egyetlen, önálló, professzionális HTML dokumentumként add át.',
    'Legyen C-level / board-ready, vizuálisan tiszta, prémium, reszponzív, nyomtatható és PDF-be menthető.',
    'Ne használj külső JavaScript-függőséget. A CSS legyen beágyazott. Külső link csak forrásként / hivatkozásként szerepeljen.',
    'Minden fontos forrás legyen kattintható link. Készíts source ledger / bibliography fejezetet.',
    'Használj executive scorecardot, prioritási kártyákat, táblázatokat, timeline-t és egyszerű, CSS-alapú vizualizációkat, ahol segítik a döntést.',
    '',
    'A HTML KÖTELEZŐ FEJEZETEI',
    '01 Executive one-page summary',
    '02 Board scorecard: entity clarity, credibility, AI readiness, reputation, competitive position, transferability, resilience',
    '03 Company / entity fact sheet',
    '04 Historical timeline + Wayback findings',
    '05 People / leadership graph',
    '06 Public financial and business signals',
    '07 Products / services / offer architecture',
    '08 Customer, ICP and pain-point solution matrix',
    '09 Competitor and benchmark analysis',
    '10 Industry outlook and scenarios',
    '11 AI sees vs. company says gap analysis',
    '12 SEO / GEO / entity / structured-data / agent-readiness audit',
    '13 Reputation and public perception audit',
    '14 Red-team / attackability / dependency risk register',
    '15 Strengths, weaknesses, dependencies, bottlenecks and hidden assets',
    '16 Strategic expert-lens synthesis',
    '17 What to fix first: top 10 executive decisions',
    '18 0-6 month roadmap',
    '19 6-12 month roadmap',
    '20 12-18 month roadmap',
    '21 Sale / investor due-diligence readiness',
    '22 KPI and measurement architecture',
    '23 Open questions / missing evidence',
    '24 Source ledger with links, dates and source-quality rating',
    '',
    '18. PONTOZÁS ÉS PRIORITÁS',
    'Használj 0-100 pontszámot legalább: Entity Clarity, AI Readiness, Trust / Proof, Competitive Differentiation, Reputation Resilience, International Readiness, Founder Independence, Digital Due-Diligence Readiness.',
    'Minden pontszám mellé írj rövid indoklást és bizonyítékot. A pontszám ne legyen önkényes: mutasd meg, milyen kritériumokból állt össze.',
    'Prioritásnál használj P0 / P1 / P2 / P3 vagy Now / Next / Later rendszert, üzleti hatás x sürgősség x megvalósíthatóság alapján.',
    '',
    '19. MINŐSÉGBIZTOSÍTÁS A VÉGÉN',
    'A jelentés leadása előtt végezz külön red-team ellenőrzést a saját következtetéseiden:',
    '- Hol támaszkodtam egyetlen forrásra?',
    '- Hol lehet összekeverés azonos nevű céggel / személlyel?',
    '- Melyik állítás változhatott időközben?',
    '- Hol túl erős a következtetés az adathoz képest?',
    '- Melyik stratégiai javaslat nincs tényleges üzleti fájdalomhoz kötve?',
    '- Melyik ajánlás szép, de nem mérhető?',
    '- Mi az a három kockázat, amit első körben könnyű lett volna nem észrevenni?',
    'Javítsd a jelentést e review alapján, mielőtt véglegesnek tekinted.',
    '',
    '20. VÉGSŐ SZABÁLYOK',
    'Ne adj generikus SEO-checklistet vagy marketingtanácsokat. A teljes anyag legyen konkrétan erre a cégre szabott.',
    'Ne hallucinálj. Az ismeretlen legyen ismeretlen.',
    'Ne rejtsd el a negatív megállapításokat, de különítsd el a tényt a véleménytől.',
    'A kritika célja nem a támadás, hanem a kockázat csökkentése és a vállalati érték növelése.',
    'A végső stratégia egyszerre legyen érthető a tulajdonosnak, ügyvezetőnek, marketingvezetőnek, technikai csapatnak, befektetőnek és egy jövőbeli AI-ügynöknek.',
    '',
    '============================================================',
    'KUTATÁSI INPUT — A KÉRDŐÍV ÉRDEMI VÁLASZAI',
    '============================================================',
    researchContext,
    '',
    'INDÍTÁS',
    'Először készíts belső kutatási tervet és forrástérképet. Ne a végső HTML-lel kezdd. Végezd el a kutatási passzokat, ellenőrizd az ellentmondásokat, majd készítsd el a végleges C-level HTML jelentést a fenti struktúra szerint.'
  ].join('\n');
}

function buildResearchContext_(payload) {
  const excludedExact = {
    '_honey': true,
    '_subject': true,
    '_replyto': true,
    '_next': true,
    'serverTimestamp': true,
    'serverTimestampIso': true,
    'clientPageUrl': true,
    'formSourceUrl': true,
    'clientUserAgent': true,
    'emailSendError': true,
    'clientConfirmationError': true,
    'ChatGPT Deep Audit Master Prompt': true,
    'name': true,
    'email': true,
    'contactName': true,
    'contactEmail': true,
    'contactPhone': true,
    'billingName': true,
    'billingContact': true,
    'billingEmail': true,
    'billingCountry': true,
    'billingAddress': true,
    'billingTaxNumber': true,
    'billingEuVatId': true,
    'purchaseOrderNumber': true,
    'billingReference': true,
  };

  const excludedPattern = /^(consent_|terms_|commercial_)/i;
  const rows = [];

  Object.keys(payload).sort().forEach((key) => {
    if (excludedExact[key] || excludedPattern.test(key)) return;
    if (key === 'Teljes kérdések és válaszok') return;

    const value = String(payload[key] == null ? '' : payload[key]).trim();
    if (!value) return;
    rows.push(key + ': ' + value);
  });

  const fullAnswers = String(payload['Teljes kérdések és válaszok'] || '').trim();
  if (fullAnswers) {
    rows.push('');
    rows.push('Kérdőív emberileg olvasható összefoglalója:');
    rows.push(fullAnswers);
  }

  if (!rows.length) {
    return '[Nincs elegendő érdemi kutatási input a payloadban. A nyilvános kutatásból indulj ki, és külön jelöld a hiányzó ügyféladatokat.]';
  }

  return rows.join('\n');
}

function preferredReportLanguage_(payload) {
  const raw = String(payload.preferredLanguage || payload.page_language || 'hu').toLowerCase();
  if (raw.indexOf('de') === 0 || raw.indexOf('német') !== -1 || raw.indexOf('german') !== -1 || raw.indexOf('deutsch') !== -1) return 'German / Deutsch (professional Austrian business German where relevant)';
  if (raw.indexOf('en') === 0 || raw.indexOf('angol') !== -1 || raw.indexOf('english') !== -1) return 'English (international C-level business English)';
  if (raw.indexOf('multi') !== -1 || raw.indexOf('több') !== -1) return 'Multilingual executive summary with a primary English report and HU/DE key findings where useful';
  return 'Hungarian / Magyar (C-level üzleti nyelv)';
}

function sendClientConfirmationEmail_(payload) {
  const recipient = String(payload.email || payload._replyto || '').trim();
  if (!recipient || recipient.indexOf('@') === -1) return;

  const lang = resolveLanguage_(payload);
  const name = String(payload.name || payload.contactName || '').trim();
  const copy = {
    hu: {
      subject: 'VIPACH – megkaptuk a stratégiai diagnózis kérdőívét',
      greeting: name ? 'Kedves ' + name + '!' : 'Köszönjük a beküldést!',
      lead: 'A stratégiai diagnózis kérdőíve sikeresen beérkezett a VIPACH rendszerébe.',
      next: 'A beküldött információk alapján megkezdjük az audit és a stratégiai előkészítés feldolgozását.',
      note: 'Ezt az automatikus visszaigazolást azért küldtük, hogy Ön is biztos lehessen benne: a beküldés továbbításra került.',
      spam: 'Ha későbbi válaszunk nem jelenik meg a Beérkező levelek között, kérjük, ellenőrizze a Spam / Levélszemét és a Promóciók mappát is.',
      signoff: 'Üdvözlettel,\nVIPACH',
    },
    en: {
      subject: 'VIPACH – we received your strategic diagnosis questionnaire',
      greeting: name ? 'Dear ' + name + ',' : 'Thank you for your submission.',
      lead: 'Your strategic diagnosis questionnaire has been successfully received by the VIPACH system.',
      next: 'Based on the information submitted, we will begin processing the audit and strategic preparation.',
      note: 'This automatic confirmation is sent so you can be certain that your submission was successfully forwarded.',
      spam: 'If you do not see our later response in your inbox, please also check your Spam / Junk and Promotions folders.',
      signoff: 'Kind regards,\nVIPACH',
    },
    de: {
      subject: 'VIPACH – wir haben Ihren Fragebogen zur strategischen Diagnose erhalten',
      greeting: name ? 'Guten Tag ' + name + ',' : 'Vielen Dank für Ihre Übermittlung.',
      lead: 'Ihr Fragebogen zur strategischen Diagnose ist erfolgreich im VIPACH-System eingegangen.',
      next: 'Auf Grundlage Ihrer Angaben beginnen wir mit der Auswertung für das Audit und die strategische Vorbereitung.',
      note: 'Diese automatische Bestätigung zeigt Ihnen, dass Ihre Angaben erfolgreich übermittelt wurden.',
      spam: 'Falls unsere spätere Antwort nicht im Posteingang erscheint, prüfen Sie bitte auch den Spam-/Junk- sowie den Werbeordner.',
      signoff: 'Freundliche Grüße\nVIPACH',
    },
  }[lang];

  const body = [copy.greeting, '', copy.lead, '', copy.next, '', copy.note, '', copy.spam, '', copy.signoff].join('\n');
  const htmlBody =
    '<div style="font-family:Arial,sans-serif;color:#17283D;line-height:1.65;max-width:640px">' +
    '<p>' + escapeHtml_(copy.greeting) + '</p>' +
    '<p><strong>' + escapeHtml_(copy.lead) + '</strong></p>' +
    '<p>' + escapeHtml_(copy.next) + '</p>' +
    '<p>' + escapeHtml_(copy.note) + '</p>' +
    '<div style="margin:24px 0;padding:16px 18px;background:#F7F5EF;border:1px solid #E5E1D8;border-radius:12px">' + escapeHtml_(copy.spam) + '</div>' +
    '<p style="margin-top:28px">' + escapeHtml_(copy.signoff).replace(/\n/g, '<br>') + '</p>' +
    '</div>';

  MailApp.sendEmail({
    to: recipient,
    subject: copy.subject,
    body: body,
    htmlBody: htmlBody,
    name: 'VIPACH for Business',
    replyTo: CONFIG.RECIPIENT_EMAIL,
  });
}

function resolveLanguage_(payload) {
  const raw = String(payload.page_language || payload.preferredLanguage || 'hu').toLowerCase().split('-')[0];
  return ['hu', 'en', 'de'].indexOf(raw) !== -1 ? raw : 'hu';
}

function successUrlForPayload_(payload) {
  const requested = String(payload._next || '').trim();
  if (requested && requested.indexOf('https://form.vipach.at/') === 0) return requested;
  return 'https://form.vipach.at/' + resolveLanguage_(payload) + '/success/';
}

function redirectHtml_(url) {
  const safeUrl = url || CONFIG.DEFAULT_SUCCESS_URL;
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head>' +
    '<meta charset="utf-8">' +
    '<meta http-equiv="refresh" content="0;url=' + escapeAttr_(safeUrl) + '">' +
    '<title>Beküldés sikeres</title>' +
    '</head><body style="font-family:Arial,sans-serif;padding:24px;color:#17283D">' +
    '<h2>Beküldés sikeres.</h2>' +
    '<p>Visszairányítjuk az oldalra...</p>' +
    '<script>window.location.replace(' + JSON.stringify(safeUrl) + ');</script>' +
    '</body></html>'
  );
}

function linkOrText_(value) {
  const text = String(value || '');
  if (/^https?:\/\//i.test(text)) {
    return '<a href="' + escapeAttr_(text) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml_(text) + '</a>';
  }
  return escapeHtml_(text);
}

function escapeHtml_(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeAttr_(value) {
  return escapeHtml_(value).replace(/\n/g, ' ');
}
