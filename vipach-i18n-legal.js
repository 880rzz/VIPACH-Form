(() => {
  'use strict';

  const lang = (new URLSearchParams(location.search).get('lang') || (() => {
    try { return localStorage.getItem('vipach_form_language_v1'); } catch (_) { return null; }
  })() || 'hu').toLowerCase().split('-')[0];
  if (!['hu','en','de'].includes(lang)) return;

  const AI_HEADING_OLD = '8. AI-eszközök használata';
  const AI_PARAGRAPH_OLD = 'Az audit előkészítése során AI-alapú vagy deep search elemzőeszközök szakmai segédeszközként használhatók. Ezek nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést. A stratégiai következtetés emberi szakmai kontroll mellett készül. Ahol lehetséges, adatminimalizálást, anonimizálást vagy pszeudonimizálást kell alkalmazni.';

  const AI_HEADING = {
    hu: '8. LLM- és Deep Research alapú elemzés',
    en: '8. LLM-based and Deep Research analysis',
    de: '8. LLM-basierte und Deep-Research-Analyse'
  };

  const AI_PARAGRAPH = {
    hu: 'A Szolgáltató a stratégiai diagnózis, audit, kutatás, elemzés és tanácsadási anyag elkészítése során LLM-alapú, illetve Deep Research / deep search jellegű kutatási és elemzési eszközöket is igénybe vehet. Az ilyen feldolgozás nem minden megbízás vagy adat esetében történik meg automatikusan; alkalmazásáról a Szolgáltató az adott feladat szakmai igénye, célja és az elemzéshez szükséges információk alapján dönt. Amennyiben ilyen eszköz használatára kerül sor, az űrlapon megadott adatok, dokumentumok és egyéb információk részben vagy egészben bekerülhetnek az adott kutatási vagy elemzési folyamatba, kizárólag a megbízás teljesítésével összefüggő célból. Ezek az eszközök nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést; a stratégiai következtetések emberi szakmai kontroll mellett készülnek.',
    en: 'The Service Provider may use LLM-based tools and Deep Research / deep-search research and analytical systems when preparing the strategic diagnosis, audit, research, analysis and consulting materials. Such processing does not take place automatically for every engagement or every item of data; its use is determined by the Service Provider according to the professional requirements, purpose and information needs of the specific assignment. Where such tools are used, the data, documents and other information provided through the form may be included in whole or in part in the relevant research or analytical process solely for purposes connected with performing the engagement. These tools do not make solely automated decisions producing legal or similarly significant effects; strategic conclusions remain subject to human professional oversight.',
    de: 'Der Dienstleister kann bei der Erstellung der strategischen Diagnose, des Audits, der Recherche, Analyse und Beratungsunterlagen LLM-basierte sowie Deep-Research-/Deep-Search-Recherche- und Analysewerkzeuge einsetzen. Eine solche Verarbeitung erfolgt nicht automatisch bei jedem Auftrag oder für jede einzelne Angabe; über ihren Einsatz entscheidet der Dienstleister anhand der fachlichen Anforderungen, des Zwecks und des Informationsbedarfs des jeweiligen Auftrags. Werden solche Werkzeuge eingesetzt, können die über das Formular bereitgestellten Daten, Dokumente und sonstigen Informationen ganz oder teilweise in den jeweiligen Recherche- oder Analyseprozess einbezogen werden, ausschließlich zu Zwecken der Auftragserfüllung. Diese Werkzeuge treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung; strategische Schlussfolgerungen erfolgen unter menschlicher fachlicher Kontrolle.'
  };

  const CONSENT_2 = {
    hu: 'Tudomásul veszem, hogy az audit és a stratégiai elemzés elkészítése során az általam megadott adatok és információk szükség esetén LLM-alapú vagy Deep Research / deep search jellegű kutatási és elemzési folyamatba is bekerülhetnek. Ez nem minden esetben történik automatikusan, és kizárólag a megbízás teljesítésével összefüggő célt szolgál; a stratégiai következtetések emberi szakmai kontroll mellett készülnek.',
    en: 'I acknowledge that, where required for preparing the audit and strategic analysis, the data and information I provide may be included in an LLM-based or Deep Research / deep-search research and analytical process. This does not occur automatically in every case and is used solely for purposes connected with performing the engagement; strategic conclusions remain subject to human professional oversight.',
    de: 'Ich nehme zur Kenntnis, dass die von mir bereitgestellten Daten und Informationen, soweit dies für die Erstellung des Audits und der strategischen Analyse erforderlich ist, in einen LLM-basierten oder Deep-Research-/Deep-Search-Recherche- und Analyseprozess einbezogen werden können. Dies erfolgt nicht automatisch in jedem Fall und dient ausschließlich Zwecken der Auftragserfüllung; strategische Schlussfolgerungen erfolgen unter menschlicher fachlicher Kontrolle.'
  };

  const L = {
    'Adatvédelmi tájékoztató — GDPR / DSGVO / DSG / Google Workspace feldolgozás': ['Privacy Notice — GDPR / DSGVO / DSG / Google Workspace processing','Datenschutzhinweise — DSGVO / DSG / Google-Workspace-Verarbeitung'],
    '1. Adatkezelő': ['1. Data controller','1. Verantwortlicher'],
    '2. Az űrlap célja': ['2. Purpose of the form','2. Zweck des Formulars'],
    '3. Kezelt adatkategóriák': ['3. Categories of data processed','3. Kategorien verarbeiteter Daten'],
    '4. Különleges kategóriájú adatok és harmadik személyek': ['4. Special categories of data and third parties','4. Besondere Kategorien personenbezogener Daten und Dritte'],
    '5. Jogalapok': ['5. Legal bases','5. Rechtsgrundlagen'],
    '6. Címzettek és adatfeldolgozók': ['6. Recipients and processors','6. Empfänger und Auftragsverarbeiter'],
    '7. AVV / DPA és harmadik országbeli adattovábbítás': ['7. DPA / AVV and international data transfers','7. AVV / DPA und Drittlandübermittlungen'],
    [AI_HEADING_OLD]: [AI_HEADING.en, AI_HEADING.de],
    '9. Megőrzési idő': ['9. Retention periods','9. Speicherdauer'],
    '10. Érintetti jogok és panaszjog': ['10. Data-subject rights and right to lodge a complaint','10. Betroffenenrechte und Beschwerderecht'],
    '11. Cookie, tracking, helyi mentés': ['11. Cookies, tracking and local storage','11. Cookies, Tracking und lokale Speicherung'],
    'Ez az űrlap nem nyilvános marketingfelület, hanem jelszóval védett stratégiai diagnosztikai eszköz. Célja a Digitális Entitás Audit, deep search alapú előkészítés, kapcsolatfelvétel, pontosító kérdések, auditdokumentum elkészítése és esetleges későbbi ajánlat előkészítése.': ['This form is not a public marketing surface but a protected strategic diagnostic tool. Its purpose is to prepare a Digital Entity Audit and deep-search analysis, support contact and clarification, produce the audit document and, where relevant, prepare a subsequent proposal.','Dieses Formular ist keine öffentliche Marketingfläche, sondern ein geschütztes strategisches Diagnosewerkzeug. Zweck sind die Vorbereitung eines Digital Entity Audits und einer Deep-Search-Analyse, Kontaktaufnahme und Rückfragen, die Erstellung des Auditdokuments sowie gegebenenfalls die Vorbereitung eines späteren Angebots.'],
    'Kérjük, ne adjon meg különleges kategóriájú személyes adatot, például egészségügyi adatot, politikai véleményt, vallási vagy világnézeti meggyőződést, szakszervezeti tagságot, szexuális életre vonatkozó adatot, genetikai vagy biometrikus adatot. Harmadik személy személyes vagy üzleti titkát csak akkor említse, ha az átadásra jogosult. Ha egy reputációs téma mégis releváns, azt üzleti és nyilvánosan ellenőrizhető kontextusban, arányosan írja le.': ['Please do not provide special-category personal data such as health data, political opinions, religious or philosophical beliefs, trade-union membership, information concerning sexual life, or genetic or biometric data. Mention a third party’s personal or business confidential information only if you are authorised to disclose it. If a reputational topic is relevant, describe it proportionately in a business context that can be verified publicly.','Bitte geben Sie keine besonderen Kategorien personenbezogener Daten an, etwa Gesundheitsdaten, politische Meinungen, religiöse oder weltanschauliche Überzeugungen, Gewerkschaftszugehörigkeit, Angaben zum Sexualleben sowie genetische oder biometrische Daten. Persönliche oder geschäftliche Geheimnisse Dritter dürfen nur genannt werden, wenn Sie zur Weitergabe berechtigt sind. Ist ein Reputationsthema dennoch relevant, beschreiben Sie es verhältnismäßig in einem geschäftlichen und öffentlich überprüfbaren Kontext.'],
    'Az űrlap technikai feldolgozása Google Workspace környezetben történik. A beküldés Google Apps Script webalkalmazáson keresztül érkezik, az adatok e-mail értesítésként az office@vipach.at címre továbbítódhatnak, és Google Sheets archívumban rögzülhetnek. Technikai közreműködő lehet: Google Apps Script, Google Sheets, Gmail / Google Workspace, valamint a weboldal tárhelyszolgáltatója / DNS-szolgáltatója. Marketinglista-építés, hirdetési célú továbbítás vagy automatikus remarketing az űrlap alapján nem történik.': ['The form is technically processed in a Google Workspace environment. Submissions are received through a Google Apps Script web application; the information may be forwarded as an email notification to office@vipach.at and stored in a Google Sheets archive. Technical service providers may include Google Apps Script, Google Sheets, Gmail / Google Workspace and the website hosting / DNS provider. The form is not used to build marketing lists, transfer data for advertising purposes or perform automated remarketing.','Die technische Verarbeitung des Formulars erfolgt in einer Google-Workspace-Umgebung. Übermittlungen gehen über eine Google-Apps-Script-Webanwendung ein; die Daten können als E-Mail-Benachrichtigung an office@vipach.at weitergeleitet und in einem Google-Sheets-Archiv gespeichert werden. Technische Dienstleister können Google Apps Script, Google Sheets, Gmail / Google Workspace sowie Hosting- bzw. DNS-Anbieter der Website sein. Das Formular wird nicht zum Aufbau von Marketinglisten, zur Weitergabe für Werbezwecke oder für automatisiertes Remarketing verwendet.'],
    'A Google Workspace szolgáltatásoknál a Google adatfeldolgozóként járhat el a Google vonatkozó Data Processing Addendum / AVV feltételei szerint. A Google csoport globális infrastruktúrát használhat, ezért harmadik országba történő adattovábbítás elvileg előfordulhat; ennek jogi alapja a szolgáltató által alkalmazott adatvédelmi garanciarendszer, például EU Standard Contractual Clauses és kapcsolódó biztonsági intézkedések lehetnek. A konkrét Workspace-admin beállítások, jogosultságok és DPA/AVV elfogadásának ellenőrzése az élesítés része.': ['For Google Workspace services, Google may act as a processor under the applicable Google Data Processing Addendum / AVV. The Google group may use global infrastructure, so transfers to third countries may in principle occur. Such transfers rely on the safeguards implemented by the provider, which may include EU Standard Contractual Clauses and related security measures. Verification of the specific Workspace admin settings, permissions and DPA/AVV acceptance forms part of production readiness.','Bei Google-Workspace-Diensten kann Google gemäß dem einschlägigen Data Processing Addendum / AVV als Auftragsverarbeiter tätig werden. Die Google-Gruppe kann eine globale Infrastruktur nutzen, weshalb Übermittlungen in Drittländer grundsätzlich möglich sind. Solche Übermittlungen stützen sich auf die vom Anbieter eingesetzten Datenschutzgarantien, etwa EU-Standardvertragsklauseln und damit verbundene Sicherheitsmaßnahmen. Die Prüfung der konkreten Workspace-Admin-Einstellungen, Berechtigungen und der Annahme des DPA/AVV ist Bestandteil der Produktionsfreigabe.'],
    [AI_PARAGRAPH_OLD]: [AI_PARAGRAPH.en, AI_PARAGRAPH.de],
    'Ön jogosult hozzáférést, helyesbítést, törlést, korlátozást, adathordozhatóságot kérni, illetve tiltakozhat a jogos érdeken alapuló adatkezelés ellen. Kérését az office@vipach.at címen jelezheti. Panasszal az osztrák Datenschutzbehörde felé fordulhat.': ['You may request access, rectification, erasure, restriction and data portability, and you may object to processing based on legitimate interests. Requests can be sent to office@vipach.at. You also have the right to lodge a complaint with the Austrian Data Protection Authority.','Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen und der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Anfragen können an office@vipach.at gerichtet werden. Sie haben außerdem das Recht, sich bei der österreichischen Datenschutzbehörde zu beschweren.'],
    'Az űrlap nem használ marketing célú cookie-t, Meta Pixelt, Google Analyticset vagy remarketing kódot. A kitöltés kényelme érdekében helyi böngészős mentés működik; ez nem szerveroldali tracking, hanem az Ön eszközén tárolt űrlapállapot. Megosztott vagy céges gépen a beküldés után használja a „Helyi mentés törlése” gombot.': ['The form does not use marketing cookies, Meta Pixel, Google Analytics or remarketing code. For convenience, the questionnaire can be saved locally in the browser; this is not server-side tracking but form state stored on your own device. On a shared or company computer, use the “Clear local save” function after submitting.','Das Formular verwendet keine Marketing-Cookies, keinen Meta Pixel, kein Google Analytics und keinen Remarketing-Code. Zur komfortablen Bearbeitung kann der Fragebogen lokal im Browser gespeichert werden; dies ist kein serverseitiges Tracking, sondern ein auf Ihrem Gerät gespeicherter Formularzustand. Verwenden Sie auf gemeinsam genutzten oder Firmenrechnern nach der Übermittlung die Funktion „Lokale Speicherung löschen“.'],
    'Impresszum, szolgáltatói adatok, WKO és AmCham háttér': ['Legal notice, provider information, WKO and AmCham background','Impressum, Anbieterinformationen sowie WKO- und AmCham-Hintergrund'],
    'Szolgáltató / Medieninhaber:': ['Provider / media owner:','Anbieter / Medieninhaber:'],
    'Tulajdonos:': ['Owner:','Inhaber:'],
    'Jogi forma:': ['Legal form:','Rechtsform:'],
    'Cím:': ['Address:','Adresse:'],
    'Telefon:': ['Phone:','Telefon:'],
    'Kamara / szakmai háttér:': ['Chamber / professional framework:','Kammer / beruflicher Rahmen:'],
    'Blattlinie / oldal célja:': ['Editorial purpose / purpose of the page:','Blattlinie / Zweck der Seite:'],
    'Verzió:': ['Version:','Version:']
  };

  const idx = lang === 'de' ? 1 : 0;
  const norm = s => String(s || '').replace(/\s+/g, ' ').trim();

  const replaceTextNode = n => {
    if (!n || n.nodeType !== Node.TEXT_NODE) return;
    const p = n.parentElement;
    if (!p || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(p.tagName)) return;
    const key = norm(n.nodeValue);
    let replacement = null;

    if (key === AI_HEADING_OLD) replacement = AI_HEADING[lang];
    else if (key === AI_PARAGRAPH_OLD) replacement = AI_PARAGRAPH[lang];
    else if (lang !== 'hu' && L[key]) replacement = L[key][idx];

    if (!replacement || key === norm(replacement)) return;
    const raw = n.nodeValue;
    n.nodeValue = (raw.match(/^\s*/)?.[0] || '') + replacement + (raw.match(/\s*$/)?.[0] || '');
  };

  const applyConsent2 = () => {
    const input = document.getElementById('consent_2');
    if (!input) return;
    const label = document.querySelector('label[for="consent_2"]');
    if (!label) return;
    const textNode = Array.from(label.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
    if (!textNode) return;
    const desired = CONSENT_2[lang] + ' ';
    if (textNode.nodeValue !== desired) textNode.nodeValue = desired;
  };

  const run = root => {
    const current = root || document.body;
    if (!current) return;
    if (current.nodeType === Node.TEXT_NODE) {
      replaceTextNode(current);
    } else {
      const walker = document.createTreeWalker(current, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(replaceTextNode);
    }
    applyConsent2();
  };

  const start = () => {
    run(document.body);
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === 'characterData') replaceTextNode(mutation.target);
        mutation.addedNodes.forEach(run);
      });
      applyConsent2();
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
