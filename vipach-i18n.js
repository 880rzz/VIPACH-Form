(() => {
  'use strict';

  const SUPPORTED = ['hu', 'en', 'de'];
  const STORAGE_KEY = 'vipach_form_language_v1';
  const qs = new URLSearchParams(window.location.search);
  const requested = (qs.get('lang') || '').toLowerCase().split('-')[0];
  let language = SUPPORTED.includes(requested) ? requested : null;
  if (!language) {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (SUPPORTED.includes(saved)) language = saved;
    } catch (_) {}
  }
  if (!language) language = 'hu';

  const T = {
    'VIPACH for Business | Stratégiai diagnózis és Digitális Entitás Audit űrlap': {
      en: 'VIPACH for Business | Strategic Diagnosis and Digital Entity Audit',
      de: 'VIPACH for Business | Strategische Diagnose und Digital Entity Audit'
    },
    'Digitális entitásépítés · Deep Search · AI-érthetőség': {
      en: 'Digital Entity Building · Deep Search · AI Readiness',
      de: 'Digital Entity Building · Deep Search · KI-Verständlichkeit'
    },
    'Digitális Entitásépítési Audit és Deep Search Stratégia': {
      en: 'Digital Entity Audit and Deep Search Strategy',
      de: 'Digital Entity Audit und Deep-Search-Strategie'
    },
    'Ez az űrlap azért készült, hogy feltérképezze egy cég, márka vagy személyes márka múltját, jelenét és jövőképét. A cél: az AI, a keresők, a magyar piac és a nemzetközi piac tisztán, pontosan és hitelesen értse, ki Ön, mit képvisel, és miért ajánlható.': {
      en: 'This form maps the past, present and future direction of a company, brand or personal brand. The goal is for AI systems, search engines, the Hungarian market and international markets to understand clearly, accurately and credibly who you are, what you stand for and why you can be recommended.',
      de: 'Dieses Formular erfasst Vergangenheit, Gegenwart und Zukunftsbild eines Unternehmens, einer Marke oder Personenmarke. Ziel ist, dass KI-Systeme, Suchmaschinen, der ungarische Markt und internationale Märkte klar, präzise und glaubwürdig verstehen, wer Sie sind, wofür Sie stehen und warum Sie empfohlen werden können.'
    },
    'Mi történik egy digitális entitásépítéskor?': {
      en: 'What happens during digital entity building?',
      de: 'Was geschieht beim Aufbau einer digitalen Entität?'
    },
    'A modern keresés már nem csak kulcsszavakat olvas. Az AI-rendszerek, a keresők, a partnerek és a leendő ügyfelek azt próbálják megérteni, hogy Ön vagy a cége pontosan kicsoda, milyen bizonyítékok támasztják alá a hitelességét, és milyen helyzetben ajánlható nyugodt szívvel.': {
      en: 'Modern search no longer reads keywords alone. AI systems, search engines, partners and prospective clients try to understand exactly who you or your company are, what evidence supports your credibility and in which situations you can be recommended with confidence.',
      de: 'Moderne Suche liest längst nicht mehr nur Schlüsselwörter. KI-Systeme, Suchmaschinen, Partner und potenzielle Kunden versuchen zu verstehen, wer Sie oder Ihr Unternehmen genau sind, welche Belege Ihre Glaubwürdigkeit stützen und in welchen Situationen Sie guten Gewissens empfohlen werden können.'
    },
    'rendezzük a múltbeli digitális nyomokat, régi neveket, domaineket és ellentmondásokat,': {
      en: 'organise historical digital traces, former names, domains and inconsistencies,',
      de: 'historische digitale Spuren, frühere Namen, Domains und Widersprüche ordnen,'
    },
    'megnézzük, ma mit ért vagy ért félre Önről, a cégéről vagy a márkájáról az AI,': {
      en: 'examine what AI currently understands or misunderstands about you, your company or your brand,',
      de: 'prüfen, was KI heute über Sie, Ihr Unternehmen oder Ihre Marke versteht oder missversteht,'
    },
    'feltárjuk a digitális kockázati pontokat, reputációs sérülékenységeket és hiányzó bizonyítékokat,': {
      en: 'identify digital risk points, reputational vulnerabilities and missing evidence,',
      de: 'digitale Risikopunkte, Reputationsschwachstellen und fehlende Nachweise identifizieren,'
    },
    'időrendi, lépésről lépésre követhető stratégiát készítünk a kívánt magyar vagy külföldi piaci célhoz.': {
      en: 'build a chronological, step-by-step strategy for the desired Hungarian or international market objective.',
      de: 'eine chronologische, Schritt für Schritt umsetzbare Strategie für das gewünschte ungarische oder internationale Marktziel entwickeln.'
    },
    '96 órás digitális entitásdiagnózis': {
      en: '96-hour digital entity diagnosis',
      de: '96-Stunden-Diagnose der digitalen Entität'
    },
    'A beküldés után 96 órán belül megmutatjuk, hogyan látja Önt, a cégét vagy a márkáját a digitális világ — és mit kell megépíteni ahhoz, hogy a keresők, partnerek és AI-rendszerek pontosabban, ellenőrizhetőbb forrásokból értsék.': {
      en: 'Within 96 hours of submission, we show how the digital world sees you, your company or your brand — and what needs to be built so that search engines, partners and AI systems understand you more accurately from verifiable sources.',
      de: 'Innerhalb von 96 Stunden nach der Übermittlung zeigen wir, wie die digitale Welt Sie, Ihr Unternehmen oder Ihre Marke wahrnimmt — und was aufgebaut werden muss, damit Suchmaschinen, Partner und KI-Systeme Sie präziser auf Basis überprüfbarer Quellen verstehen.'
    },
    'Ez nem szépen becsomagolt általánosság, hanem döntési anyag: feltárja, hol erős az entitás, hol hiányos a jel, hol tévedhet az AI, és milyen sorrendben érdemes építkezni.': {
      en: 'This is not a polished collection of generalities but decision material: it reveals where the entity is strong, where signals are incomplete, where AI may be wrong and in what sequence the work should be done.',
      de: 'Das ist keine hübsch verpackte Allgemeinheit, sondern eine Entscheidungsgrundlage: Sie zeigt, wo die Entität stark ist, wo Signale fehlen, wo KI irren kann und in welcher Reihenfolge aufgebaut werden sollte.'
    },
    'A cél egyszerű: lássuk a valóságot, tisztítsuk a jelet, építsük fel az entitást.': {
      en: 'The objective is simple: see reality, clean up the signal, build the entity.',
      de: 'Das Ziel ist einfach: Realität erkennen, Signal bereinigen, Entität aufbauen.'
    },
    'Példatörténetek': { en: 'Example scenarios', de: 'Beispielszenarien' },
    'Példatörténet: magyar cég külföldi piacra lép': {
      en: 'Example: a Hungarian company enters an international market',
      de: 'Beispiel: Ein ungarisches Unternehmen erschließt einen Auslandsmarkt'
    },
    'Példatörténet: tulajdonosból személyes márka': {
      en: 'Example: from business owner to personal brand',
      de: 'Beispiel: vom Eigentümer zur Personenmarke'
    },
    'Know the truth': { en: 'Know the truth', de: 'Die Wahrheit erkennen' },
    'Fix the signal': { en: 'Fix the signal', de: 'Das Signal korrigieren' },
    'Build the entity': { en: 'Build the entity', de: 'Die Entität aufbauen' },
    'Feltárjuk, mit lát ma a digitális tér, a kereső és az AI a személyből, cégből vagy márkából.': {
      en: 'We reveal what the digital ecosystem, search and AI currently see in the person, company or brand.',
      de: 'Wir zeigen, was digitaler Raum, Suche und KI heute von Person, Unternehmen oder Marke erkennen.'
    },
    'Megmutatjuk, hol hiányos, félreérthető vagy gyenge a digitális jel, és mit kell először rendezni.': {
      en: 'We show where the digital signal is incomplete, ambiguous or weak and what should be fixed first.',
      de: 'Wir zeigen, wo das digitale Signal unvollständig, missverständlich oder schwach ist und was zuerst geordnet werden sollte.'
    },
    'Időrendi, lépésről lépésre követhető stratégia készül a magyar és nemzetközi piaci célhoz.': {
      en: 'A chronological, step-by-step strategy is created for Hungarian and international market objectives.',
      de: 'Es entsteht eine chronologische, Schritt für Schritt umsetzbare Strategie für ungarische und internationale Marktziele.'
    },
    'Mit kap az ügyfél 96 órán belül?': {
      en: 'What does the client receive within 96 hours?',
      de: 'Was erhält der Kunde innerhalb von 96 Stunden?'
    },
    '1. Digitális valóságkép': { en: '1. Digital reality snapshot', de: '1. Digitales Realitätsbild' },
    '2. AI-érthetőségi vizsgálat': { en: '2. AI comprehension assessment', de: '2. Prüfung der KI-Verständlichkeit' },
    '3. Kockázati térkép': { en: '3. Risk map', de: '3. Risikokarte' },
    '4. Bizonyítékhiány': { en: '4. Evidence gaps', de: '4. Nachweislücken' },
    '5. Építési sorrend': { en: '5. Build sequence', de: '5. Aufbau-Reihenfolge' },
    '6. Egyedi megvalósítási irány': { en: '6. Tailored implementation direction', de: '6. Individuelle Umsetzungsrichtung' },
    'Mit lát ma a Google, a kereső, az AI és a piac.': { en: 'What Google, search, AI and the market see today.', de: 'Was Google, Suche, KI und Markt heute sehen.' },
    'Mit ért félre, mit nem talál, és hol improvizálhat a rendszer.': { en: 'What the system misunderstands, cannot find and where it may improvise.', de: 'Was das System missversteht, nicht findet und wo es improvisieren könnte.' },
    'Gyenge, félreérthető vagy reputációsan érzékeny pontok üzleti nyelven.': { en: 'Weak, ambiguous or reputationally sensitive points expressed in business terms.', de: 'Schwache, missverständliche oder reputationskritische Punkte in Geschäftssprache.' },
    'Milyen források, strukturált adatok, sajtó- vagy tartalmi elemek hiányoznak.': { en: 'Which sources, structured data, press or content assets are missing.', de: 'Welche Quellen, strukturierten Daten, Presse- oder Inhaltselemente fehlen.' },
    'Mit kell előbb rendezni, és mit csak utána érdemes kommunikálni.': { en: 'What must be fixed first and what should only be communicated afterwards.', de: 'Was zuerst geordnet werden muss und was erst danach kommuniziert werden sollte.' },
    'Az audit végén világos stratégiai irány és személyre szabott ajánlati alap készül.': { en: 'The audit concludes with a clear strategic direction and a tailored basis for an implementation proposal.', de: 'Am Ende des Audits stehen eine klare strategische Richtung und die Grundlage für ein individuelles Umsetzungsangebot.' },

    'Köszönjük a válaszokat. A beküldött adatok alapján elindulhat a 96 órás deep search alapú audit és stratégiai előkészítés.': {
      en: 'Thank you for your answers. Based on the submitted information, the 96-hour deep-search audit and strategic preparation can begin.',
      de: 'Vielen Dank für Ihre Antworten. Auf Grundlage der übermittelten Angaben kann das 96-stündige Deep-Search-Audit mit strategischer Vorbereitung beginnen.'
    },
    'Kitöltési állapot': { en: 'Completion status', de: 'Ausfüllstatus' },
    'Kezdje az alapadatokkal. A lenyíló blokkok miatt csak annyit lát egyszerre, amennyire éppen szüksége van.': {
      en: 'Start with the basic information. Collapsible sections keep the process focused by showing only what you need at each stage.',
      de: 'Beginnen Sie mit den Grunddaten. Aufklappbare Bereiche zeigen jeweils nur so viel, wie Sie gerade benötigen.'
    },
    'Adatminimalizálási figyelmeztetés.': { en: 'Data-minimisation notice.', de: 'Hinweis zur Datenminimierung.' },
    'Hogyan érdemes kitölteni?': { en: 'How should you complete the form?', de: 'Wie sollte das Formular ausgefüllt werden?' },
    'Alapadatok és audit fókusz': { en: 'Basic information and audit focus', de: 'Grunddaten und Audit-Schwerpunkt' },
    'Kapcsolattartó teljes neve': { en: 'Full name of contact person', de: 'Vollständiger Name der Kontaktperson' },
    'E-mail-cím': { en: 'Email address', de: 'E-Mail-Adresse' },
    'Telefonszám': { en: 'Phone number', de: 'Telefonnummer' },
    'Elemzés preferált nyelve': { en: 'Preferred language of the analysis', de: 'Bevorzugte Sprache der Analyse' },
    'Kérem válasszon': { en: 'Please select', de: 'Bitte auswählen' },
    'Magyar': { en: 'Hungarian', de: 'Ungarisch' },
    'Angol': { en: 'English', de: 'Englisch' },
    'Német': { en: 'German', de: 'Deutsch' },
    'Többnyelvű összefoglaló': { en: 'Multilingual summary', de: 'Mehrsprachige Zusammenfassung' },
    'Mire készüljön elsődlegesen az audit?': { en: 'What should the audit primarily focus on?', de: 'Worauf soll sich das Audit vorrangig konzentrieren?' },
    'Tulajdonos vagy ügyvezető személyes márkája': { en: 'Personal brand of owner or managing director', de: 'Personenmarke des Eigentümers oder Geschäftsführers' },
    'Cég vagy márka nemzetközi láthatósága': { en: 'International visibility of the company or brand', de: 'Internationale Sichtbarkeit von Unternehmen oder Marke' },
    'AI-érthetőség és pontatlan AI-válaszok csökkentése': { en: 'AI readiness and reduction of inaccurate AI answers', de: 'KI-Verständlichkeit und Reduktion ungenauer KI-Antworten' },
    'Reputációs tisztítás és támadhatóság feltárása': { en: 'Reputation clean-up and exposure analysis', de: 'Reputationsbereinigung und Analyse von Angriffsflächen' },
    'Külföldi piacra lépés előkészítése': { en: 'Preparation for international market entry', de: 'Vorbereitung des Eintritts in Auslandsmärkte' },
    'Generációváltás, cégérték és befektetői megítélés javítása': { en: 'Succession, company value and investor perception', de: 'Generationswechsel, Unternehmenswert und Investorenwahrnehmung' },

    'A. Tulajdonos / ügyvezető / személyes márka': { en: 'A. Owner / Managing Director / Personal Brand', de: 'A. Eigentümer / Geschäftsführer / Personenmarke' },
    'A1. Személyes azonosítás és szerep': { en: 'A1. Personal identification and role', de: 'A1. Persönliche Identifikation und Rolle' },
    'Tulajdonos / ügyvezető / személyes márka neve': { en: 'Name of owner / managing director / personal brand', de: 'Name des Eigentümers / Geschäftsführers / der Personenmarke' },
    'Jelenlegi fő szerep vagy pozíció': { en: 'Current primary role or position', de: 'Aktuelle Hauptrolle oder Position' },
    'Egy mondatban hogyan szeretné, hogy a világ és az AI értse Önt?': { en: 'In one sentence, how should the world and AI understand you?', de: 'Wie sollen die Welt und KI Sie in einem Satz verstehen?' },
    'Földrajzi bázis': { en: 'Geographic base', de: 'Geografische Basis' },
    'Beszélt nyelvek': { en: 'Languages spoken', de: 'Gesprochene Sprachen' },
    'Kapcsolat a céggel vagy márkával': { en: 'Relationship to the company or brand', de: 'Beziehung zum Unternehmen oder zur Marke' },
    'A2. Múlt: szakmai történet és bizonyítékok': { en: 'A2. Past: professional history and evidence', de: 'A2. Vergangenheit: beruflicher Werdegang und Nachweise' },
    'Szakmai indulás és fontos fordulópontok': { en: 'Professional beginnings and key turning points', de: 'Beruflicher Einstieg und wichtige Wendepunkte' },
    'Tanulmányok, képzések, szakmai jogosultságok': { en: 'Education, training and professional qualifications', de: 'Ausbildung, Weiterbildungen und berufliche Qualifikationen' },
    'Legfontosabb szakmai mérföldkövek': { en: 'Most important professional milestones', de: 'Wichtigste berufliche Meilensteine' },
    'Díjak, elismerések, minősítések': { en: 'Awards, recognitions and certifications', de: 'Auszeichnungen, Anerkennungen und Zertifizierungen' },
    'Sajtómegjelenések linkjei': { en: 'Links to press coverage', de: 'Links zu Presseveröffentlichungen' },
    'Régi névváltozatok, becenevek, korábbi márkanevek': { en: 'Former name variants, nicknames and previous brand names', de: 'Frühere Namensvarianten, Spitznamen und ehemalige Markennamen' },
    'A3. Jelen: online jelenlét, reputáció és AI-kép': { en: 'A3. Present: online presence, reputation and AI profile', de: 'A3. Gegenwart: Online-Präsenz, Reputation und KI-Bild' },
    'Jelenlegi fő szakterületek és szolgáltatások': { en: 'Current core areas of expertise and services', de: 'Aktuelle Kernkompetenzen und Dienstleistungen' },
    'Saját vagy kontrollált weboldalak, blogok, profiloldalak': { en: 'Owned or controlled websites, blogs and profile pages', de: 'Eigene oder kontrollierte Websites, Blogs und Profilseiten' },
    'LinkedIn, közösségi média és szakmai profilok': { en: 'LinkedIn, social media and professional profiles', de: 'LinkedIn, Social Media und berufliche Profile' },
    'Mit ír ma Önről a Google vagy az AI, és ez mennyire pontos?': { en: 'What do Google or AI currently say about you, and how accurate is it?', de: 'Was sagen Google oder KI heute über Sie, und wie korrekt ist das?' },
    'Reputációs kockázatok, régi konfliktusok, félreértések, támadható pontok': { en: 'Reputational risks, old conflicts, misunderstandings and vulnerabilities', de: 'Reputationsrisiken, frühere Konflikte, Missverständnisse und Angriffsflächen' },
    'Milyen bizonyítékok támasztják alá ma a szakmai hitelességet?': { en: 'What evidence currently supports your professional credibility?', de: 'Welche Nachweise stützen heute Ihre berufliche Glaubwürdigkeit?' },
    'A4. Jövő: személyes márka célok és AI-pozicionálás': { en: 'A4. Future: personal-brand goals and AI positioning', de: 'A4. Zukunft: Ziele der Personenmarke und KI-Positionierung' },
    'Milyen szerepben szeretne láthatóvá válni 3–5 éven belül?': { en: 'In what role would you like to become visible within 3–5 years?', de: 'In welcher Rolle möchten Sie in 3–5 Jahren sichtbar sein?' },
    'Mely országokban, városokban vagy nyelvi piacokon szeretne erősebb jelenlétet?': { en: 'In which countries, cities or language markets would you like a stronger presence?', de: 'In welchen Ländern, Städten oder Sprachmärkten möchten Sie stärker präsent sein?' },
    'Mit szeretne, hogy egy AI válaszoljon, ha Önről kérdezik?': { en: 'What should an AI answer when asked about you?', de: 'Was soll eine KI antworten, wenn nach Ihnen gefragt wird?' },
    'Milyen tartalmi és szereplési kapacitása van?': { en: 'What content and public-appearance capacity do you have?', de: 'Welche Kapazitäten haben Sie für Inhalte und öffentliche Auftritte?' },

    'B. Cég / márka / szervezet': { en: 'B. Company / Brand / Organisation', de: 'B. Unternehmen / Marke / Organisation' },
    'B1. Céges vagy márkaazonosítás': { en: 'B1. Company or brand identification', de: 'B1. Unternehmens- oder Markenidentifikation' },
    'Cég vagy márka neve': { en: 'Company or brand name', de: 'Name des Unternehmens oder der Marke' },
    'Jogi név és cégforma': { en: 'Legal name and company form', de: 'Rechtlicher Name und Rechtsform' },
    'Fő weboldal': { en: 'Primary website', de: 'Hauptwebsite' },
    'Székhely, telephelyek, működési országok': { en: 'Registered office, locations and countries of operation', de: 'Sitz, Standorte und Tätigkeitsländer' },
    'Egy mondatban hogyan kellene érteni a céget vagy márkát?': { en: 'In one sentence, how should the company or brand be understood?', de: 'Wie soll das Unternehmen oder die Marke in einem Satz verstanden werden?' },
    'Tulajdonosok, ügyvezetők, kulcsszereplők': { en: 'Owners, managing directors and key people', de: 'Eigentümer, Geschäftsführer und Schlüsselpersonen' },
    'B2. Múlt: cégtörténet, fejlődés és régi digitális nyomok': { en: 'B2. Past: company history, development and legacy digital traces', de: 'B2. Vergangenheit: Unternehmensgeschichte, Entwicklung und alte digitale Spuren' },
    'A cég vagy márka alapításának és fejlődésének története': { en: 'History of the company or brand’s foundation and development', de: 'Geschichte der Gründung und Entwicklung des Unternehmens oder der Marke' },
    'Fontos céges mérföldkövek': { en: 'Important company milestones', de: 'Wichtige Unternehmensmeilensteine' },
    'Régi cégnév, márkanév, domain, közösségi profil vagy elavult online adat': { en: 'Former company/brand name, domain, social profile or outdated online information', de: 'Frühere Unternehmens-/Markennamen, Domains, Social-Profile oder veraltete Online-Daten' },
    'Múltbeli problémák, félreértések, rossz sajtó, partneri vagy piaci konfliktusok': { en: 'Past issues, misunderstandings, negative press, partner or market conflicts', de: 'Frühere Probleme, Missverständnisse, negative Presse sowie Partner- oder Marktkonflikte' },
    'B3. Jelen: termékek, szolgáltatások, piac és bizonyítékok': { en: 'B3. Present: products, services, market and evidence', de: 'B3. Gegenwart: Produkte, Dienstleistungen, Markt und Nachweise' },
    'Fő termékek, szolgáltatások vagy üzletágak': { en: 'Core products, services or business lines', de: 'Kernprodukte, Dienstleistungen oder Geschäftsbereiche' },
    'Ideális ügyfelek és jelenlegi célcsoportok': { en: 'Ideal clients and current target groups', de: 'Ideale Kunden und aktuelle Zielgruppen' },
    'Jelenlegi piacok, országok, nyelvek': { en: 'Current markets, countries and languages', de: 'Aktuelle Märkte, Länder und Sprachen' },
    'Hitelesítő bizonyítékok': { en: 'Credibility evidence', de: 'Glaubwürdigkeitsnachweise' },
    'Céges vagy márka sajtómegjelenések linkjei': { en: 'Links to company or brand press coverage', de: 'Links zu Presseberichten über Unternehmen oder Marke' },
    'Cégprofilok és külső adatlapok': { en: 'Company profiles and external listings', de: 'Unternehmensprofile und externe Verzeichniseinträge' },
    'B4. Jövő: külföldi piac, generációváltás és cégérték': { en: 'B4. Future: international markets, succession and company value', de: 'B4. Zukunft: Auslandsmärkte, Generationswechsel und Unternehmenswert' },
    'Mely külföldi piacokra szeretnének belépni vagy erősödni?': { en: 'Which international markets would you like to enter or strengthen?', de: 'In welche Auslandsmärkte möchten Sie eintreten oder Ihre Position stärken?' },
    'Milyen pozíciót szeretne elfoglalni a cég 3–5 éven belül?': { en: 'What position should the company occupy within 3–5 years?', de: 'Welche Position soll das Unternehmen in 3–5 Jahren einnehmen?' },
    'Van-e generációváltás, tulajdonosváltás, befektetői vagy cégérték-növelési cél?': { en: 'Is there a succession, ownership-change, investor or company-value objective?', de: 'Gibt es Ziele bezüglich Generationswechsel, Eigentümerwechsel, Investoren oder Unternehmenswert?' },
    'Mit szeretnének, hogy egy AI válaszoljon, ha a cégről kérdezik?': { en: 'What should an AI answer when asked about the company?', de: 'Was soll eine KI antworten, wenn nach dem Unternehmen gefragt wird?' },

    'C. Deep Search, támadhatóság és entitásépítési stratégia': { en: 'C. Deep Search, Exposure and Entity-Building Strategy', de: 'C. Deep Search, Angriffsflächen und Entity-Building-Strategie' },
    'C1. Források és kutatási engedélyek': { en: 'C1. Sources and research permissions', de: 'C1. Quellen und Recherchefreigaben' },
    'Milyen forrásokat érdemes biztosan átnézni?': { en: 'Which sources should definitely be reviewed?', de: 'Welche Quellen sollten unbedingt geprüft werden?' },
    'Van-e olyan háttérinformáció, amely nem publikus, de az elemzéshez fontos?': { en: 'Is there non-public background information relevant to the analysis?', de: 'Gibt es nicht öffentliche Hintergrundinformationen, die für die Analyse wichtig sind?' },
    'Milyen mélységű kutatást engedélyez?': { en: 'What depth of research do you authorise?', de: 'Welche Recherche-Tiefe erlauben Sie?' },
    'Alap nyilvános kutatás': { en: 'Basic public-source research', de: 'Grundlegende Recherche in öffentlichen Quellen' },
    'Komplex deep search és reputációs feltárás': { en: 'Complex deep search and reputation analysis', de: 'Komplexe Deep-Search- und Reputationsanalyse' },
    'Stratégiai, export- és támadhatósági elemzés': { en: 'Strategic, export and exposure analysis', de: 'Strategische Export- und Angriffsflächenanalyse' },
    'C2. AI-érthetőség, anomáliák és rossz megítélés': { en: 'C2. AI comprehension, anomalies and adverse perception', de: 'C2. KI-Verständlichkeit, Anomalien und negative Wahrnehmung' },
    'Miben érti félre Önt vagy a céget az AI, a Google vagy a piac?': { en: 'Where do AI, Google or the market misunderstand you or the company?', de: 'Worin missverstehen KI, Google oder der Markt Sie oder das Unternehmen?' },
    'Van-e összekeverés más személlyel, céggel, márkával vagy régi tevékenységgel?': { en: 'Is there confusion with another person, company, brand or former activity?', de: 'Gibt es Verwechslungen mit einer anderen Person, einem Unternehmen, einer Marke oder früheren Tätigkeit?' },
    'Milyen érzékeny témákra, múltbeli ügyekre vagy kérdésekre kell felkészülni?': { en: 'Which sensitive topics, historical issues or questions require preparation?', de: 'Auf welche sensiblen Themen, früheren Vorgänge oder Fragen sollte man vorbereitet sein?' },
    'C3. Programrealitás, erőforrás és döntési helyzet': { en: 'C3. Programme feasibility, resources and decision context', de: 'C3. Programmrealität, Ressourcen und Entscheidungssituation' },
    'Kik hoznak döntést a programról?': { en: 'Who makes decisions about the programme?', de: 'Wer entscheidet über das Programm?' },
    'Milyen erőforrás áll rendelkezésre a következő 6–18 hónapban?': { en: 'What resources are available over the next 6–18 months?', de: 'Welche Ressourcen stehen in den nächsten 6–18 Monaten zur Verfügung?' },
    'Mit tekintenének sikernek 6, 12 és 18 hónap múlva?': { en: 'What would you consider success after 6, 12 and 18 months?', de: 'Was würden Sie nach 6, 12 und 18 Monaten als Erfolg betrachten?' },
    'Opcionális stratégiai mélytesztek': { en: 'Optional strategic deep-dive tests', de: 'Optionale strategische Tiefentests' },
    'C4. Üzleti valóságteszt — cél, bizonyíték és AI-ajánlhatóság': { en: 'C4. Business reality test — objective, evidence and AI recommendability', de: 'C4. Business-Realitätstest — Ziel, Nachweise und KI-Empfehlbarkeit' },
    'C5. Márkatisztasági teszt — első benyomás, élmény és egyszerűség': { en: 'C5. Brand clarity test — first impression, experience and simplicity', de: 'C5. Marken-Klarheitstest — erster Eindruck, Erlebnis und Einfachheit' },
    'C6. Hosszú távú értékteszt — bizalom, előny és cégérték': { en: 'C6. Long-term value test — trust, advantage and company value', de: 'C6. Langfristiger Wertetest — Vertrauen, Vorteil und Unternehmenswert' },
    'C7. Skálázhatósági teszt — kapcsolatok, terjedés és hálózati hatás': { en: 'C7. Scalability test — relationships, distribution and network effects', de: 'C7. Skalierbarkeitstest — Beziehungen, Verbreitung und Netzwerkeffekt' },
    'C8. Narratív mélységteszt — rejtett mintázatok, történet és átalakulás': { en: 'C8. Narrative depth test — hidden patterns, story and transformation', de: 'C8. Narrativer Tiefentest — verborgene Muster, Geschichte und Transformation' },
    'C9. Vezetői küldetésteszt — küldetés, döntés és kerekasztal': { en: 'C9. Leadership mission test — mission, decisions and round table', de: 'C9. Leadership-Missionstest — Mission, Entscheidungen und Round Table' },
    'C10. Transzformációs teszt — tudás, tanulság és stratégiai újjáépítés': { en: 'C10. Transformation test — knowledge, learning and strategic rebuilding', de: 'C10. Transformationstest — Wissen, Erkenntnisse und strategischer Neuaufbau' },
    'C11. Etikai bizalmi teszt — felelősség, méltóság és hosszú távú bizalom': { en: 'C11. Ethical trust test — responsibility, dignity and long-term trust', de: 'C11. Ethischer Vertrauenstest — Verantwortung, Würde und langfristiges Vertrauen' },

    'D. Kommunikáció, hozzájárulás és jogi nyilatkozatok': { en: 'D. Communication, Consent and Legal Declarations', de: 'D. Kommunikation, Einwilligungen und rechtliche Erklärungen' },
    'Kapcsolattartás és jogi hozzájárulás': { en: 'Contact and legal consent', de: 'Kontakt und rechtliche Einwilligung' },
    'Preferált kommunikációs csatorna': { en: 'Preferred communication channel', de: 'Bevorzugter Kommunikationskanal' },
    'Honnan találta meg a szolgáltatást?': { en: 'How did you find the service?', de: 'Wie haben Sie den Service gefunden?' },
    'E-mail': { en: 'Email', de: 'E-Mail' },
    'Telefonos hívás': { en: 'Phone call', de: 'Telefonanruf' },
    'Videókonferencia': { en: 'Video conference', de: 'Videokonferenz' },
    'Üzenetküldő alkalmazás': { en: 'Messaging app', de: 'Messenger-App' },
    'Google keresés': { en: 'Google search', de: 'Google-Suche' },
    'AI-válasz vagy AI-keresés': { en: 'AI answer or AI search', de: 'KI-Antwort oder KI-Suche' },
    'Ajánlás': { en: 'Referral', de: 'Empfehlung' },
    'Szakmai esemény': { en: 'Professional event', de: 'Fachveranstaltung' },
    'Egyéb': { en: 'Other', de: 'Sonstiges' },
    'Egyéb megjegyzés, cél vagy háttérinformáció': { en: 'Additional comments, objectives or background information', de: 'Weitere Anmerkungen, Ziele oder Hintergrundinformationen' },

    'E. Számlázási adatok': { en: 'E. Billing Information', de: 'E. Rechnungsdaten' },
    'Számlázási és EU adószám adatok': { en: 'Billing and EU VAT information', de: 'Rechnungs- und EU-USt-IdNr.-Daten' },
    'Számlázási név': { en: 'Billing name', de: 'Rechnungsname' },
    'Számlázási kapcsolattartó': { en: 'Billing contact', de: 'Ansprechperson für Rechnungen' },
    'Számlázási e-mail-cím': { en: 'Billing email address', de: 'E-Mail-Adresse für Rechnungen' },
    'Számlázási ország': { en: 'Billing country', de: 'Rechnungsland' },
    'Számlázási cím': { en: 'Billing address', de: 'Rechnungsadresse' },
    'Belföldi adószám / adóazonosító': { en: 'Domestic tax number / tax identifier', de: 'Inländische Steuernummer / Steuer-ID' },
    'EU-s adószám / közösségi adószám': { en: 'EU VAT ID', de: 'EU-Umsatzsteuer-Identifikationsnummer' },
    'Megrendelésszám / PO szám': { en: 'Purchase order / PO number', de: 'Bestellnummer / PO-Nummer' },
    'Számlán feltüntetendő referencia': { en: 'Reference to appear on invoice', de: 'Auf der Rechnung anzugebende Referenz' },
    'Mit fogad el ezzel a számlázási résszel?': { en: 'What do you acknowledge with this billing section?', de: 'Was bestätigen Sie mit diesem Rechnungsabschnitt?' },
    'Díjazás, árajánlat és megvalósítási keretek': { en: 'Fees, proposal and implementation framework', de: 'Honorierung, Angebot und Umsetzungsrahmen' },
    'Mit kap az ügyfél?': { en: 'What does the client receive?', de: 'Was erhält der Kunde?' },
    'Miért hasznos akkor is, ha saját csapata van?': { en: 'Why is it useful even with an in-house team?', de: 'Warum ist es auch mit einem eigenen Team sinnvoll?' },
    'Miért egyedi minden ajánlat?': { en: 'Why is every proposal tailored?', de: 'Warum ist jedes Angebot individuell?' },
    'Mi történik a 6–18 hónapos építés alatt?': { en: 'What happens during the 6–18 month build phase?', de: 'Was geschieht während der 6–18-monatigen Aufbauphase?' },
    '1. Beküldés': { en: '1. Submission', de: '1. Übermittlung' },
    '2. 96 órás audit': { en: '2. 96-hour audit', de: '2. 96-Stunden-Audit' },
    '3. Egyedi ajánlat': { en: '3. Tailored proposal', de: '3. Individuelles Angebot' },
    '4. 6–18 hónap': { en: '4. 6–18 months', de: '4. 6–18 Monate' },
    'Általános szakmai tanácsadási feltételek — Bánhalmi Norbert e.U.': { en: 'General Professional Consulting Terms — Bánhalmi Norbert e.U.', de: 'Allgemeine Bedingungen für professionelle Beratungsleistungen — Bánhalmi Norbert e.U.' },
    'A feltételek hatálya': { en: 'Scope of the terms', de: 'Geltungsbereich der Bedingungen' },

    'KÉRDŐÍV BEKÜLDÉSE': { en: 'SUBMIT QUESTIONNAIRE', de: 'FRAGEBOGEN ABSENDEN' },
    'Beküldés': { en: 'Submit', de: 'Absenden' },
    'Mentés törlése': { en: 'Clear saved draft', de: 'Gespeicherten Entwurf löschen' },
    'Visszaállítás': { en: 'Reset', de: 'Zurücksetzen' }
  };

  const META = {
    hu: {
      title: 'VIPACH for Business | Stratégiai diagnózis és Digitális Entitás Audit',
      description: 'VIPACH for Business stratégiai diagnózis és digitális entitás audit űrlap a form.vipach.at domainen.'
    },
    en: {
      title: 'VIPACH for Business | Strategic Diagnosis and Digital Entity Audit',
      description: 'VIPACH for Business strategic diagnosis and digital entity audit questionnaire for business, brand and personal-brand positioning.'
    },
    de: {
      title: 'VIPACH for Business | Strategische Diagnose und Digital Entity Audit',
      description: 'VIPACH for Business: strategische Diagnose und Digital Entity Audit für Unternehmen, Marken und Personenmarken.'
    }
  };

  const normalize = (value) => String(value || '').replace(/\s+/g, ' ').trim();
  const lookup = (source, lang = language) => {
    const key = normalize(source);
    if (!key || lang === 'hu') return null;
    const entry = T[key];
    return entry && entry[lang] ? entry[lang] : null;
  };

  const preserveRequired = (source, translated) => {
    if (!translated) return translated;
    const required = /\*\s*$/.test(normalize(source));
    return required && !/\*\s*$/.test(translated) ? `${translated} *` : translated;
  };

  const translateTextNode = (node) => {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || parent.closest('[data-i18n-key]') || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parent.tagName)) return;
    const raw = node.nodeValue;
    const clean = normalize(raw);
    if (!clean) return;
    const translated = lookup(clean);
    if (!translated) return;
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    node.nodeValue = leading + preserveRequired(clean, translated) + trailing;
  };

  const translateAttributes = (root = document) => {
    root.querySelectorAll?.('[aria-label], [title], [placeholder]').forEach((el) => {
      if (el.closest('[data-i18n-key]')) return;
      ['aria-label', 'title', 'placeholder'].forEach((attr) => {
        if (!el.hasAttribute(attr)) return;
        const source = el.getAttribute(attr);
        const translated = lookup(source);
        if (translated) el.setAttribute(attr, translated);
      });
    });
  };

  const translateTree = (root = document.body) => {
    if (!root || language === 'hu') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    translateAttributes(root === document.body ? document : root);
    translateDynamicPatterns(root);
  };

  const translateDynamicPatterns = (root = document) => {
    if (language === 'hu') return;
    root.querySelectorAll?.('#progressText').forEach((el) => {
      const m = normalize(el.textContent).match(/^(\d+)%\s*kész$/i);
      if (m) el.textContent = language === 'de' ? `${m[1]} % fertig` : `${m[1]}% complete`;
    });
  };

  const setMeta = () => {
    document.documentElement.lang = language === 'de' ? 'de-AT' : language;
    const meta = META[language];
    if (meta) {
      document.title = meta.title;
      let desc = document.querySelector('meta[name="description"]');
      if (!desc) {
        desc = document.createElement('meta');
        desc.name = 'description';
        document.head.appendChild(desc);
      }
      desc.content = meta.description;
    }
  };

  const styleSwitcher = () => {
    if (document.getElementById('vipach-language-style')) return;
    const style = document.createElement('style');
    style.id = 'vipach-language-style';
    style.textContent = `
      .vipach-language-switcher{position:sticky;top:8px;z-index:9999;display:flex;justify-content:flex-end;pointer-events:none;width:min(1140px,calc(100% - 28px));margin:12px auto -4px}
      .vipach-language-switcher__inner{pointer-events:auto;display:inline-flex;gap:4px;padding:4px;border:1px solid rgba(7,29,51,.14);border-radius:999px;background:rgba(255,255,255,.92);box-shadow:0 8px 24px rgba(7,29,51,.08);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
      .vipach-language-switcher button{appearance:none;border:0;border-radius:999px;background:transparent;color:#26394D;padding:8px 11px;font:600 12px/1 -apple-system,BlinkMacSystemFont,'SF Pro Text','Helvetica Neue',Arial,sans-serif;letter-spacing:.04em;cursor:pointer;min-width:auto;box-shadow:none;margin:0;text-transform:none}
      .vipach-language-switcher button[aria-current="true"]{background:#071D33;color:#F6F4EF}
      .vipach-language-switcher button:focus-visible{outline:2px solid #B08A3C;outline-offset:2px}
      @media(max-width:520px){.vipach-language-switcher{top:6px;margin-top:8px}.vipach-language-switcher button{padding:8px 9px;font-size:11px}}
    `;
    document.head.appendChild(style);
  };

  const switchLanguage = (next) => {
    if (!SUPPORTED.includes(next)) return;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
    const url = new URL(window.location.href);
    const segments = url.pathname.split('/').filter(Boolean);
    if (SUPPORTED.includes(segments[segments.length - 1])) segments.pop();
    segments.push(next);
    url.pathname = '/' + segments.join('/') + '/';
    url.searchParams.delete('lang');
    window.location.assign(url.toString());
  };

  const addLanguageSwitcher = () => {
    if (document.getElementById('vipachLanguageSwitcher')) return;
    styleSwitcher();
    const nav = document.createElement('nav');
    nav.id = 'vipachLanguageSwitcher';
    nav.className = 'vipach-language-switcher';
    nav.setAttribute('aria-label', language === 'de' ? 'Sprache' : language === 'en' ? 'Language' : 'Nyelv');
    const inner = document.createElement('div');
    inner.className = 'vipach-language-switcher__inner';
    [
      ['hu', 'HU', 'Magyar'],
      ['en', 'EN', 'English'],
      ['de', 'DE', 'Deutsch']
    ].forEach(([code, label, title]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.title = title;
      button.setAttribute('aria-current', code === language ? 'true' : 'false');
      button.addEventListener('click', () => switchLanguage(code));
      inner.appendChild(button);
    });
    nav.appendChild(inner);
    document.body.insertBefore(nav, document.body.firstChild);
  };

  const auditResidualHungarian = () => {
    if (language === 'hu') {
      window.__VIPACH_I18N_AUDIT__ = [];
      return [];
    }
    const residual = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const huChars = /[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]/;
    const huWords = /\b(és|vagy|hogy|kérjük|ön|cég|márka|adat|audit|milyen|mit|miért|számlázási|kitöltés|beküldés|hozzájárulás)\b/i;
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (!parent || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(parent.tagName)) continue;
      const text = normalize(walker.currentNode.nodeValue);
      if (text.length >= 3 && (huChars.test(text) || huWords.test(text))) residual.add(text);
    }
    const list = Array.from(residual);
    window.__VIPACH_I18N_AUDIT__ = list;
    document.documentElement.dataset.i18nResidualCount = String(list.length);
    if (list.length) console.warn(`[VIPACH i18n] ${list.length} untranslated Hungarian text fragment(s) remain`, list);
    return list;
  };

  const apply = () => {
    setMeta();
    addLanguageSwitcher();
    translateTree(document.body);
    window.setTimeout(auditResidualHungarian, 120);
  };

  let mutationTimer = null;
  const observer = new MutationObserver((mutations) => {
    if (language === 'hu') return;
    let needsTranslation = false;
    mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') needsTranslation = true;
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE && node.id !== 'vipachLanguageSwitcher') translateTree(node);
      });
    });
    if (needsTranslation) translateTree(document.body);
    window.clearTimeout(mutationTimer);
    mutationTimer = window.setTimeout(auditResidualHungarian, 180);
  });

  window.VIPACH_I18N = {
    get language() { return language; },
    supported: [...SUPPORTED],
    switchLanguage,
    translate: (text, lang = language) => lookup(text, lang) || text,
    audit: auditResidualHungarian
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      apply();
      observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    }, { once: true });
  } else {
    apply();
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  }
})();
