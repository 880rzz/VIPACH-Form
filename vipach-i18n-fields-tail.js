(() => {
  'use strict';

  const api = window.VIPACH_I18N_KEYS;
  if (!api) return;
  const lang = api.language;

  const F = {
    contactName: {
      label: { hu: 'Kapcsolattartó teljes neve', en: 'Full name of contact person', de: 'Vollständiger Name der Kontaktperson' },
      help: { hu: 'Az a kapcsolattartó, akihez vissza tudunk kérdezni. Jó stratégia ritkán születik teljes csendben — néha egyetlen pontosítás aranyat ér.', en: 'The contact person we can approach with follow-up questions. Strong strategy often depends on one precise clarification.', de: 'Die Kontaktperson für Rückfragen. Eine gute Strategie hängt oft von einer einzigen präzisen Klärung ab.' }
    },
    contactEmail: {
      label: { hu: 'E-mail-cím', en: 'Email address', de: 'E-Mail-Adresse' },
      help: { hu: 'Ide küldjük az elemzést, a pontosító kérdéseket és az audit utáni következő lépéseket.', en: 'We send the analysis, clarification questions and next steps after the audit to this address.', de: 'An diese Adresse senden wir die Analyse, Rückfragen und die nächsten Schritte nach dem Audit.' }
    },
    contactPhone: {
      label: { hu: 'Telefonszám', en: 'Phone number', de: 'Telefonnummer' },
      help: { hu: 'Akkor hasznos, ha a beküldött információ alapján gyors pontosításra van szükség.', en: 'Useful when the submitted information requires a quick clarification.', de: 'Hilfreich, wenn auf Basis der übermittelten Angaben eine schnelle Rückfrage erforderlich ist.' }
    },
    preferredLanguage: {
      label: { hu: 'Elemzés preferált nyelve', en: 'Preferred language of the analysis', de: 'Bevorzugte Sprache der Analyse' },
      help: { hu: 'A stratégia nyelve üzleti döntés is: másképp beszélünk a magyar piacnak, másképp egy osztrák, német vagy nemzetközi partnernek.', en: 'The language of the strategy is also a business decision: Hungarian, Austrian, German and international audiences require different framing.', de: 'Die Sprache der Strategie ist auch eine geschäftliche Entscheidung: Der ungarische, österreichische, deutsche und internationale Markt benötigen unterschiedliche Ansprache.' }
    },
    ownerFullName: {
      label: { hu: 'Tulajdonos / ügyvezető / személyes márka neve', en: 'Name of owner / managing director / personal brand', de: 'Name des Eigentümers / Geschäftsführers / der Personenmarke' },
      help: { hu: 'A hivatalosan és nyilvánosan használt név, amelyhez az entitásépítés kapcsolódik.', en: 'The official and publicly used name to which entity building should be connected.', de: 'Der offizielle und öffentlich verwendete Name, mit dem der Entitätsaufbau verknüpft werden soll.' }
    },
    ownerRole: {
      label: { hu: 'Jelenlegi fő szerep vagy pozíció', en: 'Current primary role or position', de: 'Aktuelle Hauptrolle oder Position' },
      help: { hu: 'Segít meghatározni, hogy az AI vezetőként, szakértőként, alapítóként, művészként, tanácsadóként vagy más szerepben értelmezze a személyt.', en: 'Helps define whether AI should understand the person as an executive, expert, founder, artist, adviser or in another role.', de: 'Hilft festzulegen, ob KI die Person als Führungskraft, Experte, Gründer, Künstler, Berater oder in einer anderen Rolle verstehen soll.' }
    },
    ownerBaseCountry: {
      label: { hu: 'Földrajzi bázis', en: 'Geographic base', de: 'Geografischer Standort' },
      help: { hu: 'A helyi és nemzetközi keresések miatt fontos, hogy melyik városhoz, országhoz vagy régióhoz kapcsolódik a személy.', en: 'Local and international search depends on the cities, countries or regions with which the person is associated.', de: 'Für lokale und internationale Suche ist wichtig, mit welchen Städten, Ländern oder Regionen die Person verbunden ist.' }
    },
    ownerLanguages: {
      label: { hu: 'Beszélt nyelvek', en: 'Languages spoken', de: 'Gesprochene Sprachen' },
      help: { hu: 'A nyelvi profil megmutatja, milyen piacokon lehet hitelesen kommunikálni és milyen nyelvű tartalmakat kell építeni.', en: 'The language profile shows where credible communication is possible and which language content should be developed.', de: 'Das Sprachprofil zeigt, auf welchen Märkten glaubwürdig kommuniziert werden kann und welche Sprachinhalte aufgebaut werden sollten.' }
    },
    companyName: {
      label: { hu: 'Cég vagy márka neve', en: 'Company or brand name', de: 'Unternehmens- oder Markenname' },
      help: { hu: 'A fő név, amely alatt a nemzetközi láthatóságot és AI-érthetőséget építeni szeretnék.', en: 'The primary name under which international visibility and AI comprehension should be built.', de: 'Der Hauptname, unter dem internationale Sichtbarkeit und KI-Verständlichkeit aufgebaut werden sollen.' }
    },
    legalName: {
      label: { hu: 'Jogi név és cégforma', en: 'Legal name and company form', de: 'Rechtlicher Name und Rechtsform' },
      help: { hu: 'A hivatalos azonosítás miatt fontos, különösen B2B, export, befektetői vagy partneri helyzetben.', en: 'Important for formal identification, especially in B2B, export, investor and partner contexts.', de: 'Wichtig für die formale Identifikation, insbesondere im B2B-, Export-, Investoren- und Partnerkontext.' }
    },
    companyWebsite: {
      label: { hu: 'Fő weboldal', en: 'Main website', de: 'Hauptwebsite' },
      help: { hu: 'A weboldal az egyik legerősebb kontrollált bizonyítékpont. Ha itt káosz van, az AI sem fog elegáns rendet varázsolni belőle.', en: 'The website is one of the strongest controlled evidence sources. If it is inconsistent, AI will inherit that inconsistency.', de: 'Die Website ist eine der stärksten kontrollierten Nachweisquellen. Ist sie inkonsistent, übernimmt KI diese Inkonsistenz.' }
    },
    companyBase: {
      label: { hu: 'Székhely, telephelyek, működési országok', en: 'Registered office, locations and countries of operation', de: 'Sitz, Standorte und Tätigkeitsländer' },
      help: { hu: 'A földrajzi adatok segítenek a lokális és nemzetközi keresési kontextus kialakításában.', en: 'Geographic data helps establish local and international search context.', de: 'Geografische Angaben helfen, den lokalen und internationalen Suchkontext aufzubauen.' }
    },
    communicationPreference: {
      label: { hu: 'Preferált kommunikációs csatorna', en: 'Preferred communication channel', de: 'Bevorzugter Kommunikationskanal' },
      help: { hu: 'Megmutatja, hogyan érdemes felvenni Önnel a kapcsolatot az audit során.', en: 'Shows how we should contact you during the audit.', de: 'Zeigt, wie wir Sie während des Audits am besten kontaktieren.' }
    },
    referralSource: {
      label: { hu: 'Honnan találta meg a szolgáltatást?', en: 'How did you find the service?', de: 'Wie haben Sie den Service gefunden?' },
      help: { hu: 'Ez segít érteni, milyen csatornán érkeznek az érdeklődők, és milyen előzetes információval rendelkeznek.', en: 'This helps us understand which channels generate enquiries and what information prospects already have.', de: 'Dies hilft zu verstehen, über welche Kanäle Anfragen entstehen und welche Vorinformationen Interessenten bereits haben.' }
    },
    additionalComments: {
      label: { hu: 'Egyéb megjegyzés, cél vagy háttérinformáció', en: 'Additional comment, objective or background information', de: 'Weitere Anmerkung, Ziel oder Hintergrundinformation' },
      help: { hu: 'Minden olyan információ ide kerülhet, amely segíthet pontosabban megérteni a helyzetet, a motivációt vagy az időbeli sürgősséget.', en: 'Add anything that helps us understand the situation, motivation or urgency more precisely.', de: 'Hier können Sie alles ergänzen, was hilft, Situation, Motivation oder zeitliche Dringlichkeit genauer zu verstehen.' }
    },
    consent_1: {
      label: { hu: 'Tudomásul veszem, hogy a megadott adatokat a VIPACH for Business kapcsolatfelvétel, stratégiai diagnózis, audit-előkészítés, esetleges ajánlatkészítés és ügyfélkommunikáció céljából kezeli. A jogalap az adatkezelési cél szerint szerződéskötést megelőző lépés, hozzájárulás, jogos érdek vagy jogi kötelezettség lehet.', en: 'I acknowledge that VIPACH for Business processes the information provided for contact, strategic diagnosis, audit preparation, possible proposal preparation and client communication. Depending on the purpose, the legal basis may be pre-contractual steps, consent, legitimate interests or a legal obligation.', de: 'Ich nehme zur Kenntnis, dass VIPACH for Business die angegebenen Daten für Kontaktaufnahme, strategische Diagnose, Auditvorbereitung, mögliche Angebotserstellung und Kundenkommunikation verarbeitet. Je nach Zweck kann die Rechtsgrundlage vorvertragliche Maßnahmen, Einwilligung, berechtigtes Interesse oder eine rechtliche Verpflichtung sein.' }
    },
    consent_2: {
      label: { hu: 'Tudomásul veszem, hogy az előzetes elemzés nyilvános forrásokra, az általam megadott adatokra, deep search kutatásra és emberi szakmai értelmezésre épülhet; az AI-eszközök csak elemzési segédeszközként használhatók, nem önálló döntéshozóként.', en: 'I acknowledge that the preliminary analysis may use public sources, information I provide, deep-search research and human professional interpretation; AI tools may be used only as analytical support, not as independent decision-makers.', de: 'Ich nehme zur Kenntnis, dass die Voranalyse auf öffentlichen Quellen, meinen Angaben, Deep-Search-Recherche und menschlicher fachlicher Bewertung beruhen kann; KI-Werkzeuge werden nur als Analysehilfen und nicht als eigenständige Entscheidungsträger eingesetzt.' }
    },
    consent_3: {
      label: { hu: 'Tudomásul veszem, hogy az audittal, pontosító kérdésekkel és ajánlat-előkészítéssel kapcsolatos kommunikáció e-mailben vagy szükség esetén telefonon történhet. Ez nem hírlevél-feliratkozás.', en: 'I acknowledge that communication concerning the audit, clarification questions and proposal preparation may take place by email or, where necessary, by phone. This is not a newsletter subscription.', de: 'Ich nehme zur Kenntnis, dass die Kommunikation zum Audit, zu Rückfragen und zur Angebotserstellung per E-Mail oder bei Bedarf telefonisch erfolgen kann. Dies ist keine Newsletter-Anmeldung.' }
    },
    consent_4: {
      label: { hu: 'Tudomásul veszem, hogy az audit során megadott üzleti, reputációs és stratégiai információk bizalmasan kezelendők, és az elemzés elkészítéséhez, dokumentálásához és ajánlat-előkészítéshez használhatók.', en: 'I acknowledge that business, reputational and strategic information provided during the audit is to be treated confidentially and may be used to prepare and document the analysis and to prepare a proposal.', de: 'Ich nehme zur Kenntnis, dass im Audit angegebene geschäftliche, reputationsbezogene und strategische Informationen vertraulich behandelt und zur Erstellung und Dokumentation der Analyse sowie zur Angebotserstellung verwendet werden können.' }
    },
    consent_5: {
      label: { hu: 'Elolvastam az űrlapban szereplő adatvédelmi tájékoztatót és szolgáltatói adatokat, és tudomásul veszem, hogy a szakmai tanácsadási feltételek az űrlap végén külön lenyíló blokkban olvashatók.', en: 'I have read the privacy notice and provider information in this form and acknowledge that the professional consulting terms are available in a separate expandable section at the end of the form.', de: 'Ich habe die Datenschutzhinweise und Anbieterinformationen in diesem Formular gelesen und nehme zur Kenntnis, dass die fachlichen Beratungsbedingungen in einem separaten aufklappbaren Abschnitt am Ende des Formulars verfügbar sind.' }
    },
    billingName: {
      label: { hu: 'Számlázási név', en: 'Billing name', de: 'Rechnungsname' },
      help: { hu: 'Az a cégnév, egyéni vállalkozói név vagy szervezeti név, amelyre az auditdíj számlázása történik.', en: 'The company, sole-trader or organisation name to which any audit fee would be invoiced.', de: 'Der Unternehmens-, Einzelunternehmer- oder Organisationsname, an den eine etwaige Auditgebühr fakturiert wird.' }
    },
    billingContact: {
      label: { hu: 'Számlázási kapcsolattartó', en: 'Billing contact', de: 'Ansprechpartner für Rechnungen' },
      help: { hu: 'Az a személy, aki a számlázással, díjbekérővel vagy adminisztratív pontosítással kapcsolatban elérhető.', en: 'The person available for invoicing, payment-request or administrative questions.', de: 'Die Person, die für Rechnungs-, Zahlungsanforderungs- oder administrative Rückfragen erreichbar ist.' }
    },
    billingEmail: {
      label: { hu: 'Számlázási e-mail-cím', en: 'Billing email address', de: 'E-Mail-Adresse für Rechnungen' },
      help: { hu: 'Ide érkezhet a számla, díjbekérő vagy a számlázással kapcsolatos pontosítás.', en: 'Invoices, payment requests or billing clarifications may be sent to this address.', de: 'An diese Adresse können Rechnungen, Zahlungsanforderungen oder Rückfragen zur Abrechnung gesendet werden.' }
    },
    billingCountry: {
      label: { hu: 'Számlázási ország', en: 'Billing country', de: 'Rechnungsland' },
      help: { hu: 'Az ország alapján lehet helyesen értelmezni az ÁFA/VAT-kezelést és az esetleges EU-s B2B számlázást.', en: 'The country is relevant for determining VAT treatment and possible EU B2B invoicing.', de: 'Das Land ist für die korrekte umsatzsteuerliche Behandlung und eine mögliche EU-B2B-Abrechnung relevant.' }
    },
    billingAddress: {
      label: { hu: 'Számlázási cím', en: 'Billing address', de: 'Rechnungsadresse' },
      help: { hu: 'A hivatalos számlázási cím: irányítószám, település, utca, házszám és szükség esetén emelet/ajtó.', en: 'Official billing address: postal code, city, street, house number and, where relevant, floor/unit.', de: 'Offizielle Rechnungsadresse: Postleitzahl, Ort, Straße, Hausnummer und gegebenenfalls Etage/Tür.' }
    },
    billingTaxNumber: {
      label: { hu: 'Belföldi adószám / adóazonosító', en: 'Domestic tax number / tax identifier', de: 'Inländische Steuernummer / Steuer-ID' },
      help: { hu: 'A megrendelő országában használt adószám vagy vállalkozói adóazonosító. Ha nincs külön adószám, ezt itt jelezni kell.', en: 'Tax number or business tax identifier used in the client’s country. If no separate tax number exists, indicate that here.', de: 'Im Land des Auftraggebers verwendete Steuernummer oder betriebliche Steuer-ID. Falls keine gesonderte Steuernummer besteht, geben Sie dies hier an.' }
    },
    billingEuVatId: {
      label: { hu: 'EU-s adószám / közösségi adószám', en: 'EU VAT ID / intra-Community VAT number', de: 'EU-USt-IdNr. / UID-Nummer' },
      help: { hu: 'Külön mező, mert EU-n belüli B2B szolgáltatásnál ez döntő lehet. Ha a megrendelő nem rendelkezik EU-s adószámmal, ezt a mezőben külön jelezni kell.', en: 'A separate field because it may be decisive for EU B2B services. If the client has no EU VAT ID, state that explicitly.', de: 'Ein separates Feld, da die UID bei EU-B2B-Leistungen entscheidend sein kann. Falls der Auftraggeber keine EU-USt-IdNr. besitzt, geben Sie dies ausdrücklich an.' }
    },
    purchaseOrderNumber: {
      label: { hu: 'Megrendelésszám / PO szám', en: 'Purchase order / PO number', de: 'Bestellnummer / PO-Nummer' },
      help: { hu: 'Nagyobb cégeknél ez segíthet abban, hogy a számla ne kallódjon el a pénzügy és a beszerzés Bermuda-háromszögében.', en: 'For larger organisations this helps ensure the invoice reaches finance and procurement correctly.', de: 'Bei größeren Unternehmen hilft dies, damit die Rechnung korrekt bei Finanzabteilung und Einkauf zugeordnet wird.' }
    },
    billingReference: {
      label: { hu: 'Számlán feltüntetendő referencia', en: 'Reference to appear on the invoice', de: 'Auf der Rechnung anzugebende Referenz' },
      help: { hu: 'Itt adható meg projektkód, kapcsolattartó neve vagy belső hivatkozás, amely segíti a könyvelést.', en: 'Enter a project code, contact name or internal reference that assists accounting.', de: 'Hier können Projektcode, Ansprechpartner oder interne Referenz für die Buchhaltung angegeben werden.' }
    },
    terms_acknowledgement: {
      label: { hu: 'Elolvastam és elfogadom a fenti általános szakmai tanácsadási feltételeket, és tudomásul veszem, hogy a felmérés 2 000 EUR szakmai értékű auditnak minősül, amely csak akkor készül díjmentesen, ha ezt előzetesen írásban visszaigazoltuk.', en: 'I have read and accept the general professional consulting terms above and acknowledge that the assessment constitutes an audit with a professional value of EUR 2,000, which is provided free of charge only where this has been confirmed in writing in advance.', de: 'Ich habe die vorstehenden allgemeinen fachlichen Beratungsbedingungen gelesen und akzeptiere sie. Mir ist bekannt, dass die Erhebung einem Audit mit einem fachlichen Wert von 2.000 EUR entspricht und nur dann kostenfrei erfolgt, wenn dies vorab schriftlich bestätigt wurde.' }
    },
    commercial_acknowledgement: {
      label: { hu: 'Megértettem, hogy a 96 órás digitális entitásdiagnózis és stratégiai terv szakmai értéke 2 000 EUR, de jelen felmérés csak akkor díjmentes, ha ezt előzetesen írásban visszaigazoltuk. Tudomásul veszem, hogy az audit végén esetleges megvalósítási javaslat és egyedi ajánlat készülhet, amely csak külön elfogadás esetén válik megrendeléssé.', en: 'I understand that the 96-hour digital entity diagnosis and strategic plan has a professional value of EUR 2,000, but this assessment is free of charge only where this has been confirmed in writing in advance. I acknowledge that the audit may result in an implementation proposal and individual offer, which becomes an order only upon separate acceptance.', de: 'Ich habe verstanden, dass die 96-stündige Diagnose der digitalen Entität und der Strategieplan einen fachlichen Wert von 2.000 EUR haben, diese Erhebung jedoch nur dann kostenfrei ist, wenn dies vorab schriftlich bestätigt wurde. Mir ist bekannt, dass aus dem Audit ein Umsetzungsvorschlag und ein individuelles Angebot entstehen können, das erst durch gesonderte Annahme zum Auftrag wird.' }
    }
  };

  const text = (bundle) => bundle?.[lang] || bundle?.hu || '';

  const bindField = (id, bundle) => {
    const field = document.getElementById(id);
    if (!field) return;
    const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (label && bundle.label) {
      label.dataset.i18nKey = `field.${id}.label`;
      const required = label.querySelector('.required');
      if (required) {
        Array.from(label.childNodes).forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) node.nodeValue = '';
        });
        label.insertBefore(document.createTextNode(text(bundle.label) + ' '), required);
      } else {
        label.textContent = text(bundle.label);
      }
    }
    const group = field.closest('.form-group');
    const help = group?.querySelector('.field-help');
    if (help && bundle.help) {
      help.dataset.i18nKey = `field.${id}.help`;
      help.textContent = text(bundle.help);
    }
  };

  const apply = () => {
    Object.entries(F).forEach(([id, bundle]) => bindField(id, bundle));
    document.documentElement.dataset.i18nFieldsTail = 'true';
    document.documentElement.dataset.i18nFieldsTailVersion = '1';
  };

  window.VIPACH_I18N_FIELDS_TAIL = Object.freeze({ language: lang, fields: F, apply });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
})();
