(() => {
  'use strict';

  const api = window.VIPACH_I18N_KEYS;
  if (!api) return;
  const lang = api.language;

  const F = {
    ownerOneSentence: {
      label: { hu: 'Egy mondatban hogyan szeretné, hogy a világ és az AI értse Önt?', en: 'In one sentence, how would you like the world and AI to understand you?', de: 'Wie sollen die Welt und KI Sie in einem Satz verstehen?' },
      help: { hu: 'Ez nem szlogenverseny. A mondat azt segít tisztázni, milyen képet kell az AI-nak, a piacnak és a leendő ügyfeleknek következetesen látniuk.', en: 'This is not a slogan contest. The sentence clarifies the consistent image AI, the market and prospective clients should see.', de: 'Hier geht es nicht um einen Slogan. Der Satz klärt, welches konsistente Bild KI, Markt und potenzielle Kunden von Ihnen erhalten sollen.' }
    },
    ownerCompanyRelation: {
      label: { hu: 'Kapcsolat a céggel vagy márkával', en: 'Relationship to the company or brand', de: 'Beziehung zum Unternehmen oder zur Marke' },
      help: { hu: 'A személyes entitás és a céges entitás közötti kapcsolat kulcsfontosságú. Ez segít összehangolni az ügyvezetői, tulajdonosi és szakmai szerepet.', en: 'The connection between the personal entity and the company entity is critical. It aligns executive, ownership and professional roles.', de: 'Die Verbindung zwischen persönlicher und unternehmerischer Entität ist zentral. Sie bringt Geschäftsführungs-, Eigentümer- und Fachrolle in Einklang.' }
    },
    ownerOriginStory: {
      label: { hu: 'Szakmai indulás és fontos fordulópontok', en: 'Professional beginnings and key turning points', de: 'Beruflicher Beginn und wichtige Wendepunkte' },
      help: { hu: 'Az eredettörténet adja a hitelesség gerincét. Az AI szereti az időrendet; ha nem kapja meg, hajlamos sajátot kitalálni, és az ritkán előnyös.', en: 'The origin story forms the backbone of credibility. AI benefits from chronology; without it, systems may infer their own sequence, often poorly.', de: 'Die Herkunftsgeschichte bildet das Rückgrat der Glaubwürdigkeit. KI profitiert von Chronologie; fehlt sie, entstehen leicht falsche eigene Ableitungen.' }
    },
    ownerEducation: {
      label: { hu: 'Tanulmányok, képzések, szakmai jogosultságok', en: 'Education, training and professional qualifications', de: 'Ausbildung, Weiterbildungen und berufliche Qualifikationen' },
      help: { hu: 'A végzettségek és tanúsítványok hitelesítő pontok. Nem minden kerül majd kommunikációba, de a kutatás során fontos tudni róluk.', en: 'Degrees and certifications are credibility signals. Not all need to be communicated publicly, but they matter during research.', de: 'Abschlüsse und Zertifikate sind Glaubwürdigkeitssignale. Nicht alles muss öffentlich kommuniziert werden, für die Recherche sind sie jedoch relevant.' }
    },
    ownerCareerMilestones: {
      label: { hu: 'Legfontosabb szakmai mérföldkövek', en: 'Most important professional milestones', de: 'Wichtigste berufliche Meilensteine' },
      help: { hu: 'Itt lehet leírni azokat az eredményeket, amelyek bizonyítják a szakmai súlyt: projektek, vezetői szerepek, ügyfelek, díjak, publikációk, közéleti vagy iparági aktivitás.', en: 'List achievements that demonstrate professional weight: projects, leadership roles, clients, awards, publications and relevant public or industry activity.', de: 'Nennen Sie Ergebnisse, die fachliches Gewicht belegen: Projekte, Führungsrollen, Kunden, Auszeichnungen, Publikationen sowie öffentliche oder branchenspezifische Aktivitäten.' }
    },
    ownerAwards: {
      label: { hu: 'Díjak, elismerések, minősítések', en: 'Awards, recognitions and certifications', de: 'Auszeichnungen, Anerkennungen und Zertifizierungen' },
      help: { hu: 'Az ellenőrizhető elismerések erősítik a Knowledge Graph, sajtó és AI-alapú hitelességet.', en: 'Verifiable recognitions strengthen credibility across knowledge graphs, press sources and AI systems.', de: 'Überprüfbare Auszeichnungen stärken die Glaubwürdigkeit in Knowledge Graphs, Pressequellen und KI-Systemen.' }
    },
    ownerPressLinks: {
      label: { hu: 'Sajtómegjelenések linkjei', en: 'Links to press coverage', de: 'Links zu Presseveröffentlichungen' },
      help: { hu: 'A sajtólinkek külső bizonyítékok. Ezek sokkal erősebbek, mint amikor mi mondjuk magunkról, hogy jók vagyunk — ezt minden ügyfél érzi, az AI pedig különösen.', en: 'Press links provide external evidence. Independent sources carry more weight than self-description, especially for AI systems.', de: 'Presseverweise liefern externe Nachweise. Unabhängige Quellen haben deutlich mehr Gewicht als Selbstaussagen, insbesondere für KI-Systeme.' }
    },
    ownerOldNames: {
      label: { hu: 'Régi névváltozatok, becenevek, korábbi márkanevek', en: 'Former name variants, nicknames and previous brand names', de: 'Frühere Namensvarianten, Spitznamen und frühere Markennamen' },
      help: { hu: 'Az AI sokszor azért zavarodik össze, mert egy személyhez több névforma, régi domain vagy korábbi szerep kapcsolódik. Ezeket azonosítani kell.', en: 'AI often becomes confused when one person is linked to multiple name forms, old domains or previous roles. These need to be identified.', de: 'KI gerät häufig durcheinander, wenn eine Person mit mehreren Namensformen, alten Domains oder früheren Rollen verbunden ist. Diese müssen eindeutig erfasst werden.' }
    },
    ownerCurrentExpertise: {
      label: { hu: 'Jelenlegi fő szakterületek és szolgáltatások', en: 'Current core areas of expertise and services', de: 'Aktuelle Kernkompetenzen und Leistungen' },
      help: { hu: 'Ez segít megérteni, milyen témákban kell az AI-nak és a piacnak Önt kompetens, ajánlható szereplőként értelmeznie.', en: 'This defines the topics in which AI and the market should understand you as a competent and recommendable expert.', de: 'Dies definiert die Themen, in denen KI und Markt Sie als kompetente und empfehlenswerte Fachperson verstehen sollen.' }
    },
    ownerWebsites: {
      label: { hu: 'Saját vagy kontrollált weboldalak, blogok, profiloldalak', en: 'Owned or controlled websites, blogs and profile pages', de: 'Eigene oder kontrollierte Websites, Blogs und Profilseiten' },
      help: { hu: 'A kontrollált felületek azok a helyek, ahol a narratíva pontosítható. Ezek az entitásépítés technikai alapjai.', en: 'Controlled properties are where the narrative can be corrected and clarified. They are the technical foundation of entity building.', de: 'Kontrollierte Plattformen sind die Orte, an denen die Darstellung präzisiert werden kann. Sie bilden die technische Grundlage des Entitätsaufbaus.' }
    },
    ownerSocialProfiles: {
      label: { hu: 'LinkedIn, közösségi média és szakmai profilok', en: 'LinkedIn, social media and professional profiles', de: 'LinkedIn, soziale Medien und Fachprofile' },
      help: { hu: 'A közösségi és szakmai profilok segítenek összekötni a személyt a céggel, iparággal, földrajzi piaccal és bizonyítékokkal.', en: 'Social and professional profiles connect the person to the company, industry, geographic market and supporting evidence.', de: 'Soziale und berufliche Profile verknüpfen die Person mit Unternehmen, Branche, geografischem Markt und belastbaren Nachweisen.' }
    },
    ownerAiResult: {
      label: { hu: 'Mit ír ma Önről a Google vagy az AI, és ez mennyire pontos?', en: 'What do Google or AI currently say about you, and how accurate is it?', de: 'Was sagen Google oder KI heute über Sie, und wie korrekt ist das?' },
      help: { hu: 'Ez az AI-érthetőség kiindulópontja. Ha az AI pontatlan, hiányos vagy nem talál semmit, az stratégiai beavatkozást igényel.', en: 'This is the starting point for AI comprehension. Inaccurate, incomplete or absent results indicate a need for strategic intervention.', de: 'Dies ist der Ausgangspunkt für KI-Verständlichkeit. Ungenaue, unvollständige oder fehlende Ergebnisse erfordern strategische Maßnahmen.' }
    },
    ownerReputationRisks: {
      label: { hu: 'Reputációs kockázatok, régi konfliktusok, félreértések, támadható pontok', en: 'Reputational risks, past conflicts, misunderstandings and vulnerable points', de: 'Reputationsrisiken, frühere Konflikte, Missverständnisse und angreifbare Punkte' },
      help: { hu: 'A cél nem a szőnyeg alá söprés. A cél az, hogy értsük, mi támadható, mi félreérthető, és mit kell helyretenni, mielőtt az AI vagy a piac mond rólunk valami kellemetlenül kreatívat.', en: 'The goal is not concealment. It is to understand what is vulnerable or ambiguous and what must be corrected before AI or the market fills the gaps incorrectly.', de: 'Ziel ist nicht das Verdrängen. Es geht darum zu verstehen, was angreifbar oder missverständlich ist und was korrigiert werden muss, bevor KI oder Markt die Lücken falsch füllen.' }
    },
    ownerPublicProof: {
      label: { hu: 'Milyen bizonyítékok támasztják alá ma a szakmai hitelességet?', en: 'What evidence currently supports your professional credibility?', de: 'Welche Nachweise stützen heute Ihre fachliche Glaubwürdigkeit?' },
      help: { hu: 'Ide tartoznak a referenciák, ügyfelek, publikációk, beszédek, konferenciák, portfóliók, esettanulmányok és ellenőrizhető eredmények.', en: 'This includes references, clients, publications, talks, conferences, portfolios, case studies and verifiable results.', de: 'Dazu zählen Referenzen, Kunden, Publikationen, Vorträge, Konferenzen, Portfolios, Fallstudien und überprüfbare Ergebnisse.' }
    },
    ownerFuturePosition: {
      label: { hu: 'Milyen szerepben szeretne láthatóvá válni 3–5 éven belül?', en: 'In what role would you like to become visible within 3–5 years?', de: 'In welcher Rolle möchten Sie innerhalb der nächsten 3–5 Jahre sichtbar werden?' },
      help: { hu: 'Ez adja meg a stratégiai végpontot: szakértő, tulajdonos, befektető, tanácsadó, iparági arc, nemzetközi szereplő vagy más pozíció.', en: 'This defines the strategic destination: expert, owner, investor, adviser, industry figure, international player or another role.', de: 'Dies definiert das strategische Zielbild: Experte, Eigentümer, Investor, Berater, Branchenpersönlichkeit, internationaler Akteur oder eine andere Rolle.' }
    },
    ownerTargetMarkets: {
      label: { hu: 'Mely országokban, városokban vagy nyelvi piacokon szeretne erősebb jelenlétet?', en: 'In which countries, cities or language markets would you like a stronger presence?', de: 'In welchen Ländern, Städten oder Sprachmärkten möchten Sie stärker präsent sein?' },
      help: { hu: 'A geo-fókusz meghatározza, milyen nyelvű tartalmakra, sajtóra, domainstruktúrára és lokális hitelesítésre lesz szükség.', en: 'Geographic focus determines the required languages, press strategy, domain structure and local credibility signals.', de: 'Der geografische Fokus bestimmt benötigte Sprachen, Pressearbeit, Domainstruktur und lokale Glaubwürdigkeitssignale.' }
    },
    ownerDesiredAiAnswer: {
      label: { hu: 'Mit szeretne, hogy egy AI válaszoljon, ha Önről kérdezik?', en: 'What would you like an AI to answer when asked about you?', de: 'Was soll eine KI antworten, wenn nach Ihnen gefragt wird?' },
      help: { hu: 'Ez a kívánt AI-válasz magja. Nem bemondásra építjük, hanem forrásokkal, struktúrával és következetes digitális bizonyítékokkal.', en: 'This is the core of the desired AI answer. It should be built from sources, structure and consistent digital evidence, not assertion alone.', de: 'Dies ist der Kern der gewünschten KI-Antwort. Sie wird nicht aus Behauptungen, sondern aus Quellen, Struktur und konsistenten digitalen Nachweisen aufgebaut.' }
    },
    ownerContentCapacity: {
      label: { hu: 'Milyen tartalmi és szereplési kapacitása van?', en: 'What capacity do you have for content and public appearances?', de: 'Welche Kapazität haben Sie für Inhalte und öffentliche Auftritte?' },
      help: { hu: 'A 6–18 hónapos folyamatban fontos tudni, hogy belefér-e interjú, cikk, szakmai poszt, előadás, videó, podcast vagy esettanulmány.', en: 'For a 6–18 month process, it matters whether interviews, articles, expert posts, talks, videos, podcasts or case studies are realistic.', de: 'Für einen 6–18-monatigen Prozess ist wichtig, ob Interviews, Artikel, Fachbeiträge, Vorträge, Videos, Podcasts oder Fallstudien realistisch umsetzbar sind.' }
    },
    companyOneSentence: {
      label: { hu: 'Egy mondatban hogyan kellene érteni a céget vagy márkát?', en: 'In one sentence, how should the company or brand be understood?', de: 'Wie soll das Unternehmen oder die Marke in einem Satz verstanden werden?' },
      help: { hu: 'Ez a céges entitás stratégiai meghatározása. Segít elválasztani a valódi pozicionálást a puszta marketingmondatoktól.', en: 'This is the strategic definition of the company entity. It separates real positioning from generic marketing language.', de: 'Dies ist die strategische Definition der Unternehmensentität. Sie trennt echte Positionierung von allgemeinen Marketingaussagen.' }
    },
    companyStakeholders: {
      label: { hu: 'Tulajdonosok, ügyvezetők, kulcsszereplők', en: 'Owners, managing directors and key people', de: 'Eigentümer, Geschäftsführer und Schlüsselpersonen' },
      help: { hu: 'Az AI akkor érti jól a céget, ha látja, kikhez kapcsolódik, kik építik, és kik hitelesítik a működését.', en: 'AI understands a company better when it can see who it is connected to, who builds it and who validates its operations.', de: 'KI versteht ein Unternehmen besser, wenn erkennbar ist, mit wem es verbunden ist, wer es aufbaut und wer seine Tätigkeit glaubwürdig bestätigt.' }
    },
    companyHistory: {
      label: { hu: 'A cég vagy márka alapításának és fejlődésének története', en: 'History of the company or brand: founding and development', de: 'Geschichte des Unternehmens oder der Marke: Gründung und Entwicklung' },
      help: { hu: 'Ez adja meg a narratív gerincet: miért jött létre, milyen problémára ad választ, és hogyan fejlődött.', en: 'This provides the narrative backbone: why it was created, which problem it solves and how it developed.', de: 'Dies bildet das narrative Rückgrat: warum das Unternehmen entstand, welches Problem es löst und wie es sich entwickelt hat.' }
    },
    companyMilestones: {
      label: { hu: 'Fontos céges mérföldkövek', en: 'Important company milestones', de: 'Wichtige Unternehmensmeilensteine' },
      help: { hu: 'Ide kerülhetnek növekedési pontok, új piacok, nagy ügyfelek, termékbevezetések, minősítések, díjak vagy üzleti fordulópontok.', en: 'Include growth phases, new markets, major clients, product launches, certifications, awards or strategic business turning points.', de: 'Dazu gehören Wachstumsphasen, neue Märkte, bedeutende Kunden, Produkteinführungen, Zertifizierungen, Auszeichnungen oder strategische Wendepunkte.' }
    },
    companyOldFootprint: {
      label: { hu: 'Régi cégnév, márkanév, domain, közösségi profil vagy elavult online adat', en: 'Former company or brand names, domains, social profiles or outdated online data', de: 'Frühere Unternehmens- oder Markennamen, Domains, Social-Profile oder veraltete Onlinedaten' },
      help: { hu: 'A régi digitális nyomok gyakran zavarják az AI-t. Ezek feltárása segít megszüntetni a rossz vagy pontatlan összekapcsolásokat.', en: 'Old digital traces often confuse AI. Identifying them helps remove incorrect or outdated associations.', de: 'Alte digitale Spuren verwirren KI häufig. Ihre Identifikation hilft, falsche oder veraltete Zuordnungen zu beseitigen.' }
    },
    companyPastIssues: {
      label: { hu: 'Múltbeli problémák, félreértések, rossz sajtó, partneri vagy piaci konfliktusok', en: 'Past problems, misunderstandings, negative press, partner or market conflicts', de: 'Frühere Probleme, Missverständnisse, negative Presse sowie Partner- oder Marktkonflikte' },
      help: { hu: 'A cél a kockázatok megértése és kezelhetővé tétele. A tisztázatlan múlt az AI-ban rossz megítélést vagy hallucinációt okozhat.', en: 'The goal is to understand and manage risk. An unresolved past can lead AI systems to form incorrect or fabricated interpretations.', de: 'Ziel ist, Risiken zu verstehen und beherrschbar zu machen. Eine ungeklärte Vergangenheit kann bei KI zu Fehlbewertungen oder erfundenen Zusammenhängen führen.' }
    },
    companyProducts: {
      label: { hu: 'Fő termékek, szolgáltatások vagy üzletágak', en: 'Main products, services or business lines', de: 'Hauptprodukte, Dienstleistungen oder Geschäftsbereiche' },
      help: { hu: 'Ez alapján építhető fel, hogy az AI milyen helyzetekben ajánlja a céget, és milyen kérdésekre adjon pontos választ.', en: 'This determines in which situations AI should recommend the company and which questions it should answer accurately.', de: 'Damit lässt sich definieren, in welchen Situationen KI das Unternehmen empfehlen und welche Fragen es präzise beantworten soll.' }
    },
    companyCustomers: {
      label: { hu: 'Ideális ügyfelek és jelenlegi célcsoportok', en: 'Ideal customers and current target audiences', de: 'Ideale Kunden und aktuelle Zielgruppen' },
      help: { hu: 'A célcsoport nélkül az AI nem tudja, kinek ajánlja a céget. Márpedig az a cél, hogy ne mindenkinek ajánlja, hanem pontosan annak, akinek üzletileg értelme van.', en: 'Without a target audience, AI cannot know whom to recommend the company to. The goal is relevant recommendation, not universal recommendation.', de: 'Ohne Zielgruppe weiß KI nicht, wem das Unternehmen empfohlen werden soll. Ziel ist eine relevante Empfehlung, nicht eine Empfehlung an alle.' }
    },
    companyMarkets: {
      label: { hu: 'Jelenlegi piacok, országok, nyelvek', en: 'Current markets, countries and languages', de: 'Aktuelle Märkte, Länder und Sprachen' },
      help: { hu: 'Megmutatja, hol működik ma a cég, és hol van már bizonyítható piaci jelenléte.', en: 'Shows where the company currently operates and where it already has verifiable market presence.', de: 'Zeigt, wo das Unternehmen heute tätig ist und wo bereits eine nachweisbare Marktpräsenz besteht.' }
    },
    companyProofAssets: {
      label: { hu: 'Hitelesítő bizonyítékok', en: 'Credibility evidence', de: 'Glaubwürdigkeitsnachweise' },
      help: { hu: 'Ide tartoznak a tanúsítványok, referenciák, ügyfélvélemények, esettanulmányok, partneri megállapodások, szakmai tagságok és auditálható eredmények.', en: 'This includes certifications, references, client reviews, case studies, partnership agreements, professional memberships and auditable results.', de: 'Dazu zählen Zertifikate, Referenzen, Kundenbewertungen, Fallstudien, Partnerschaften, Fachmitgliedschaften und überprüfbare Ergebnisse.' }
    },
    brandPressLinks: {
      label: { hu: 'Céges vagy márka sajtómegjelenések linkjei', en: 'Links to company or brand press coverage', de: 'Links zu Presseveröffentlichungen über Unternehmen oder Marke' },
      help: { hu: 'A sajtómegjelenések külső hitelesítő források. Ezek segítenek abban, hogy a cég ne csak saját maga szerint legyen fontos, hanem a digitális világ szerint is.', en: 'Press coverage provides independent credibility signals and helps establish importance beyond the company’s own claims.', de: 'Presseberichte liefern unabhängige Glaubwürdigkeitssignale und belegen Relevanz über die eigene Unternehmensdarstellung hinaus.' }
    },
    companyOnlineProfiles: {
      label: { hu: 'Cégprofilok és külső adatlapok', en: 'Company profiles and external listings', de: 'Unternehmensprofile und externe Verzeichniseinträge' },
      help: { hu: 'A Google Business Profile, LinkedIn cégoldal, cégadatbázisok, piactéri profilok és iparági adatlapok összhangja kulcsfontosságú.', en: 'Consistency across Google Business Profile, LinkedIn, company databases, marketplace profiles and industry directories is essential.', de: 'Konsistenz zwischen Google Business Profile, LinkedIn, Unternehmensdatenbanken, Marktplatzprofilen und Branchenverzeichnissen ist entscheidend.' }
    },
    companyAiResult: {
      label: { hu: 'Mit ír ma a Google vagy az AI a cégről, és ez mennyire pontos?', en: 'What do Google or AI currently say about the company, and how accurate is it?', de: 'Was sagen Google oder KI heute über das Unternehmen, und wie korrekt ist das?' },
      help: { hu: 'Ez feltárja, hogy a rendszer jól érti-e a céget, összekeveri-e mással, vagy hiányos, túl gyenge, esetleg hibás képet ad róla.', en: 'This reveals whether systems understand the company correctly, confuse it with others or present an incomplete or inaccurate picture.', de: 'Dies zeigt, ob Systeme das Unternehmen korrekt verstehen, mit anderen verwechseln oder ein unvollständiges beziehungsweise falsches Bild liefern.' }
    },
    companyFutureMarkets: {
      label: { hu: 'Mely külföldi piacokra szeretnének belépni vagy erősödni?', en: 'Which international markets would you like to enter or strengthen?', de: 'In welche Auslandsmärkte möchten Sie eintreten oder Ihre Position ausbauen?' },
      help: { hu: 'Ez határozza meg a nyelvi, földrajzi, sajtó-, domain- és partnerstratégiát.', en: 'This determines language, geographic, press, domain and partner strategy.', de: 'Dies bestimmt Sprach-, Geo-, Presse-, Domain- und Partnerstrategie.' }
    },
    companyFuturePositioning: {
      label: { hu: 'Milyen pozíciót szeretne elfoglalni a cég 3–5 éven belül?', en: 'What position should the company occupy within 3–5 years?', de: 'Welche Position soll das Unternehmen innerhalb von 3–5 Jahren einnehmen?' },
      help: { hu: 'Az AI-nak és a piacnak is értenie kell, hogy a cég olcsó beszállító, prémium partner, szakértői műhely, exportképes gyártó vagy más stratégiai szereplő.', en: 'AI and the market need to understand whether the company is a low-cost supplier, premium partner, expert firm, export-ready manufacturer or another strategic category.', de: 'KI und Markt müssen verstehen, ob das Unternehmen günstiger Lieferant, Premium-Partner, Expertenhaus, exportfähiger Hersteller oder ein anderer strategischer Akteur ist.' }
    },
    companySuccession: {
      label: { hu: 'Van-e generációváltás, tulajdonosváltás, befektetői vagy cégérték-növelési cél?', en: 'Is there a succession, ownership transition, investor or company-value objective?', de: 'Gibt es Ziele bezüglich Nachfolge, Eigentümerwechsel, Investoren oder Unternehmenswert?' },
      help: { hu: 'A rendezett digitális entitás növelheti a bizalmat, a cégértéket és az átadhatóságot. Generációváltásnál különösen fontos, hogy ne csak a tulajdonos fejében legyen rend, hanem a digitális világban is.', en: 'A well-structured digital entity can improve trust, company value and transferability. During succession, clarity must exist digitally, not only in the owner’s head.', de: 'Eine sauber strukturierte digitale Entität kann Vertrauen, Unternehmenswert und Übertragbarkeit erhöhen. Bei Nachfolge muss Klarheit auch digital bestehen, nicht nur im Kopf des Eigentümers.' }
    },
    companyDesiredAiAnswer: {
      label: { hu: 'Mit szeretnének, hogy egy AI válaszoljon, ha a cégről kérdezik?', en: 'What would you like an AI to answer when asked about the company?', de: 'Was soll eine KI antworten, wenn nach dem Unternehmen gefragt wird?' },
      help: { hu: 'Ez a kívánt céges AI-narratíva. A stratégia azt építi fel, hogy ezt a választ bizonyítékok, források és strukturált adatok támasszák alá.', en: 'This is the desired AI narrative for the company. The strategy builds the evidence, sources and structured data required to support it.', de: 'Dies ist das gewünschte KI-Narrativ des Unternehmens. Die Strategie schafft die Nachweise, Quellen und strukturierten Daten, die diese Antwort tragen.' }
    },
    knownSources: {
      label: { hu: 'Milyen forrásokat érdemes biztosan átnézni?', en: 'Which sources should definitely be reviewed?', de: 'Welche Quellen sollten auf jeden Fall geprüft werden?' },
      help: { hu: 'Ide kerülhetnek weboldalak, cégprofilok, interjúk, sajtóanyagok, publikációk, videók, adatlapok, szakmai szervezetek vagy dokumentumok linkjei.', en: 'Include links to websites, company profiles, interviews, press materials, publications, videos, listings, professional organisations or documents.', de: 'Fügen Sie Links zu Websites, Unternehmensprofilen, Interviews, Pressebeiträgen, Publikationen, Videos, Verzeichnissen, Fachorganisationen oder Dokumenten hinzu.' }
    },
    privateContext: {
      label: { hu: 'Van-e olyan háttérinformáció, amely nem publikus, de az elemzéshez fontos?', en: 'Is there non-public background information that is important for the analysis?', de: 'Gibt es nicht öffentliche Hintergrundinformationen, die für die Analyse wichtig sind?' },
      help: { hu: 'Ez segít megérteni a valós helyzetet. Nem feltétlenül kerül publikálásra, de a stratégiai döntésekhez fontos lehet.', en: 'This helps us understand the real situation. It does not necessarily become public, but it may matter for strategic decisions.', de: 'Dies hilft, die tatsächliche Situation zu verstehen. Die Information muss nicht veröffentlicht werden, kann aber für strategische Entscheidungen relevant sein.' }
    },
    aiMisunderstandings: {
      label: { hu: 'Miben érti félre Önt vagy a céget az AI, a Google vagy a piac?', en: 'Where do AI, Google or the market misunderstand you or the company?', de: 'Wo missverstehen KI, Google oder der Markt Sie beziehungsweise das Unternehmen?' },
      help: { hu: 'A téves értelmezések megmutatják, hol kell új bizonyítékot, pontosítást vagy strukturált adatot építeni.', en: 'Misinterpretations reveal where new evidence, clarification or structured data needs to be created.', de: 'Fehlinterpretationen zeigen, wo neue Nachweise, Klarstellungen oder strukturierte Daten aufgebaut werden müssen.' }
    },
    entityConfusions: {
      label: { hu: 'Van-e összekeverés más személlyel, céggel, márkával vagy régi tevékenységgel?', en: 'Is there confusion with another person, company, brand or former activity?', de: 'Gibt es Verwechslungen mit einer anderen Person, einem Unternehmen, einer Marke oder früheren Tätigkeit?' },
      help: { hu: 'Az összekeverés gyakori entitáshiba. Ezt névhasználattal, forrásokkal, strukturált adatokkal és következetes profilépítéssel kell kezelni.', en: 'Entity confusion is common and should be resolved through naming, sources, structured data and consistent profile building.', de: 'Entitätsverwechslungen sind häufig und müssen durch klare Namensführung, Quellen, strukturierte Daten und konsistente Profilpflege gelöst werden.' }
    },
    sensitiveTopics: {
      label: { hu: 'Milyen érzékeny témákra, múltbeli ügyekre vagy kérdésekre kell felkészülni?', en: 'Which sensitive topics, past issues or questions should be anticipated?', de: 'Auf welche sensiblen Themen, früheren Vorgänge oder Fragen sollte man vorbereitet sein?' },
      help: { hu: 'Kérjük, itt is kerülje a különleges kategóriájú személyes adatokat és harmadik személy bizalmas adatait. Üzleti, reputációs vagy nyilvánosan ismert kontextust írjon le, nem érzékeny részleteket.', en: 'Please avoid special-category personal data and confidential third-party data. Describe business, reputational or publicly known context rather than sensitive details.', de: 'Bitte vermeiden Sie besondere Kategorien personenbezogener Daten sowie vertrauliche Daten Dritter. Beschreiben Sie geschäftlichen, reputationsbezogenen oder öffentlich bekannten Kontext statt sensibler Details.' }
    },
    decisionMakers: {
      label: { hu: 'Kik hoznak döntést a programról?', en: 'Who makes decisions about the programme?', de: 'Wer entscheidet über das Programm?' },
      help: { hu: 'A döntéshozói kör ismerete segít abban, hogy a stratégia üzletileg megvalósítható legyen, ne csak szakmailag jó.', en: 'Knowing the decision-makers helps ensure the strategy is commercially executable, not only professionally sound.', de: 'Die Kenntnis der Entscheidungsträger stellt sicher, dass die Strategie nicht nur fachlich gut, sondern auch geschäftlich umsetzbar ist.' }
    },
    availableResources: {
      label: { hu: 'Milyen erőforrás áll rendelkezésre a következő 6–18 hónapban?', en: 'What resources are available over the next 6–18 months?', de: 'Welche Ressourcen stehen in den nächsten 6–18 Monaten zur Verfügung?' },
      help: { hu: 'Ide tartozhat idő, vezetői részvétel, dokumentumok, sajtókapcsolat, fejlesztői kapacitás, marketingbüdzsé és belső koordináció.', en: 'This may include time, executive involvement, documents, press relationships, development capacity, marketing budget and internal coordination.', de: 'Dazu können Zeit, Beteiligung der Führungsebene, Dokumente, Pressekontakte, Entwicklungskapazität, Marketingbudget und interne Koordination gehören.' }
    },
    successDefinition: {
      label: { hu: 'Mit tekintenének sikernek 6, 12 és 18 hónap múlva?', en: 'What would you consider success after 6, 12 and 18 months?', de: 'Was würden Sie nach 6, 12 und 18 Monaten als Erfolg betrachten?' },
      help: { hu: 'A sikerdefiníció alapján lehet időrendi, lépésről lépésre haladó stratégiát készíteni.', en: 'A clear definition of success makes it possible to build a chronological, step-by-step strategy.', de: 'Eine klare Erfolgsdefinition ermöglicht eine chronologische, schrittweise Strategie.' }
    }
  };

  const text = (bundle) => bundle?.[lang] || bundle?.hu || '';

  const bindField = (id, bundle) => {
    const field = document.getElementById(id);
    if (!field) return;
    const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (label) {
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
    document.documentElement.dataset.i18nFields = 'true';
    document.documentElement.dataset.i18nFieldsVersion = '1';
  };

  window.VIPACH_I18N_FIELDS = Object.freeze({ language: lang, fields: F, apply });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
})();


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


(() => {
  'use strict';
  const api = window.VIPACH_I18N_KEYS;
  if (!api) return;
  const lang = api.language;
  if (!['en', 'de'].includes(lang)) return;

  const H = {
    muskBusinessOutcome: ['This separates attractive visibility from the real business objective: more enquiries, better AI recommendations, export-market entry, investor trust, succession or higher company value.','Das trennt attraktive Sichtbarkeit vom tatsächlichen Geschäftsziel: mehr Anfragen, bessere KI-Empfehlungen, Exportmarkteintritt, Investorenvertrauen, Nachfolge oder höherer Unternehmenswert.'],
    muskAiRecommendationContext: ['The goal is not for AI to write nicely about you. The goal is for it to recommend you in the right situation, to the right customer, for the right problem.','Ziel ist nicht, dass KI schön über Sie schreibt. Ziel ist, dass sie Sie in der richtigen Situation dem richtigen Kunden für das richtige Problem empfiehlt.'],
    muskScalableOffer: ['This shows what is worth scaling. Entity building is strongest when the market value to amplify is clear.','Das zeigt, was sich skalieren lässt. Entity Building ist dann stark, wenn klar ist, welcher Marktwert verstärkt werden soll.'],
    muskHardToCopyAdvantage: ['Technology, relationships, experience, industry knowledge, speed, quality, certification, history, ownership background or market position: this is the signal AI must also understand.','Technologie, Netzwerk, Erfahrung, Branchenwissen, Geschwindigkeit, Qualität, Zertifizierung, Geschichte, Eigentümerstruktur oder Marktposition: Dieses Signal muss auch KI verstehen.'],
    muskProofOfQuality: ['AI understands evidence, not confidence. References, figures, press coverage, clients, awards, certifications, case studies and long-term partners all count.','KI versteht Belege, nicht Selbstvertrauen. Referenzen, Zahlen, Presse, Kunden, Auszeichnungen, Zertifizierungen, Fallstudien und langfristige Partner zählen dazu.'],
    muskCostlyMisunderstanding: ['This may be an incorrect company profile, outdated website, weak English introduction, unclear ownership role, former activity or wrong category.','Das kann ein falsches Unternehmensprofil, eine veraltete Website, schwache englische Darstellung, unklare Eigentümerrolle, frühere Tätigkeit oder falsche Kategorie sein.'],
    muskWorstAiAnswer: ['This identifies what the digital entity must be protected from: inaccurate summaries, confusion, wrong categorisation, incomplete history or a misleading reputational picture.','Das zeigt, wovor die digitale Entität geschützt werden muss: ungenaue Zusammenfassungen, Verwechslungen, falsche Kategorisierung, unvollständige Historie oder ein irreführendes Reputationsbild.'],
    muskFutureAiQuestion: ['This defines the desired future AI positioning. From here we can work backwards to the sources, content, press, data and evidence required.','Das definiert die gewünschte zukünftige KI-Positionierung. Von hier aus lassen sich die benötigten Quellen, Inhalte, Presse, Daten und Nachweise rückwärts planen.'],
    muskGrowthBottleneck: ['Insufficient visibility, low trust, a weak website, missing international material, no press, limited decision capacity, no team or no unified strategy.','Zu wenig Sichtbarkeit, geringes Vertrauen, schwache Website, fehlendes internationales Material, keine Presse, fehlende Entscheidungskapazität, kein Team oder keine einheitliche Strategie.'],
    muskOneSixMonthWin: ['This removes ambiguity from the project. It reveals whether the real need is leads, reputation, price positioning, export, AI presence or investor trust.','Das nimmt dem Projekt die Unschärfe. Es zeigt, ob tatsächlich Leads, Reputation, Preispositionierung, Export, KI-Präsenz oder Investorenvertrauen gebraucht werden.'],
    muskInternalOwner: ['A strategy without execution is only a document. Fast progress requires one designated person who can work with us regularly.','Eine Strategie ohne Umsetzung ist nur ein Dokument. Für schnelles Vorankommen braucht es eine benannte Person, mit der regelmäßig gearbeitet werden kann.'],
    muskCostOfInaction: ['This shows the real stakes: lost market opportunity, a poor AI image, weak export positioning, succession risk, lower company value or missed opportunities.','Das zeigt den tatsächlichen Einsatz: verlorene Marktchancen, ein schlechtes KI-Bild, schwache Exportpositionierung, Nachfolgerisiken, geringerer Unternehmenswert oder verpasste Möglichkeiten.'],

    jobsTenSecondUnderstanding: ['This removes noise. AI, search engines and people all need to grasp the essential point quickly.','Das entfernt Rauschen. KI, Suchmaschinen und Menschen müssen den Kern schnell verstehen.'],
    jobsForwardableSentence: ['Not a slogan, but the clear memory that remains in a decision-maker’s mind after the encounter.','Kein Slogan, sondern das klare Erinnerungsbild, das nach der Begegnung im Kopf eines Entscheiders bleibt.'],
    jobsOvercomplicatedMessage: ['What is overexplained is often not yet sufficiently refined. It needs to become a simple, strong message.','Was übererklärt wird, ist oft noch nicht klar genug. Daraus muss eine einfache, starke Botschaft werden.'],
    jobsBrandFeeling: ['Trust, premium quality, safety, speed, creativity, stability, discretion or international standard cannot simply be added at the end. They must be the starting point.','Vertrauen, Premiumqualität, Sicherheit, Geschwindigkeit, Kreativität, Stabilität, Diskretion oder internationales Niveau lassen sich nicht am Ende aufkleben. Sie müssen der Ausgangspunkt sein.'],
    jobsDesiredAftertouch: ['A strong digital entity does more than inform. It reassures, positions and prepares the user to decide.','Eine starke digitale Entität informiert nicht nur. Sie schafft Sicherheit, positioniert und bereitet Entscheidungen vor.'],
    jobsRemoveWeakness: ['Old copy, weak images, excessive explanation, amateur graphics, confused company descriptions or generic claims. Sometimes the strongest improvement is deletion.','Alte Texte, schwache Bilder, zu viele Erklärungen, amateurhafte Grafik, unklare Unternehmensbeschreibungen oder allgemeine Behauptungen. Manchmal ist Löschen die stärkste Verbesserung.'],
    jobsUnworthyElement: ['If offline value is strong but digital presentation is weak, both the market and AI may undervalue the brand.','Wenn der Offline-Wert stark, die digitale Darstellung aber schwach ist, können Markt und KI die Marke unterbewerten.'],
    jobsShelfChoice: ['This identifies the real difference: not that “we are good”, but why choosing us is the obvious decision.','Das zeigt den tatsächlichen Unterschied: nicht „wir sind gut“, sondern warum die Wahl eindeutig ist.'],
    jobsNotSimpleBeautifulClear: ['This is the point of simplification. The objective is not decoration but removing every unnecessary obstacle between the audience and the value.','Hier wird vereinfacht. Ziel ist nicht Dekoration, sondern jedes unnötige Hindernis zwischen Zielgruppe und Wert zu entfernen.'],
    jobsPerfectFirstImpression: ['This connects design, language, credibility, evidence and the international market objective.','Das verbindet Design, Sprache, Glaubwürdigkeit, Nachweise und das internationale Marktziel.'],

    buffettEnduringValue: ['This distinguishes a short-lived campaign from value that creates trust and business over the long term.','Das trennt eine kurzfristige Kampagne von einem Wert, der langfristig Vertrauen und Geschäft schafft.'],
    buffettMoat: ['Relationships, expertise, manufacturing know-how, market knowledge, quality, brand, loyalty or rare experience can form the digital “moat” AI should understand.','Beziehungen, Expertise, Fertigungswissen, Marktkenntnis, Qualität, Marke, Loyalität oder seltene Erfahrung können den digitalen „Burggraben“ bilden, den KI verstehen sollte.'],
    buffettTrustWithoutKnowing: ['Digital trust starts not with personal sympathy but with verifiable signals: history, sources, references, consistency and professional evidence.','Digitales Vertrauen beginnt nicht mit persönlicher Sympathie, sondern mit überprüfbaren Signalen: Historie, Quellen, Referenzen, Konsistenz und fachlichen Nachweisen.'],
    buffettLongTermDecisions: ['This reveals the character of the company or personal brand. Long-term decisions strengthen leadership credibility and market trust.','Das zeigt den Charakter des Unternehmens oder der Personenmarke. Langfristige Entscheidungen stärken Führungsglaubwürdigkeit und Marktvertrauen.'],
    buffettUndervaluedAsset: ['Many companies and professionals are more valuable than they appear online. This identifies what must finally be represented at the right level digitally.','Viele Unternehmen und Fachleute sind wertvoller, als sie online erscheinen. Hier wird sichtbar, was digital endlich auf das angemessene Niveau gehoben werden muss.'],
    buffettTrustDestroyer: ['This surfaces reputational risks without dramatization. What is known can be managed.','Das legt Reputationsrisiken ohne Dramatisierung offen. Was bekannt ist, kann gesteuert werden.'],
    buffettBestCustomerType: ['Not every customer is a good customer. A precise strategy attracts not only more enquiries but better, more valuable long-term clients.','Nicht jeder Kunde ist ein guter Kunde. Eine präzise Strategie bringt nicht nur mehr Anfragen, sondern bessere und langfristig wertvollere Kunden.'],
    buffettCompanyValueDriver: ['This connects company value, succession and investor perception. A well-structured digital entity can build value as well as visibility.','Das verbindet Unternehmenswert, Nachfolge und Investorenwahrnehmung. Eine sauber strukturierte digitale Entität kann neben Sichtbarkeit auch Wert schaffen.'],

    zuckerbergShareableAudience: ['The strongest brands do not only reach people; they prompt them to pass the message on. This identifies where genuine organic distribution can begin.','Die stärksten Marken erreichen Menschen nicht nur, sondern bringen sie zum Weitererzählen. Das zeigt, wo echte organische Verbreitung beginnen kann.'],
    zuckerbergNetworkCommunity: ['AI understands relationships as well as individual entities: partners, clients, industry sources, communities and recurring references.','KI versteht neben einzelnen Entitäten auch Beziehungen: Partner, Kunden, Branchenquellen, Communities und wiederkehrende Verweise.'],
    zuckerbergShareableStory: ['Not every good message spreads. A strong digital entity needs to be memorable, shareable and provable.','Nicht jede gute Botschaft verbreitet sich. Eine starke digitale Entität muss erinnerbar, teilbar und belegbar sein.'],
    zuckerbergMarketSignal: ['This is the product-market-fit question: what shows that the market not only understands the solution but actively wants it?','Das ist die Product-Market-Fit-Frage: Was zeigt, dass der Markt die Lösung nicht nur versteht, sondern tatsächlich verlangt?'],
    zuckerbergSignalPlatforms: ['LinkedIn, Google, Wikipedia/Wikidata, professional databases, press, YouTube, podcasts, industry platforms or partner sites. Presence matters only where the entity signal matters.','LinkedIn, Google, Wikipedia/Wikidata, Fachdatenbanken, Presse, YouTube, Podcasts, Branchenplattformen oder Partnerseiten. Präsenz ist nur dort nötig, wo das Entitätssignal relevant ist.'],
    zuckerbergSustainableContent: ['What matters is not what can be produced once, but what can be sustained consistently for 6–18 months: articles, posts, interviews, video, commentary, case studies or podcasts.','Entscheidend ist nicht, was einmal produziert werden kann, sondern was über 6–18 Monate konsistent möglich ist: Artikel, Posts, Interviews, Video, Fachkommentare, Fallstudien oder Podcasts.'],
    zuckerbergFeedbackToProof: ['Reviews, case studies, recommendations, interviews, joint projects and partner pages can turn trust into visible, verifiable evidence.','Bewertungen, Fallstudien, Empfehlungen, Interviews, gemeinsame Projekte und Partnerseiten machen Vertrauen zu sichtbaren, überprüfbaren Nachweisen.'],
    zuckerbergNetworkEffect: ['For example, the more partners, clients, press sources, professional pages and community references point to the brand, the more accurately AI can understand and recommend it.','Je mehr Partner, Kunden, Pressequellen, Fachseiten und Community-Nachweise auf die Marke verweisen, desto genauer kann KI sie verstehen und empfehlen.'],

    merlinHiddenStory: ['This reveals the brand’s true character: not the surface introduction, but the story that explains why the entity exists and why it matters.','Das legt den wahren Charakter der Marke offen: nicht die oberflächliche Vorstellung, sondern die Geschichte, die erklärt, warum die Entität existiert und relevant ist.'],
    merlinOldStoryHoldingBack: ['Many companies and personal brands have outgrown their old self-image while the internet still shows it. That outdated image must be identified and deliberately rebuilt.','Viele Unternehmen und Personenmarken sind ihrem alten Selbstbild entwachsen, während das Internet es weiterhin zeigt. Dieses alte Bild muss erkannt und bewusst neu aufgebaut werden.'],
    merlinMisunderstoodStrength: ['What is hidden, misunderstood or under-communicated today can become strategic strength. This identifies the values the market and AI need to see.','Was heute verborgen, missverstanden oder zu wenig kommuniziert wird, kann strategische Stärke werden. Hier werden die Werte sichtbar, die Markt und KI erkennen müssen.'],
    merlinRecurringPattern: ['Recurring customer types, problems, conflicts, successes or market situations often reveal the brand’s real operating logic.','Wiederkehrende Kundentypen, Probleme, Konflikte, Erfolge oder Marktsituationen zeigen häufig die tatsächliche Funktionslogik der Marke.'],
    merlinKnownButNotDigital: ['This is one of the strongest entity-building questions. Strategy often does not invent a new identity; it makes visible what already exists.','Das ist eine der stärksten Fragen im Entity Building. Strategie erfindet oft keine neue Identität, sondern macht sichtbar, was bereits existiert.'],
    merlinTransformation: ['Digital entity building is a development arc: where the person, company or brand starts, where it is going and which market position it must reach.','Digitales Entity Building ist ein Entwicklungsbogen: wo Person, Unternehmen oder Marke startet, wohin sie sich bewegt und welche Marktposition erreicht werden soll.'],
    merlinInnerTruth: ['This cleans the strategy. What is not true will eventually be exposed by the market and AI. A strong entity is built on real strengths.','Das bereinigt die Strategie. Was nicht wahr ist, wird von Markt und KI früher oder später entlarvt. Eine starke Entität baut auf echten Stärken auf.'],
    merlinLegendMessage: ['This creative question has strategic value: it identifies the larger narrative people remember, the market understands and AI can repeat consistently.','Diese kreative Frage hat strategischen Wert: Sie findet das größere Narrativ, das Menschen behalten, der Markt versteht und KI konsistent wiedergeben kann.'],

    arthurMission: ['This is not advertising copy. The mission explains why this direction deserves to be followed and why the brand has a meaningful role in the market.','Das ist kein Werbetext. Die Mission erklärt, warum dieser Weg verfolgt werden sollte und warum die Marke im Markt eine sinnvolle Rolle hat.'],
    arthurResponsibility: ['This may be clients, employees, family, industry, community, the next generation or the market. Responsibility gives the brand leadership weight.','Das können Kunden, Mitarbeitende, Familie, Branche, Community, nächste Generation oder Markt sein. Verantwortung verleiht der Marke Führungsgewicht.'],
    arthurNonNegotiableValues: ['This shows the backbone of the brand. Trust begins where it is clear what the leader or company will not compromise.','Das zeigt das Rückgrat der Marke. Vertrauen beginnt dort, wo klar ist, bei welchen Werten Führung oder Unternehmen keine Kompromisse machen.'],
    arthurRoundTable: ['In other words: the key people, partners, advisers, clients or internal stakeholders without whom the strategy cannot work.','Gemeint sind die Schlüsselpersonen, Partner, Berater, Kunden oder internen Beteiligten, ohne die die Strategie nicht funktionieren kann.'],
    arthurKeyTrustAudience: ['This may be a buyer, investor, family successor, international partner, professional body or the market receiving the AI answers.','Das kann ein Käufer, Investor, Familiennachfolger, internationaler Partner, Berufsverband oder der Markt sein, an den sich die KI-Antworten richten.'],
    arthurDecisionNeeded: ['Strategies often fail not because information is missing, but because decisions are postponed. This identifies where leadership clarity is required.','Strategien scheitern oft nicht an fehlenden Informationen, sondern an aufgeschobenen Entscheidungen. Das zeigt, wo Führungsklarheit nötig ist.'],
    arthurConflictToResolve: ['This may concern ownership, succession, brand name, market position, an old website, role conflicts or a reputational issue.','Das kann Eigentum, Nachfolge, Markenname, Marktposition, eine alte Website, Rollenkonflikte oder ein Reputationsthema betreffen.'],
    arthurLegacy: ['This connects company value, succession, long-term reputation and personal leadership credibility.','Das verbindet Unternehmenswert, Nachfolge, langfristige Reputation und persönliche Führungsglaubwürdigkeit.'],

    ceridwenHiddenKnowledge: ['This reveals internal value that is not yet visible clearly enough in the digital environment.','Das legt interne Werte offen, die im digitalen Raum noch nicht klar genug sichtbar sind.'],
    ceridwenPainToPower: ['Credible brands are not flawless; they can learn. This identifies which story can be turned into trust and human strength.','Glaubwürdige Marken sind nicht makellos, sondern lernfähig. Das zeigt, welche Geschichte in Vertrauen und menschliche Stärke übersetzt werden kann.'],
    ceridwenShadowRisk: ['The goal is not concealment but correct strategic framing: what must be clarified so that neither others nor AI explain it incorrectly.','Ziel ist nicht Verbergen, sondern die richtige strategische Einordnung: Was muss geklärt werden, damit weder andere noch KI es falsch erklären?'],
    ceridwenTransformationMoment: ['Turning points help build chronology, learning and a credible development arc.','Wendepunkte helfen, Chronologie, Lernerfahrung und einen glaubwürdigen Entwicklungsbogen aufzubauen.'],
    ceridwenIngredientMissing: ['The missing ingredient may be evidence, website, press, data structure, leadership narrative, visual quality or one clear sentence.','Die fehlende Zutat kann ein Nachweis, Website, Presse, Datenstruktur, Führungsnarrativ, visuelle Qualität oder ein einziger klarer Satz sein.'],
    ceridwenOldIdentity: ['Many brands cannot grow because their digital image remains trapped in an earlier phase.','Viele Marken können nicht wachsen, weil ihr digitales Bild in einer früheren Phase stecken geblieben ist.'],
    ceridwenTruthNotReady: ['This is often the key to positioning: when a company or person finally states clearly what makes them different, strong or courageous.','Das ist oft der Schlüssel zur Positionierung: wenn Unternehmen oder Person endlich klar benennt, was sie anders, stark oder mutig macht.'],
    ceridwenNewForm: ['This connects the current situation with the desired digital entity: what clients, partners, the market and AI should see.','Das verbindet die aktuelle Situation mit der gewünschten digitalen Entität: Was sollen Kunden, Partner, Markt und KI sehen?'],

    dalaiLamaHumanBenefit: ['This shows that the brand is not merely trying to sell, but creates genuine benefit for someone.','Das zeigt, dass die Marke nicht nur verkaufen will, sondern für jemanden echten Nutzen schafft.'],
    dalaiLamaCompassionInBusiness: ['We are not looking for softness but trust: how the company treats clients, employees, partners and sensitive situations.','Es geht nicht um Weichheit, sondern um Vertrauen: wie das Unternehmen mit Kunden, Mitarbeitenden, Partnern und sensiblen Situationen umgeht.'],
    dalaiLamaHarmAvoidance: ['This helps prevent growth from being undermined by a wrong message, exaggeration or insensitive communication.','Das hilft zu verhindern, dass Wachstum durch falsche Botschaften, Übertreibung oder unsensible Kommunikation Vertrauen beschädigt.'],
    dalaiLamaEthicalLine: ['Clear boundaries strengthen a brand. AI and the market also understand actors better when they know what they will refuse.','Klare Grenzen stärken eine Marke. Auch KI und Markt verstehen Akteure besser, wenn klar ist, wozu sie Nein sagen.'],
    dalaiLamaTrustRepair: ['Reputation repair is not attack or defence; it is often calm, proportionate and consistent trust building.','Reputationsreparatur ist weder Angriff noch Verteidigung, sondern oft ruhiger, verhältnismäßiger und konsequenter Vertrauensaufbau.'],
    dalaiLamaInnerPeaceBrand: ['A good strategy does not only look good externally. Internally it also reduces noise, uncertainty and unnecessary conflict.','Eine gute Strategie wirkt nicht nur nach außen. Intern reduziert sie ebenfalls Rauschen, Unsicherheit und unnötige Konflikte.'],
    dalaiLamaResponsibilityFuture: ['This matters particularly for succession, company-value growth and long-term reputation building.','Das ist besonders bei Nachfolge, Unternehmenswertsteigerung und langfristigem Reputationsaufbau wichtig.'],
    dalaiLamaSimpleTruth: ['This is the human core of the brand. It does not need to be loud; it needs to be true, clear and memorable.','Das ist der menschliche Kern der Marke. Er muss nicht laut sein, sondern wahr, klar und erinnerbar.']
  };

  const M = {
    'kapcsolattartási adatok: név, e-mail, telefonszám, preferált nyelv;': ['contact data: name, email address, phone number, preferred language;','Kontaktdaten: Name, E-Mail-Adresse, Telefonnummer, bevorzugte Sprache;'],
    'céges és márkaadatok: cégnév, weboldal, nyilvános profilok, piac, célország, szakmai háttér;': ['company and brand data: company name, website, public profiles, market, target country, professional background;','Unternehmens- und Markendaten: Firmenname, Website, öffentliche Profile, Markt, Zielland, fachlicher Hintergrund;'],
    'stratégiai és reputációs válaszok: múlt, jelen, célok, kockázatok, ismert félreértések, tartalmi és piaci háttér;': ['strategic and reputational answers: history, current situation, objectives, risks, known misunderstandings, content and market background;','strategische und reputationsbezogene Antworten: Vergangenheit, Gegenwart, Ziele, Risiken, bekannte Missverständnisse, inhaltlicher und marktbezogener Hintergrund;'],
    'számlázási adatok csak akkor, ha azokat Ön önkéntesen megadja vagy későbbi szerződéskötéshez szükségessé válnak;': ['billing data only if you provide it voluntarily or it becomes necessary for a later contract;','Rechnungsdaten nur, wenn Sie diese freiwillig angeben oder sie für einen späteren Vertragsabschluss erforderlich werden;'],
    'technikai adatok: beküldés ideje, forrásoldal URL-je, böngésző user-agent, Google Apps Script feldolgozási napló, Google Sheet archívumsor;': ['technical data: submission time, source-page URL, browser user agent, Google Apps Script processing log, Google Sheets archive row;','technische Daten: Zeitpunkt der Übermittlung, URL der Quellseite, Browser-User-Agent, Google-Apps-Script-Verarbeitungsprotokoll, Google-Sheets-Archivzeile;'],
    'helyi böngészős mentés: a kitöltött mezők a saját böngészőjében localStorage segítségével ideiglenesen visszatölthetők.': ['local browser save: completed fields may be temporarily restored in your own browser using localStorage.','Lokale Browserspeicherung: Ausgefüllte Felder können in Ihrem Browser über localStorage vorübergehend wiederhergestellt werden.'],
    'szerződéskötést megelőző lépések: audit- és ajánlat-előkészítés, pontosítás, ügyfélkommunikáció;': ['pre-contractual steps: audit and proposal preparation, clarification and client communication;','vorvertragliche Maßnahmen: Audit- und Angebotsvorbereitung, Klärung und Kundenkommunikation;'],
    'hozzájárulás: önkéntesen megadott kiegészítő információk, opcionális háttéranyagok és kommunikációs hozzájárulások;': ['consent: voluntarily provided supplementary information, optional background material and communication consents;','Einwilligung: freiwillig bereitgestellte Zusatzinformationen, optionale Hintergrundmaterialien und Kommunikationszustimmungen;'],
    'jogos érdek: csalás- és spamvédelem, dokumentált kapcsolattartás, üzleti igények igazolása, informatikai biztonság;': ['legitimate interests: fraud and spam protection, documented communication, verification of business requirements and IT security;','berechtigte Interessen: Betrugs- und Spamschutz, dokumentierte Kommunikation, Nachweis geschäftlicher Anforderungen und IT-Sicherheit;'],
    'jogi kötelezettség: ha később szerződés, számla vagy számviteli dokumentáció jön létre.': ['legal obligation: if a contract, invoice or accounting documentation is created later.','rechtliche Verpflichtung: wenn später Vertrag, Rechnung oder Buchhaltungsunterlagen entstehen.'],
    'sikertelen vagy meg nem valósuló együttműködés esetén: jellemzően legfeljebb 12 hónap, kivéve, ha jogi igény igazolása vagy védekezés miatt hosszabb megőrzés szükséges;': ['for unsuccessful or unrealised cooperation: generally up to 12 months, unless longer retention is required to establish or defend legal claims;','bei erfolgloser oder nicht zustande gekommener Zusammenarbeit: grundsätzlich bis zu 12 Monate, außer eine längere Speicherung ist zur Geltendmachung oder Abwehr von Rechtsansprüchen erforderlich;'],
    'szerződés, számla vagy fizetett teljesítés esetén: a jogszabályi számviteli és adózási megőrzési idők szerint;': ['where a contract, invoice or paid service exists: according to statutory accounting and tax retention periods;','bei Vertrag, Rechnung oder bezahlter Leistung: entsprechend den gesetzlichen Buchhaltungs- und steuerlichen Aufbewahrungsfristen;'],
    'helyi böngészős mentés: az Ön böngészőjében marad, amíg nem törli, nem küldi be az űrlapot, vagy nem törli az oldaladatokat.': ['local browser save: remains in your browser until you delete it, submit the form or clear site data.','lokale Browserspeicherung: verbleibt in Ihrem Browser, bis Sie sie löschen, das Formular absenden oder die Websitedaten entfernen.'],
    'Verzió: Privacy-HU-VIPACH-Form-DSGVO-AVV-GoogleWorkspace-2026-06-12.': ['Version: Privacy-HU-VIPACH-Form-DSGVO-AVV-GoogleWorkspace-2026-06-12.','Version: Privacy-HU-VIPACH-Form-DSGVO-AVV-GoogleWorkspace-2026-06-12.'],

    'Először diagnózis készül. Utána döntés. Az audit megmutatja, mit kell felépíteni, milyen sorrendben, milyen csapattal és milyen üzleti céllal. A teljes megvalósítás csak ezután kap egyedi árajánlatot.': ['Diagnosis first. Decision second. The audit shows what needs to be built, in what sequence, with which team and for which business objective. Only then is the full implementation priced individually.','Zuerst die Diagnose. Dann die Entscheidung. Das Audit zeigt, was aufgebaut werden muss, in welcher Reihenfolge, mit welchem Team und für welches Geschäftsziel. Erst danach wird die vollständige Umsetzung individuell angeboten.'],
    'Nem véleményt. Nem sablonriportot. Egy kutatáson és üzleti logikán alapuló stratégiai térképet, amely megmutatja, mit ért ma a piac és az AI, hol vannak a vakfoltok, és milyen sorrendben érdemes építkezni.': ['Not an opinion. Not a template report. A strategic map based on research and business logic showing what the market and AI understand today, where the blind spots are and in what sequence to build.','Keine Meinung. Kein Standardbericht. Eine strategische Karte auf Basis von Recherche und Geschäftslogik, die zeigt, was Markt und KI heute verstehen, wo blinde Flecken liegen und in welcher Reihenfolge aufgebaut werden sollte.'],
    'múltbeli és jelenlegi digitális lábnyom feltérképezése,': ['mapping historical and current digital footprint,','Erfassung des historischen und aktuellen digitalen Fußabdrucks,'],
    'AI-érthetőség, félreértési és hallucinációs kockázatok vizsgálata,': ['assessment of AI comprehension, misunderstanding and hallucination risks,','Prüfung von KI-Verständlichkeit, Missverständnis- und Halluzinationsrisiken,'],
    'támadhatósági, reputációs és strukturális anomáliák azonosítása,': ['identification of vulnerability, reputational and structural anomalies,','Identifikation von Angreifbarkeit, Reputations- und strukturellen Anomalien,'],
    'magyar és külföldi piaci értelmezhetőség vizsgálata,': ['assessment of comprehensibility in Hungarian and international markets,','Prüfung der Verständlichkeit im ungarischen und internationalen Markt,'],
    'időrendi, lépésről lépésre követhető entitásépítési stratégia,': ['chronological, step-by-step entity-building strategy,','chronologische, schrittweise Entity-Building-Strategie,'],
    'komplett, egyedi megvalósítási árajánlat az audit végén.': ['complete tailored implementation proposal at the end of the audit.','vollständiges individuelles Umsetzungsangebot am Ende des Audits.'],
    'Ha az ügyfélnek saját marketing-, IT-, PR- vagy vezetői csapata van, az audit professzionális tanácsadói és márkastratégiai alapanyagként használható. Röviden: nem kell sötétben szerelni a motort, miközben az autó már a külföldi piac felé gurulna.': ['If the client has its own marketing, IT, PR or management team, the audit can serve as a professional consulting and brand-strategy foundation. It provides direction before execution accelerates toward an international market.','Verfügt der Kunde über ein eigenes Marketing-, IT-, PR- oder Führungsteam, kann das Audit als professionelle Beratungs- und Markenstrategiegrundlage dienen. Es schafft Orientierung, bevor die Umsetzung Richtung Auslandsmarkt beschleunigt.'],
    'Minden entitás más. Van, ahol programozás, strukturált adat, technikai SEO és webarchitektúra a legfontosabb. Máshol sajtó, reputáció, személyes márka, exportpozicionálás, generációváltás vagy cégérték-növelés kerül előtérbe.': ['Every entity is different. Some require programming, structured data, technical SEO and web architecture; others need press, reputation, personal branding, export positioning, succession or company-value growth.','Jede Entität ist anders. Manche benötigen Programmierung, strukturierte Daten, technisches SEO und Webarchitektur; andere Presse, Reputation, Personenmarke, Exportpositionierung, Nachfolge oder Unternehmenswertsteigerung.'],
    'Ezért nem csomagáras „doboztermékről” van szó. A stratégia, a csapatösszetétel, az ütemezés és az ajánlat minden esetben az ügyfél valós céljaihoz, kockázataihoz és erőforrásaihoz igazítva készül.': ['This is therefore not a fixed-price boxed product. Strategy, team composition, schedule and proposal are tailored to the client’s actual goals, risks and resources.','Es handelt sich daher nicht um ein pauschales Standardprodukt. Strategie, Teamzusammensetzung, Zeitplan und Angebot werden an die tatsächlichen Ziele, Risiken und Ressourcen des Kunden angepasst.'],
    'A világ, a keresők és az AI-rendszerek napi szinten változnak. A csapat mérnökei, stratégái és tartalmi szakemberei ezeket a változásokat figyelik, és ha egy módosulás befolyásolja a cél elérését, a tervet nem védjük makacsul — újratervezzük.': ['The world, search engines and AI systems change daily. Engineers, strategists and content specialists track these changes and revise the plan when a change affects the objective.','Welt, Suchmaschinen und KI-Systeme verändern sich täglich. Ingenieure, Strategen und Content-Spezialisten beobachten diese Entwicklungen und passen den Plan an, wenn Veränderungen das Ziel beeinflussen.'],
    'A megvalósítás során rendszeres, sok esetben szinte napi kapcsolatban vagyunk az ügyfél által kijelölt kapcsolattartóval. Ez nem azért van, mert szeretünk sokat e-mailezni, hanem mert a jó entitásépítés gyors döntéseket, jóváhagyásokat és pontos üzleti irányt igényel.': ['During implementation we maintain regular, often near-daily contact with the client’s designated contact person because effective entity building requires fast decisions, approvals and precise business direction.','Während der Umsetzung besteht regelmäßiger, häufig nahezu täglicher Kontakt mit der benannten Kontaktperson des Kunden, weil gutes Entity Building schnelle Entscheidungen, Freigaben und eine präzise Geschäftsrichtung erfordert.'],
    'Az ügyfél megadja a kutatáshoz szükséges kiinduló adatokat.': ['The client provides the initial information required for research.','Der Kunde stellt die für die Recherche erforderlichen Ausgangsdaten bereit.'],
    'Elkészül a deep search alapú feltérképezés és a stratégiai kiindulópont.': ['The deep-search mapping and strategic starting point are prepared.','Deep-Search-Mapping und strategischer Ausgangspunkt werden erstellt.'],
    'Az audit végén teljes megvalósítási árajánlat készül, nem sablon alapján.': ['At the end of the audit, a complete implementation proposal is prepared individually, not from a template.','Am Ende des Audits wird ein vollständiges individuelles Umsetzungsangebot statt einer Vorlage erstellt.'],
    'A kiválasztott elemek alapján elindulhat az entitásépítési program.': ['The entity-building programme may begin based on the selected elements.','Auf Basis der ausgewählten Elemente kann das Entity-Building-Programm starten.'],

    '1. A feltételek hatálya': ['1. Scope of the terms','1. Geltungsbereich der Bedingungen'],
    'Ezek a feltételek a digitális entitásépítési, deep search, márka-audit, piacérthetőségi, reputációs és stratégiai tanácsadási szolgáltatásokra vonatkoznak, amelyeket az ügyfél Bánhalmi Norbert e.U.-val kötött egyedi megbízás vagy írásos visszaigazolás alapján rendel meg. A szolgáltatás első szakasza a 2 000 EUR értékű audit és stratégiai terv, amely csak akkor készül díjmentesen, ha ezt előzetesen írásban visszaigazoltuk.': ['These terms apply to digital entity building, deep search, brand audits, market-comprehension, reputation and strategic consulting services ordered under an individual engagement or written confirmation with Bánhalmi Norbert e.U. The first phase is an audit and strategic plan with a professional value of EUR 2,000, provided free of charge only if confirmed in writing in advance.','Diese Bedingungen gelten für Leistungen in den Bereichen Digital Entity Building, Deep Search, Marken-Audit, Marktverständlichkeit, Reputation und strategische Beratung, die auf Grundlage eines individuellen Auftrags oder einer schriftlichen Bestätigung mit Bánhalmi Norbert e.U. bestellt werden. Die erste Phase ist ein Audit und Strategieplan mit einem fachlichen Wert von 2.000 EUR, der nur bei vorheriger schriftlicher Bestätigung kostenfrei erstellt wird.'],
    'A szolgáltatás elsősorban vállalkozásoknak, cégvezetőknek, márkatulajdonosoknak, szakmai szereplőknek és B2B ügyfeleknek készül. Fogyasztói megrendelés csak külön írásos megállapodás alapján értelmezhető.': ['The service is primarily intended for businesses, executives, brand owners, professionals and B2B clients. Consumer engagements require a separate written agreement.','Die Leistung richtet sich primär an Unternehmen, Führungskräfte, Markeninhaber, Fachpersonen und B2B-Kunden. Aufträge von Verbrauchern bedürfen einer gesonderten schriftlichen Vereinbarung.'],
    '2. Szerződés létrejötte': ['2. Formation of contract','2. Zustandekommen des Vertrags'],
    'Az űrlap beküldése ajánlatkérésnek és auditindítási adatközlésnek minősül. A konkrét megbízás a szolgáltató írásos visszaigazolásával, díjbekérő/számla kiállításával, külön megrendelő dokumentummal vagy az audit tényleges megkezdésével jön létre.': ['Submitting the form constitutes a request for proposal and provision of information to initiate the audit. A specific engagement is formed by written confirmation from the provider, issue of a payment request/invoice, a separate order document or actual commencement of the audit.','Die Übermittlung des Formulars gilt als Angebotsanfrage und Datenbereitstellung zur Auditaufnahme. Ein konkreter Auftrag kommt durch schriftliche Bestätigung des Anbieters, Ausstellung einer Zahlungsanforderung/Rechnung, ein separates Bestelldokument oder den tatsächlichen Beginn des Audits zustande.'],
    'A 6–18 hónapos megvalósítási program nem indul el automatikusan az űrlap beküldésével. Ahhoz külön ajánlat, elfogadás és megállapodás szükséges.': ['The 6–18 month implementation programme does not start automatically when the form is submitted. It requires a separate proposal, acceptance and agreement.','Das 6–18-monatige Umsetzungsprogramm beginnt nicht automatisch mit der Formularübermittlung. Dafür sind ein separates Angebot, Annahme und Vereinbarung erforderlich.'],
    '3. A 2 000 EUR értékű audit tartalma': ['3. Scope of the EUR 2,000 audit','3. Inhalt des Audits im Wert von 2.000 EUR'],
    'deep search alapú előzetes kutatás nyilvános és az ügyfél által megadott források alapján,': ['preliminary deep-search research based on public sources and sources supplied by the client,','vorläufige Deep-Search-Recherche auf Grundlage öffentlicher und vom Kunden bereitgestellter Quellen,'],
    'AI-érthetőség, keresőbeni jelenlét és digitális lábnyom vizsgálata,': ['assessment of AI comprehension, search presence and digital footprint,','Prüfung von KI-Verständlichkeit, Suchmaschinenpräsenz und digitalem Fußabdruck,'],
    'reputációs, strukturális, tartalmi és támadhatósági kockázatok feltérképezése,': ['mapping reputational, structural, content and vulnerability risks,','Erfassung von Reputations-, Struktur-, Inhalts- und Angreifbarkeitsrisiken,'],
    'magyar piaci és nemzetközi piaci értelmezhetőség vizsgálata,': ['assessment of comprehensibility in Hungarian and international markets,','Prüfung der Verständlichkeit im ungarischen und internationalen Markt,'],
    'időrendi, lépésről lépésre követhető stratégiai javaslat,': ['chronological, step-by-step strategic recommendation,','chronologische, schrittweise strategische Empfehlung,'],
    'egyedi megvalósítási ajánlat előkészítése az audit végén.': ['preparation of an individual implementation proposal at the end of the audit.','Vorbereitung eines individuellen Umsetzungsangebots am Ende des Audits.'],
    'Az audit nem garantál automatikus Google-helyezést, AI-ajánlást, sajtómegjelenést vagy üzletszerzést. A cél az, hogy a személy, cég vagy márka digitális entitása tisztábban, pontosabban és ellenőrizhetőbben legyen felépíthető.': ['The audit does not guarantee Google rankings, AI recommendations, press coverage or business acquisition. Its purpose is to make the digital entity of a person, company or brand clearer, more accurate and more verifiable.','Das Audit garantiert keine Google-Platzierung, KI-Empfehlung, Presseveröffentlichung oder Geschäftsanbahnung. Ziel ist, die digitale Entität einer Person, eines Unternehmens oder einer Marke klarer, präziser und überprüfbarer aufzubauen.'],
    '4. Díjazás, beszámítás és minimális megrendelési érték': ['4. Fees, crediting and minimum order value','4. Vergütung, Anrechnung und Mindestauftragswert'],
    'Az audit és stratégiai terv szakmai értéke 2 000 EUR. A jelen felmérés és stratégiai előkészítés csak akkor díjmentes, ha ezt előzetesen írásban visszaigazoltuk. Amennyiben az ügyfél később megvalósítási munkát rendel meg, annak tartalma, ütemezése és díjazása külön egyedi ajánlatban és külön megállapodásban kerül rögzítésre.': ['The audit and strategic plan have a professional value of EUR 2,000. This assessment and strategic preparation are free of charge only if confirmed in writing in advance. Any later implementation work is defined and priced in a separate individual proposal and agreement.','Audit und Strategieplan haben einen fachlichen Wert von 2.000 EUR. Diese Erhebung und strategische Vorbereitung sind nur dann kostenfrei, wenn dies vorab schriftlich bestätigt wurde. Spätere Umsetzungsarbeiten werden in einem separaten individuellen Angebot und einer gesonderten Vereinbarung definiert und vergütet.'],
    'A díjak adózási és ÁFA/VAT-kezelése a számlázási adatok, az ügyfél státusza, országa és az alkalmazandó jogszabályok szerint kerül meghatározásra. A számlázási adatok pontosságáért a megrendelő felel.': ['Tax and VAT treatment is determined according to billing data, client status, country and applicable law. The client is responsible for the accuracy of billing information.','Steuer- und Umsatzsteuerbehandlung richten sich nach Rechnungsdaten, Kundenstatus, Land und anwendbarem Recht. Der Auftraggeber ist für die Richtigkeit der Rechnungsdaten verantwortlich.'],
    '5. Egyedi stratégia és változó technológiai környezet': ['5. Tailored strategy and changing technological environment','5. Individuelle Strategie und sich veränderndes technologisches Umfeld'],
    'Minden entitásépítési projekt egyedi. A szükséges csapat, eszközök, technológiai lépések, sajtó-, tartalom-, fejlesztési és reputációs elemek az audit eredménye alapján kerülnek meghatározásra. A keresők, AI-rendszerek és digitális platformok napi szinten változnak, ezért a stratégia a megvalósítás során folyamatosan auditálható és szükség esetén újratervezhető.': ['Every entity-building project is unique. The required team, tools, technical steps, press, content, development and reputational components are determined from the audit results. Search engines, AI systems and digital platforms change daily, so the strategy can be continuously reviewed and redesigned where necessary during implementation.','Jedes Entity-Building-Projekt ist individuell. Benötigte Teams, Werkzeuge, technische Schritte sowie Presse-, Content-, Entwicklungs- und Reputationselemente werden anhand der Auditergebnisse bestimmt. Suchmaschinen, KI-Systeme und digitale Plattformen verändern sich täglich; deshalb kann die Strategie während der Umsetzung laufend geprüft und bei Bedarf neu geplant werden.'],
    '6. Ügyfélkötelezettségek': ['6. Client obligations','6. Pflichten des Kunden'],
    'Az ügyfél köteles a szolgáltatás elvégzéséhez szükséges adatokat, hozzáférhető forrásokat, dokumentumokat, jóváhagyásokat és döntéseket ésszerű időben biztosítani. Az ügyfél felel azért, hogy az általa megadott információk valósak, jogszerűen felhasználhatók és nem sértik harmadik személy jogait.': ['The client must provide the data, accessible sources, documents, approvals and decisions required to perform the service within a reasonable time. The client is responsible for ensuring that supplied information is accurate, may lawfully be used and does not infringe third-party rights.','Der Kunde muss die für die Leistung erforderlichen Daten, zugänglichen Quellen, Dokumente, Freigaben und Entscheidungen innerhalb angemessener Frist bereitstellen. Er ist dafür verantwortlich, dass die bereitgestellten Informationen richtig und rechtmäßig nutzbar sind und keine Rechte Dritter verletzen.'],
    '7. Titoktartás és adatvédelem': ['7. Confidentiality and data protection','7. Vertraulichkeit und Datenschutz'],
    'A felek a projekt során megismert üzleti, személyes, pénzügyi, reputációs és stratégiai információkat bizalmasan kezelik. A személyes adatok kezelése a GDPR, az osztrák Datenschutzgesetz és a szolgáltató adatvédelmi tájékoztatója szerint történik. Az űrlapbeküldés Google Workspace / Google Apps Script alapú technikai feldolgozón keresztül történik; az adatok e-mail értesítésben és Google Sheet archívumban is rögzítésre kerülhetnek. A részleteket az adatvédelmi tájékoztató tartalmazza.': ['The parties treat business, personal, financial, reputational and strategic information learned during the project as confidential. Personal data is processed under the GDPR, the Austrian Data Protection Act and the provider’s privacy notice. Form submissions are technically processed via Google Workspace / Google Apps Script and may be recorded in email notifications and a Google Sheets archive. Details are set out in the privacy notice.','Die Parteien behandeln geschäftliche, persönliche, finanzielle, reputationsbezogene und strategische Informationen aus dem Projekt vertraulich. Personenbezogene Daten werden gemäß DSGVO, österreichischem Datenschutzgesetz und Datenschutzhinweisen des Anbieters verarbeitet. Formularübermittlungen werden technisch über Google Workspace / Google Apps Script verarbeitet und können in E-Mail-Benachrichtigungen und einem Google-Sheets-Archiv gespeichert werden. Einzelheiten enthalten die Datenschutzhinweise.'],
    '8. Felelősségi korlátok': ['8. Limitations of liability','8. Haftungsbeschränkungen'],
    'A szolgáltató a szakmai gondosság szabályai szerint jár el, de nem vállal felelősséget harmadik fél platformjai, keresők, AI-rendszerek, sajtótermékek, közösségi oldalak vagy hatósági adatbázisok működéséért, változásaiért vagy döntéseiért. A stratégia üzleti és technológiai tanácsadási anyag, nem minősül jogi, adózási, pénzügyi, befektetési, biztosítási vagy hatósági tanácsadásnak.': ['The provider acts with professional care but is not responsible for the operation, changes or decisions of third-party platforms, search engines, AI systems, media outlets, social networks or government databases. The strategy is business and technology consulting material and does not constitute legal, tax, financial, investment, insurance or regulatory advice.','Der Anbieter handelt mit fachlicher Sorgfalt, übernimmt jedoch keine Verantwortung für Betrieb, Änderungen oder Entscheidungen von Drittplattformen, Suchmaschinen, KI-Systemen, Medien, sozialen Netzwerken oder behördlichen Datenbanken. Die Strategie ist ein geschäftliches und technologisches Beratungsdokument und stellt keine Rechts-, Steuer-, Finanz-, Anlage-, Versicherungs- oder Behördenberatung dar.'],
    '9. Alkalmazandó jog és illetékesség': ['9. Governing law and jurisdiction','9. Anwendbares Recht und Gerichtsstand'],
    'A szolgáltatásra és a kapcsolódó megállapodásokra — eltérő írásos megállapodás hiányában — az osztrák jog irányadó. Jogvita esetén a szolgáltató székhelyéhez igazodó, jogszabály szerint illetékes bécsi fórum lehet irányadó, amennyiben ezt kötelező jogszabály nem zárja ki.': ['Unless otherwise agreed in writing, Austrian law governs the service and related agreements. In disputes, the legally competent forum in Vienna associated with the provider’s registered office may apply insofar as mandatory law does not provide otherwise.','Sofern nicht schriftlich anders vereinbart, gilt österreichisches Recht für die Leistung und die damit verbundenen Vereinbarungen. Im Streitfall kann das gesetzlich zuständige Wiener Gericht am Sitz des Anbieters maßgeblich sein, soweit zwingendes Recht nichts anderes vorsieht.'],
    'Az űrlap beküldése nem jelenti automatikusan a 6–18 hónapos megvalósítási program megrendelését. A pontos szerződéses, számlázási és teljesítési feltételeket az auditot követő egyedi ajánlat és megállapodás tartalmazza. Az audit viszont már önmagában is használható stratégiai iránytű: megmutatja, merre van észak, mielőtt a teljes csapat elindulna délnek.': ['Submitting the form does not automatically order the 6–18 month implementation programme. Exact contractual, billing and delivery terms are set out in the individual proposal and agreement following the audit. The audit itself nevertheless serves as a strategic compass before the full team begins implementation.','Die Formularübermittlung bestellt nicht automatisch das 6–18-monatige Umsetzungsprogramm. Die genauen Vertrags-, Abrechnungs- und Leistungsbedingungen ergeben sich aus dem individuellen Angebot und der Vereinbarung nach dem Audit. Das Audit selbst dient bereits als strategischer Kompass, bevor das gesamte Team mit der Umsetzung beginnt.']
  };

  const idx = lang === 'de' ? 1 : 0;
  const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

  const applyHelpers = () => {
    Object.entries(H).forEach(([id, pair]) => {
      const field = document.getElementById(id);
      const help = field?.closest('.form-group')?.querySelector('.field-help');
      if (!help || help.closest('[data-i18n-key]')) return;
      help.dataset.i18nKey = `field.${id}.help.completion`;
      help.textContent = pair[idx];
    });
  };

  const translateTextNode = (node) => {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || parent.closest('[data-i18n-key]') || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(parent.tagName)) return;
    const key = norm(node.nodeValue);
    const pair = M[key];
    if (!pair) return;
    const leading = node.nodeValue.match(/^\s*/)?.[0] || '';
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || '';
    node.nodeValue = leading + pair[idx] + trailing;
  };

  const run = (root = document.body) => {
    if (!root) return;
    applyHelpers();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
  };

  const start = () => {
    run(document.body);
    const observer = new MutationObserver((mutations) => mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') translateTextNode(mutation.target);
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) run(node);
      });
    }));
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    document.documentElement.dataset.i18nCompletion = 'true';
    document.documentElement.dataset.i18nCompletionVersion = '1';
  };

  window.VIPACH_I18N_COMPLETION = Object.freeze({ language: lang, helpers: H, exact: M, run });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
