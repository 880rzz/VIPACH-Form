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
