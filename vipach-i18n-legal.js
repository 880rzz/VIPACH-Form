(() => {
  'use strict';
  const lang = (new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('vipach_form_language_v1'); } catch (_) { return null; } })() || 'hu').toLowerCase().split('-')[0];
  if (!['en','de'].includes(lang)) return;
  const L = {
    'Adatvédelmi tájékoztató — GDPR / DSGVO / DSG / Google Workspace feldolgozás': ['Privacy Notice — GDPR / DSGVO / DSG / Google Workspace processing','Datenschutzhinweise — DSGVO / DSG / Google-Workspace-Verarbeitung'],
    '1. Adatkezelő': ['1. Data controller','1. Verantwortlicher'],
    '2. Az űrlap célja': ['2. Purpose of the form','2. Zweck des Formulars'],
    '3. Kezelt adatkategóriák': ['3. Categories of data processed','3. Kategorien verarbeiteter Daten'],
    '4. Különleges kategóriájú adatok és harmadik személyek': ['4. Special categories of data and third parties','4. Besondere Kategorien personenbezogener Daten und Dritte'],
    '5. Jogalapok': ['5. Legal bases','5. Rechtsgrundlagen'],
    '6. Címzettek és adatfeldolgozók': ['6. Recipients and processors','6. Empfänger und Auftragsverarbeiter'],
    '7. AVV / DPA és harmadik országbeli adattovábbítás': ['7. DPA / AVV and international data transfers','7. AVV / DPA und Drittlandübermittlungen'],
    '8. AI-eszközök használata': ['8. Use of LLM and Deep Research tools','8. Einsatz von LLM- und Deep-Research-Werkzeugen'],
    '8. LLM- és Deep Research eszközök használata': ['8. Use of LLM and Deep Research tools','8. Einsatz von LLM- und Deep-Research-Werkzeugen'],
    '9. Megőrzési idő': ['9. Retention periods','9. Speicherdauer'],
    '10. Érintetti jogok és panaszjog': ['10. Data-subject rights and right to lodge a complaint','10. Betroffenenrechte und Beschwerderecht'],
    '11. Cookie, tracking, helyi mentés': ['11. Cookies, tracking and local storage','11. Cookies, Tracking und lokale Speicherung'],
    'Ez az űrlap nem nyilvános marketingfelület, hanem jelszóval védett stratégiai diagnosztikai eszköz. Célja a Digitális Entitás Audit, deep search alapú előkészítés, kapcsolatfelvétel, pontosító kérdések, auditdokumentum elkészítése és esetleges későbbi ajánlat előkészítése.': ['This form is not a public marketing surface but a protected strategic diagnostic tool. Its purpose is to prepare a Digital Entity Audit and deep-search analysis, support contact and clarification, produce the audit document and, where relevant, prepare a subsequent proposal.','Dieses Formular ist keine öffentliche Marketingfläche, sondern ein geschütztes strategisches Diagnosewerkzeug. Zweck sind die Vorbereitung eines Digital Entity Audits und einer Deep-Search-Analyse, Kontaktaufnahme und Rückfragen, die Erstellung des Auditdokuments sowie gegebenenfalls die Vorbereitung eines späteren Angebots.'],
    'Kérjük, ne adjon meg különleges kategóriájú személyes adatot, például egészségügyi adatot, politikai véleményt, vallási vagy világnézeti meggyőződést, szakszervezeti tagságot, szexuális életre vonatkozó adatot, genetikai vagy biometrikus adatot. Harmadik személy személyes vagy üzleti titkát csak akkor említse, ha az átadásra jogosult. Ha egy reputációs téma mégis releváns, azt üzleti és nyilvánosan ellenőrizhető kontextusban, arányosan írja le.': ['Please do not provide special-category personal data such as health data, political opinions, religious or philosophical beliefs, trade-union membership, information concerning sexual life, or genetic or biometric data. Mention a third party’s personal or business confidential information only if you are authorised to disclose it. If a reputational topic is relevant, describe it proportionately in a business context that can be verified publicly.','Bitte geben Sie keine besonderen Kategorien personenbezogener Daten an, etwa Gesundheitsdaten, politische Meinungen, religiöse oder weltanschauliche Überzeugungen, Gewerkschaftszugehörigkeit, Angaben zum Sexualleben sowie genetische oder biometrische Daten. Persönliche oder geschäftliche Geheimnisse Dritter dürfen nur genannt werden, wenn Sie zur Weitergabe berechtigt sind. Ist ein Reputationsthema dennoch relevant, beschreiben Sie es verhältnismäßig in einem geschäftlichen und öffentlich überprüfbaren Kontext.'],
    'Az űrlap technikai feldolgozása Google Workspace környezetben történik. A beküldés Google Apps Script webalkalmazáson keresztül érkezik, az adatok e-mail értesítésként az office@vipach.at címre továbbítódhatnak, és Google Sheets archívumban rögzülhetnek. Technikai közreműködő lehet: Google Apps Script, Google Sheets, Gmail / Google Workspace, valamint a weboldal tárhelyszolgáltatója / DNS-szolgáltatója. Marketinglista-építés, hirdetési célú továbbítás vagy automatikus remarketing az űrlap alapján nem történik.': ['The form is technically processed in a Google Workspace environment. Submissions are received through a Google Apps Script web application; the information may be forwarded as an email notification to office@vipach.at and stored in a Google Sheets archive. Technical service providers may include Google Apps Script, Google Sheets, Gmail / Google Workspace and the website hosting / DNS provider. The form is not used to build marketing lists, transfer data for advertising purposes or perform automated remarketing.','Die technische Verarbeitung des Formulars erfolgt in einer Google-Workspace-Umgebung. Übermittlungen gehen über eine Google-Apps-Script-Webanwendung ein; die Daten können als E-Mail-Benachrichtigung an office@vipach.at weitergeleitet und in einem Google-Sheets-Archiv gespeichert werden. Technische Dienstleister können Google Apps Script, Google Sheets, Gmail / Google Workspace sowie Hosting- bzw. DNS-Anbieter der Website sein. Das Formular wird nicht zum Aufbau von Marketinglisten, zur Weitergabe für Werbezwecke oder für automatisiertes Remarketing verwendet.'],
    'A Google Workspace szolgáltatásoknál a Google adatfeldolgozóként járhat el a Google vonatkozó Data Processing Addendum / AVV feltételei szerint. A Google csoport globális infrastruktúrát használhat, ezért harmadik országba történő adattovábbítás elvileg előfordulhat; ennek jogi alapja a szolgáltató által alkalmazott adatvédelmi garanciarendszer, például EU Standard Contractual Clauses és kapcsolódó biztonsági intézkedések lehetnek. A konkrét Workspace-admin beállítások, jogosultságok és DPA/AVV elfogadásának ellenőrzése az élesítés része.': ['For Google Workspace services, Google may act as a processor under the applicable Google Data Processing Addendum / AVV. The Google group may use global infrastructure, so transfers to third countries may in principle occur. Such transfers rely on the safeguards implemented by the provider, which may include EU Standard Contractual Clauses and related security measures. Verification of the specific Workspace admin settings, permissions and DPA/AVV acceptance forms part of production readiness.','Bei Google-Workspace-Diensten kann Google gemäß dem einschlägigen Data Processing Addendum / AVV als Auftragsverarbeiter tätig werden. Die Google-Gruppe kann eine globale Infrastruktur nutzen, weshalb Übermittlungen in Drittländer grundsätzlich möglich sind. Solche Übermittlungen stützen sich auf die vom Anbieter eingesetzten Datenschutzgarantien, etwa EU-Standardvertragsklauseln und damit verbundene Sicherheitsmaßnahmen. Die Prüfung der konkreten Workspace-Admin-Einstellungen, Berechtigungen und der Annahme des DPA/AVV ist Bestandteil der Produktionsfreigabe.'],
    'Az audit előkészítése során AI-alapú vagy deep search elemzőeszközök szakmai segédeszközként használhatók. Ezek nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést. A stratégiai következtetés emberi szakmai kontroll mellett készül. Ahol lehetséges, adatminimalizálást, anonimizálást vagy pszeudonimizálást kell alkalmazni.': ['In preparing the audit and strategic analysis, LLM-based or Deep Research research and analytical tools may be used as professional support tools. Such processing does not occur automatically for every engagement or every data item; the Provider decides whether to use it based on the professional requirements and purpose of the assignment. Where such tools are used, the data and information supplied in the questionnaire and related documents—including contact, billing, business and technical data—may be included in whole or in part in the relevant LLM-based or Deep Research research and analysis process, solely for purposes connected with performing the engagement. These tools do not make solely automated decisions producing legal or similarly significant effects; strategic conclusions remain subject to human professional oversight.','Bei der Erstellung des Audits und der strategischen Analyse können LLM-basierte oder Deep-Research-gestützte Recherche- und Analysewerkzeuge als fachliche Hilfsmittel eingesetzt werden. Eine solche Verarbeitung erfolgt nicht automatisch bei jedem Auftrag oder für jede einzelne Angabe; über ihren Einsatz entscheidet der Anbieter nach den fachlichen Anforderungen und dem Zweck des jeweiligen Auftrags. Werden solche Werkzeuge eingesetzt, können die im Fragebogen und in zugehörigen Unterlagen bereitgestellten Daten und Informationen – einschließlich Kontakt-, Rechnungs-, Geschäfts- und technischer Daten – ganz oder teilweise in den jeweiligen LLM-basierten oder Deep-Research-Recherche- und Analyseprozess einbezogen werden, ausschließlich zu Zwecken der Auftragserfüllung. Diese Werkzeuge treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung; strategische Schlussfolgerungen unterliegen menschlicher fachlicher Kontrolle.'],
    'Az audit és stratégiai elemzés elkészítése során LLM-alapú vagy Deep Research jellegű kutatási és elemzési eszközök szakmai segédeszközként használhatók. Ilyen feldolgozás nem minden megbízás vagy adat esetében történik automatikusan; alkalmazásáról a Szolgáltató az adott feladat szakmai igénye és célja alapján dönt. Amennyiben ilyen eszköz használatára kerül sor, a kérdőívben és a kapcsolódó dokumentumokban megadott adatok és információk – ideértve a kapcsolattartási, számlázási, üzleti és technikai adatokat is – részben vagy egészben bekerülhetnek az adott LLM-alapú vagy Deep Research kutatási és elemzési folyamatba, kizárólag a megbízás teljesítésével összefüggő célból. Ezek az eszközök nem hoznak kizárólag automatizált, joghatással vagy hasonlóan jelentős hatással járó döntést; a stratégiai következtetés emberi szakmai kontroll mellett készül.': ['In preparing the audit and strategic analysis, LLM-based or Deep Research research and analytical tools may be used as professional support tools. Such processing does not occur automatically for every engagement or every data item; the Provider decides whether to use it based on the professional requirements and purpose of the assignment. Where such tools are used, the data and information supplied in the questionnaire and related documents—including contact, billing, business and technical data—may be included in whole or in part in the relevant LLM-based or Deep Research research and analysis process, solely for purposes connected with performing the engagement. These tools do not make solely automated decisions producing legal or similarly significant effects; strategic conclusions remain subject to human professional oversight.','Bei der Erstellung des Audits und der strategischen Analyse können LLM-basierte oder Deep-Research-gestützte Recherche- und Analysewerkzeuge als fachliche Hilfsmittel eingesetzt werden. Eine solche Verarbeitung erfolgt nicht automatisch bei jedem Auftrag oder für jede einzelne Angabe; über ihren Einsatz entscheidet der Anbieter nach den fachlichen Anforderungen und dem Zweck des jeweiligen Auftrags. Werden solche Werkzeuge eingesetzt, können die im Fragebogen und in zugehörigen Unterlagen bereitgestellten Daten und Informationen – einschließlich Kontakt-, Rechnungs-, Geschäfts- und technischer Daten – ganz oder teilweise in den jeweiligen LLM-basierten oder Deep-Research-Recherche- und Analyseprozess einbezogen werden, ausschließlich zu Zwecken der Auftragserfüllung. Diese Werkzeuge treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung; strategische Schlussfolgerungen unterliegen menschlicher fachlicher Kontrolle.'],
    'Tudomásul veszem, hogy az audit és stratégiai elemzés elkészítése során az általam megadott adatok és információk – szükség esetén részben vagy egészben – LLM-alapú vagy Deep Research jellegű kutatási és elemzési folyamatba kerülhetnek. Ez nem minden esetben történik automatikusan, és kizárólag a megbízás teljesítésének célját szolgálja; az ilyen eszközök nem önálló döntéshozók.': ['I understand that, when preparing the audit and strategic analysis, the data and information I provide may, where necessary, be included in whole or in part in an LLM-based or Deep Research research and analysis process. This does not happen automatically in every case and is used solely for the purpose of performing the engagement; such tools do not act as independent decision-makers.','Ich nehme zur Kenntnis, dass die von mir bereitgestellten Daten und Informationen bei der Erstellung des Audits und der strategischen Analyse erforderlichenfalls ganz oder teilweise in einen LLM-basierten oder Deep-Research-Recherche- und Analyseprozess einbezogen werden können. Dies erfolgt nicht automatisch in jedem Fall und dient ausschließlich der Auftragserfüllung; solche Werkzeuge handeln nicht als eigenständige Entscheidungsträger.'],
    'Ön jogosult hozzáférést, helyesbítést, törlést, korlátozást, adathordozhatóságot kérni, illetve tiltakozhat a jogos érdeken alapuló adatkezelés ellen. Kérését az office@vipach.at címen jelezheti. Panasszal az osztrák Datenschutzbehörde felé fordulhat.': ['You may request access, rectification, erasure, restriction and data portability, and you may object to processing based on legitimate interests. Requests can be sent to office@vipach.at. You also have the right to lodge a complaint with the Austrian Data Protection Authority.','Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen und der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Anfragen können an office@vipach.at gerichtet werden. Sie haben außerdem das Recht, sich bei der österreichischen Datenschutzbehörde zu beschweren.'],
    'Az űrlap nem használ Meta Pixelt vagy remarketing kódot. A Google Analytics 4 (G-QKLWTP62ZJ) csak külön hozzájárulás után tölti be az oldal látogatottsági mérését. Elutasításkor nem indul analitikai kérés és nem keletkezik analitikai süti. A döntés csak az aktuális oldalmegnyitásra érvényes; a kitöltött mezőket nem küldjük Analytics-eseményként. A kitöltés kényelme érdekében helyi böngészős mentés működik; ez nem szerveroldali tracking, hanem az Ön eszközén tárolt űrlapállapot. Megosztott vagy céges gépen a beküldés után használja a „Helyi mentés törlése” gombot.': ['The form does not use Meta Pixel or remarketing code. Google Analytics 4 (G-QKLWTP62ZJ) measures page visits only after a separate choice. Declining prevents analytics requests and cookies. The choice applies to this page view only; completed form fields are not sent as Analytics events. For convenience, the questionnaire can be saved locally in the browser; this is form state stored on your device, not server-side tracking. On a shared computer, clear the local save after submitting.','Das Formular verwendet keinen Meta Pixel und keinen Remarketing-Code. Google Analytics 4 (G-QKLWTP62ZJ) misst Seitenaufrufe nur nach einer gesonderten Einwilligung. Bei Ablehnung erfolgen keine Analyseanfragen oder Analyse-Cookies. Die Auswahl gilt nur für diesen Seitenaufruf; ausgefüllte Formularfelder werden nicht als Analytics-Ereignisse gesendet. Zur komfortablen Bearbeitung kann der Fragebogen lokal im Browser gespeichert werden; dies ist ein Formularzustand auf Ihrem Gerät und kein serverseitiges Tracking. Löschen Sie die lokale Speicherung nach dem Absenden auf gemeinsam genutzten Rechnern.'],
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
  // Exact mixed-node and accessibility text preserved in both the build and runtime.
  const remainingCopy = {
    "Bánhalmi Norbert e.U. | Wien, Österreich": [
      "Bánhalmi Norbert e.U. | Vienna, Austria",
      "Bánhalmi Norbert e.U. | Wien, Österreich"
    ],
    "✓ Köszönjük a válaszokat. A beküldött adatok alapján elindulhat a 96 órás deep search alapú audit és stratégiai előkészítés.": [
      "✓ Thank you for your answers. The information you submitted can now be used to begin the 96-hour deep-search audit and strategic preparation.",
      "✓ Vielen Dank für Ihre Antworten. Auf Grundlage der übermittelten Angaben können das 96-Stunden-Audit mit Deep Search und die strategische Vorbereitung beginnen."
    ],
    "Ez az űrlap a kapcsolatfelvétel utáni stratégiai diagnózis előkészítésére szolgál. Kérjük, csak olyan adatot adjon meg, amely az audit szempontjából valóban szükséges. Ne írjon be különleges kategóriájú személyes adatot — például egészségügyi adatot, politikai véleményt, vallási meggyőződést, szakszervezeti tagságot, szexuális életre vonatkozó információt vagy biometrikus/genetikai adatot — és harmadik személy üzleti vagy személyes titkát csak akkor említse, ha annak megosztására jogosult.": [
      "This form prepares the strategic diagnosis after initial contact. Provide only information that is genuinely needed for the audit. Do not enter special-category personal data, such as health data, political opinions, religious beliefs, trade-union membership, information about sex life, or biometric or genetic data. Mention a third party’s business or personal confidential information only if you are authorised to share it.",
      "Dieses Formular dient der Vorbereitung der strategischen Diagnose nach der Kontaktaufnahme. Geben Sie nur Daten an, die für das Audit tatsächlich erforderlich sind. Geben Sie keine besonderen Kategorien personenbezogener Daten ein, etwa Gesundheitsdaten, politische Meinungen, religiöse Überzeugungen, Gewerkschaftszugehörigkeit, Angaben zum Sexualleben oder biometrische bzw. genetische Daten. Geschäftsgeheimnisse oder personenbezogene vertrauliche Angaben Dritter dürfen Sie nur nennen, wenn Sie zur Weitergabe berechtigt sind."
    ],
    "Az űrlap noindex beállítású, Google Workspace / Apps Script / Google Sheets technikai feldolgozással működik, és helyi böngészős automatikus mentést használ. A részletes adatkezelési tájékoztató lent, az űrlap részeként olvasható.": [
      "The form is set to noindex, uses Google Workspace, Apps Script and Google Sheets for technical processing, and automatically saves a draft locally in your browser. The full privacy notice is below, within the form.",
      "Das Formular ist auf noindex gesetzt, nutzt Google Workspace, Apps Script und Google Sheets für die technische Verarbeitung und speichert einen Entwurf automatisch lokal in Ihrem Browser. Die ausführlichen Datenschutzhinweise finden Sie weiter unten im Formular."
    ],
    "Ez kijelöli a kutatás fő útvonalát. Több cél is választható, mert a tulajdonos és a cég digitális képe sokszor kézen fogva jár — néha túl szorosan is.": [
      "This sets the direction for the research. You can choose more than one objective, as the owner’s and the company’s digital profiles are often closely connected.",
      "Das bestimmt die Richtung der Recherche. Sie können mehrere Ziele auswählen, da die digitalen Profile des Eigentümers und des Unternehmens oft eng verbunden sind."
    ],
    "Az űrlap beküldésével a 96 órás audit és stratégiai értékelés elindításához szükséges adatok kerülnek továbbításra. A beküldés Google Workspace-alapú technikai feldolgozón keresztül történik: az adatok e-mail értesítésben és Google Sheet archívumban is rögzítésre kerülhetnek. A teljes megvalósítási program külön, egyedi ajánlat és megállapodás alapján indulhat el.": [
      "Submitting the form sends the data needed to start the 96-hour audit and strategic assessment. The submission is handled using Google Workspace; the data may be recorded in an email notification and a Google Sheet archive. The full implementation programme can begin only on the basis of a separate, individual proposal and agreement.",
      "Mit dem Absenden werden die Daten übermittelt, die zum Start des 96-Stunden-Audits und der strategischen Bewertung erforderlich sind. Google Workspace übernimmt die technische Verarbeitung; die Daten können in einer E-Mail-Benachrichtigung und einem Google-Sheets-Archiv erfasst werden. Das vollständige Umsetzungsprogramm kann nur auf Grundlage eines gesonderten individuellen Angebots und einer Vereinbarung beginnen."
    ],
    "szerződéskötést megelőző lépések:": [
      "pre-contractual steps:",
      "vorvertragliche Maßnahmen:"
    ],
    "audit- és ajánlat-előkészítés, pontosítás, ügyfélkommunikáció;": [
      "preparing the audit and proposal, clarification, client communication;",
      "Audit- und Angebotsvorbereitung, Klärung und Kundenkommunikation;"
    ],
    "jogos érdek:": [
      "legitimate interest:",
      "berechtigtes Interesse:"
    ],
    "csalás- és spamvédelem, dokumentált kapcsolattartás, üzleti igények igazolása, informatikai biztonság;": [
      "fraud and spam prevention, documented communication, verifying business needs, IT security;",
      "Betrugs- und Spamprävention, dokumentierte Kommunikation, Nachweis geschäftlicher Anforderungen und IT-Sicherheit;"
    ],
    "jogi kötelezettség:": [
      "legal obligation:",
      "rechtliche Verpflichtung:"
    ],
    "ha később szerződés, számla vagy számviteli dokumentáció jön létre.": [
      "if a contract, invoice or accounting documentation is subsequently created.",
      "wenn später ein Vertrag, eine Rechnung oder Buchhaltungsunterlagen erstellt werden."
    ],
    "Az űrlap technikai feldolgozása Google Workspace környezetben történik. A beküldés Google Apps Script webalkalmazáson keresztül érkezik, az adatok e-mail értesítésként az": [
      "The form is technically processed in Google Workspace. Submissions are handled by a Google Apps Script web application; the data may be sent as an email notification to",
      "Die technische Verarbeitung des Formulars erfolgt in Google Workspace. Die Übermittlung läuft über eine Google-Apps-Script-Webanwendung; die Daten können per E-Mail-Benachrichtigung an"
    ],
    "címre továbbítódhatnak, és Google Sheets archívumban rögzülhetnek. Technikai közreműködő lehet: Google Apps Script, Google Sheets, Gmail / Google Workspace, valamint a weboldal tárhelyszolgáltatója / DNS-szolgáltatója. Marketinglista-építés, hirdetési célú továbbítás vagy automatikus remarketing az űrlap alapján nem történik.": [
      "and recorded in a Google Sheets archive. Technical providers may include Google Apps Script, Google Sheets, Gmail / Google Workspace, and the website host or DNS provider. The form is not used to build marketing lists, forward data for advertising, or carry out automated remarketing.",
      "weitergeleitet und in einem Google-Sheets-Archiv gespeichert werden. Als technische Dienstleister kommen Google Apps Script, Google Sheets, Gmail / Google Workspace sowie der Hosting- oder DNS-Anbieter der Website infrage. Das Formular wird nicht zum Aufbau von Marketinglisten, zur Weitergabe für Werbezwecke oder für automatisiertes Remarketing verwendet."
    ],
    "Ön jogosult hozzáférést, helyesbítést, törlést, korlátozást, adathordozhatóságot kérni, illetve tiltakozhat a jogos érdeken alapuló adatkezelés ellen. Kérését az": [
      "You may request access, rectification, erasure, restriction and data portability, and object to processing based on legitimate interests. Send requests to",
      "Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen sowie der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Richten Sie Anfragen an"
    ],
    "címen jelezheti. Panasszal az osztrák Datenschutzbehörde felé fordulhat.": [
      ". You may lodge a complaint with the Austrian Data Protection Authority.",
      ". Beschwerden können Sie bei der österreichischen Datenschutzbehörde einreichen."
    ],
    "bejegyzett egyéni vállalkozás, e.U.": [
      "registered sole proprietorship (e.U.)",
      "eingetragenes Einzelunternehmen (e.U.)"
    ],
    "Wirtschaftskammer Wien / WKO. Alkalmazandó szakmai keretek: Gewerbeordnung és az érintett szakmai tevékenységekre vonatkozó osztrák szabályok.": [
      "Vienna Economic Chamber / WKO. Applicable professional framework: the Austrian Trade Act (Gewerbeordnung) and Austrian rules for the relevant professional activities.",
      "Wirtschaftskammer Wien / WKO. Anwendbarer Berufsrahmen: die Gewerbeordnung und die für die jeweiligen beruflichen Tätigkeiten geltenden österreichischen Vorschriften."
    ],
    "a vállalkozás az American Chamber of Commerce in Austria üzleti hálózatához kapcsolódó tagsági háttérrel rendelkezik. Nyilvános taglista:": [
      "the business is connected to the business network of the American Chamber of Commerce in Austria through membership. Public member list:",
      "Das Unternehmen ist über eine Mitgliedschaft mit dem Wirtschaftsnetzwerk der American Chamber of Commerce in Austria verbunden. Öffentliches Mitgliederverzeichnis:"
    ],
    ". Ez üzleti hálózati háttér, nem hatósági minősítés vagy eredménygarancia.": [
      ". This is a business-network affiliation, not official accreditation or a guarantee of results.",
      ". Dies ist eine Zugehörigkeit zu einem Wirtschaftsnetzwerk, keine behördliche Anerkennung oder Ergebnisgarantie."
    ],
    "stratégiai diagnosztikai űrlap digitális entitásépítés, deep search audit, DACH-piaci digitális bizalom, AI-érthetőség, márka- és reputációs stratégia témában.": [
      "strategic diagnostic form covering digital entity development, deep-search audits, digital trust in the DACH market, AI comprehension, and brand and reputation strategy.",
      "strategisches Diagnoseformular für den Aufbau digitaler Entitäten, Deep-Search-Audits, digitales Vertrauen im DACH-Markt, KI-Verständlichkeit sowie Marken- und Reputationsstrategie."
    ],
    "Felelősségi megjegyzés:": [
      "Disclaimer:",
      "Haftungshinweis:"
    ],
    "a szolgáltatás üzleti, stratégiai, kommunikációs és technológiai tanácsadási jellegű. Nem minősül jogi, adózási, pénzügyi, befektetési, biztosítási vagy hatósági tanácsadásnak. Google-, AI-, sajtó-, üzleti vagy cégérték-növekedési eredmény nem garantálható.": [
      "the service provides business, strategic, communications and technology consultancy. It does not constitute legal, tax, financial, investment, insurance or regulatory advice. No outcomes for Google, AI, the press, the business or company-value growth can be guaranteed.",
      "Die Leistung umfasst betriebswirtschaftliche, strategische, kommunikative und technologische Beratung. Sie stellt keine Rechts-, Steuer-, Finanz-, Anlage-, Versicherungs- oder Behördenberatung dar. Ergebnisse in Bezug auf Google, KI, Presse, Geschäftsentwicklung oder eine Steigerung des Unternehmenswerts können nicht garantiert werden."
    ],
    "Szerződő szolgáltató:": [
      "Contracting provider:",
      "Vertragspartner:"
    ],
    "Bánhalmi Norbert e.U. / Norbert Bánhalmi, Schwedenplatz 2, Laurenzerberg 5/I/8-9, 1010 Wien, Austria. E-mail: office@vipach.at. GISA: 36592951. EU adószám: ATU80445314.": [
      "Bánhalmi Norbert e.U. / Norbert Bánhalmi, Schwedenplatz 2, Laurenzerberg 5/I/8-9, 1010 Wien, Austria. Email: office@vipach.at. GISA: 36592951. EU VAT ID: ATU80445314.",
      "Bánhalmi Norbert e.U. / Norbert Bánhalmi, Schwedenplatz 2, Laurenzerberg 5/I/8-9, 1010 Wien, Austria. E-Mail: office@vipach.at. GISA: 36592951. EU-Umsatzsteuer-ID: ATU80445314."
    ],
    "Automatikus helyi mentés": [
      "Automatic local draft saving",
      "Automatische lokale Entwurfsspeicherung"
    ],
    "Digitális Stratégia, Deep Search és Entitásépítési Audit": [
      "Digital strategy, deep search and digital entity audits",
      "Digitale Strategie, Deep Search und Audits digitaler Entitäten"
    ],
    "Adatvédelmi Nyilatkozat": [
      "Privacy notice",
      "Datenschutzerklärung"
    ],
    "© 2026 Bánhalmi Norbert e.U. Minden jog fenntartva.": [
      "© 2026 Bánhalmi Norbert e.U. All rights reserved.",
      "© 2026 Bánhalmi Norbert e.U. Alle Rechte vorbehalten."
    ],
    "GDPR / DSG tájékoztatással | Google Workspace-alapú űrlapfeldolgozás": [
      "GDPR / DSG privacy notice | Form processing via Google Workspace",
      "DSGVO-/DSG-Datenschutzhinweise | Formularverarbeitung über Google Workspace"
    ]
  };
  const remainingLabels = {
    "Bevezetés": [
      "Introduction",
      "Einleitung"
    ],
    "A digitális entitásdiagnózis értéke röviden": [
      "The value of a digital entity assessment in brief",
      "Der Nutzen einer Diagnose digitaler Entitäten im Überblick"
    ],
    "Mit tartalmaz az audit pontosan": [
      "What the audit covers in detail",
      "Was das Audit im Detail umfasst"
    ],
    "Űrlap kitöltési állapot": [
      "Form completion status",
      "Ausfüllstatus des Formulars"
    ],
    "Opcionális stratégiai tesztek": [
      "Optional strategic tests",
      "Optionale strategische Tests"
    ],
    "Díjazás, árajánlat és megvalósítási feltételek": [
      "Fees, quotation and implementation terms",
      "Honorar, Angebot und Umsetzungsbedingungen"
    ],
    "Folyamat áttekintése": [
      "Process overview",
      "Ablauf im Überblick"
    ],
    "Automatikus helyi mentés": [
      "Automatic local draft saving",
      "Automatische lokale Entwurfsspeicherung"
    ]
  };
  const idx = lang === 'de' ? 1 : 0;
  const norm = s => String(s || '').replace(/\s+/g,' ').trim();
  const t = n => {
    if (!n || n.nodeType !== Node.TEXT_NODE) return;
    const p = n.parentElement;
    if (!p || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(p.tagName)) return;
    const k = norm(n.nodeValue); const pair = remainingCopy[k] || L[k]; if (!pair) return;
    const raw=n.nodeValue; n.nodeValue=(raw.match(/^\s*/)?.[0]||'')+pair[idx]+(raw.match(/\s*$/)?.[0]||'');
  };
  const run = r => { const root=r||document.body; if(!root)return; if(root.nodeType===Node.TEXT_NODE){t(root);return;} const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); const a=[]; while(w.nextNode())a.push(w.currentNode); a.forEach(t); };
  const start=()=>{
    run(document.body);
    for (const el of document.querySelectorAll('[aria-label]')) {
      const pair = remainingLabels[el.getAttribute('aria-label')];
      if (pair) el.setAttribute('aria-label', pair[idx]);
    }
    const o=new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')t(m.target);m.addedNodes.forEach(run);}));o.observe(document.body,{subtree:true,childList:true,characterData:true});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();