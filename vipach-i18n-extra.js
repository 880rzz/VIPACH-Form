(() => {
  'use strict';
  const lang = (new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('vipach_form_language_v1'); } catch (_) { return null; } })() || 'hu').toLowerCase().split('-')[0];
  if (!['en','de'].includes(lang)) return;

  const X = {
    'Mi az az egy konkrét üzleti eredmény, amit az entitásépítéstől vár?': ['What is the single concrete business outcome you expect from entity building?','Welches eine konkrete Geschäftsergebnis erwarten Sie vom Entity Building?'],
    'Kinek kellene Önt vagy a cégét ajánlania az AI-nak, és milyen problémára?': ['To whom should AI recommend you or your company, and for what problem?','Wem sollte KI Sie oder Ihr Unternehmen empfehlen – und für welches Problem?'],
    'Mi az a termék, szolgáltatás vagy tudás, amely valóban skálázható magyar vagy külföldi piacon?': ['Which product, service or expertise is genuinely scalable in Hungarian or international markets?','Welches Produkt, welche Dienstleistung oder welches Know-how ist auf dem ungarischen oder internationalen Markt wirklich skalierbar?'],
    'Mi az, amit a versenytársai nehezen tudnak lemásolni?': ['What is difficult for your competitors to copy?','Was können Ihre Wettbewerber nur schwer kopieren?'],
    'Milyen bizonyíték van arra, hogy Ön vagy a cég tényleg jó abban, amit állít?': ['What evidence proves that you or the company are genuinely good at what you claim?','Welche Belege zeigen, dass Sie oder Ihr Unternehmen tatsächlich so gut sind, wie Sie behaupten?'],
    'Mi az a jelenlegi félreértés, ami pénzbe kerülhet?': ['What current misunderstanding could be costing money?','Welches aktuelle Missverständnis könnte Geld kosten?'],
    'Mi lenne a legrosszabb AI-válasz Önről vagy a cégéről?': ['What would be the worst possible AI answer about you or your company?','Was wäre die schlechteste mögliche KI-Antwort über Sie oder Ihr Unternehmen?'],
    'Milyen kérdésre szeretné, hogy az AI 12 hónap múlva már pontosan Önt vagy a cégét ajánlja?': ['For which question should AI recommend you or your company accurately 12 months from now?','Bei welcher Frage soll KI in 12 Monaten gezielt Sie oder Ihr Unternehmen empfehlen?'],
    'Mi lassítja ma legjobban a növekedést?': ['What is currently slowing growth the most?','Was bremst das Wachstum heute am stärksten?'],
    'Ha 6 hónap múlva csak egy dolog javulhatna, mi legyen az?': ['If only one thing could improve within six months, what should it be?','Wenn sich in sechs Monaten nur eine Sache verbessern könnte – welche sollte es sein?'],
    'Ki az a belső ember, aki a programot napi szinten végig tudja vinni?': ['Who internally can drive the programme forward day to day?','Wer intern kann das Programm im Tagesgeschäft konsequent vorantreiben?'],
    'Mi történik, ha semmit nem változtatnak a következő 12 hónapban?': ['What happens if nothing changes over the next 12 months?','Was passiert, wenn sich in den nächsten 12 Monaten nichts ändert?'],

    'Ha valaki 10 másodperc alatt találkozik Önnel vagy a márkájával online, mit kellene azonnal megértenie?': ['If someone encounters you or your brand online for ten seconds, what should they understand immediately?','Wenn jemand Ihnen oder Ihrer Marke online zehn Sekunden begegnet – was sollte er sofort verstehen?'],
    'Mi az az egy mondat, amit szeretne, hogy az ügyfél továbbmondjon Önről vagy a cégről?': ['What is the one sentence you want a client to repeat about you or the company?','Welchen einen Satz soll ein Kunde über Sie oder Ihr Unternehmen weitererzählen?'],
    'Mi az, amit ma túl bonyolultan magyaráz a cég vagy a személyes márka?': ['What does the company or personal brand currently explain too complicatedly?','Was erklärt das Unternehmen oder die Personenmarke heute zu kompliziert?'],
    'Milyen érzést kell keltenie a márkának?': ['What feeling should the brand create?','Welches Gefühl soll die Marke erzeugen?'],
    'Mit kellene éreznie az ügyfélnek a weboldal, LinkedIn, Google-találat vagy AI-válasz után?': ['What should a client feel after seeing the website, LinkedIn, a Google result or an AI answer?','Was soll ein Kunde nach Website, LinkedIn, Google-Treffer oder KI-Antwort empfinden?'],
    'Mi az, amit azonnal ki kellene venni a kommunikációból, mert gyengíti a prémium hatást?': ['What should be removed from communication immediately because it weakens the premium impression?','Was sollte sofort aus der Kommunikation entfernt werden, weil es die Premiumwirkung schwächt?'],
    'Mi az a vizuális vagy tartalmi elem, ami ma nem méltó a cég vagy személyes márka valódi értékéhez?': ['Which visual or content element does not currently match the true value of the company or personal brand?','Welches visuelle oder inhaltliche Element wird dem tatsächlichen Wert des Unternehmens oder der Personenmarke heute nicht gerecht?'],
    'Ha a márka egyetlen termékként lenne a polcon, miért választaná valaki azonnal?': ['If the brand were a single product on a shelf, why would someone choose it immediately?','Wenn die Marke ein einzelnes Produkt im Regal wäre – warum würde man sie sofort wählen?'],
    'Mi az a rész, ahol a cég vagy személyes márka ma nem elég egyszerű, nem elég szép vagy nem elég egyértelmű?': ['Where is the company or personal brand currently not simple, refined or clear enough?','Wo ist das Unternehmen oder die Personenmarke heute noch nicht einfach, hochwertig oder klar genug?'],
    'Milyen lenne a tökéletes első benyomás, ha holnap egy külföldi döntéshozó vagy AI-rendszer találkozik Önnel?': ['What would the perfect first impression be if an international decision-maker or AI system encountered you tomorrow?','Wie sähe der perfekte erste Eindruck aus, wenn morgen ein internationaler Entscheider oder ein KI-System auf Sie trifft?'],

    'Mi az a tartós érték, amit Ön vagy a cége 10 év múlva is képviselni fog?': ['What enduring value will you or your company still represent ten years from now?','Welchen dauerhaften Wert werden Sie oder Ihr Unternehmen auch in zehn Jahren noch vertreten?'],
    'Mi az a versenyelőny, amit nehéz lemásolni?': ['What competitive advantage is difficult to replicate?','Welcher Wettbewerbsvorteil ist schwer zu kopieren?'],
    'Miért bízzon Önben egy vevő, partner vagy befektető akkor is, ha nem ismeri személyesen?': ['Why should a customer, partner or investor trust you without knowing you personally?','Warum sollte ein Kunde, Partner oder Investor Ihnen vertrauen, auch wenn er Sie nicht persönlich kennt?'],
    'Milyen döntések bizonyítják, hogy hosszú távon gondolkodik, nem csak gyors eladásban?': ['Which decisions demonstrate that you think long term rather than only about quick sales?','Welche Entscheidungen zeigen, dass Sie langfristig denken und nicht nur an schnellen Verkauf?'],
    'Mi az, amit a piac ma alulértékel Önben vagy a cégében?': ['What does the market currently undervalue about you or your company?','Was unterschätzt der Markt heute an Ihnen oder Ihrem Unternehmen?'],
    'Mi rombolná leggyorsabban a bizalmat Önben vagy a márkában?': ['What would destroy trust in you or the brand most quickly?','Was würde das Vertrauen in Sie oder die Marke am schnellsten zerstören?'],
    'Melyik ügyféltípus hozza a legnagyobb hosszú távú értéket?': ['Which type of client creates the greatest long-term value?','Welcher Kundentyp schafft den größten langfristigen Wert?'],
    'Ha a cégét vagy személyes márkáját el kellene adni, mi növelné legjobban az értékét?': ['If the company or personal brand had to be sold, what would increase its value the most?','Wenn Unternehmen oder Personenmarke verkauft werden müssten – was würde ihren Wert am stärksten erhöhen?'],

    'Ki az a célcsoport, aki ha egyszer megérti a márkát, tovább is adja másoknak?': ['Which audience, once they understand the brand, is likely to pass it on to others?','Welche Zielgruppe wird die Marke weiterempfehlen, sobald sie sie verstanden hat?'],
    'Milyen közösség, iparág vagy szakmai hálózat köré épülhet az Ön vagy a cég entitása?': ['Around which community, industry or professional network can your or the company’s entity be built?','Um welche Community, Branche oder welches berufliche Netzwerk kann Ihre bzw. die Unternehmensentität aufgebaut werden?'],
    'Mi az a történet vagy üzenet, amit az emberek szívesen megosztanának Önnel kapcsolatban?': ['What story or message about you would people be willing to share?','Welche Geschichte oder Botschaft über Sie würden Menschen gerne teilen?'],
    'Milyen adat, visszajelzés vagy ügyfélreakció bizonyítja, hogy a piacnak szüksége van erre?': ['What data, feedback or customer response proves that the market needs this?','Welche Daten, Rückmeldungen oder Kundenreaktionen belegen, dass der Markt dies braucht?'],
    'Milyen platformokon kellene Önnek vagy a cégnek erősebb jelet adnia?': ['On which platforms should you or the company send a stronger signal?','Auf welchen Plattformen sollten Sie oder Ihr Unternehmen stärkere Signale setzen?'],
    'Mi az a tartalomforma, amit rendszeresen és hitelesen tudna fenntartani?': ['Which content format can you sustain consistently and credibly?','Welches Content-Format können Sie dauerhaft und glaubwürdig pflegen?'],
    'Hogyan lehetne az ügyfelek, partnerek vagy követők visszajelzéseit digitális bizonyítékká alakítani?': ['How could feedback from clients, partners or followers be turned into digital evidence?','Wie lassen sich Rückmeldungen von Kunden, Partnern oder Followern in digitale Nachweise verwandeln?'],
    'Mi lenne az a hálózati hatás, ami miatt a márka idővel magától is erősödik?': ['What network effect could make the brand strengthen itself over time?','Welcher Netzwerkeffekt könnte dazu führen, dass die Marke mit der Zeit aus eigener Kraft stärker wird?'],

    'Mi az a mélyebb történet Ön vagy a cége mögött, amit a piac ma még nem lát?': ['What deeper story behind you or the company is the market not yet seeing?','Welche tiefere Geschichte hinter Ihnen oder Ihrem Unternehmen sieht der Markt heute noch nicht?'],
    'Milyen régi történet, szerep vagy piaci kép tartja vissza ma az előrelépést?': ['Which old story, role or market perception is holding progress back today?','Welche alte Geschichte, Rolle oder Marktvorstellung bremst heute den Fortschritt?'],
    'Mi az a félreértett erősség, amit át kellene fordítani üzleti előnnyé?': ['Which misunderstood strength should be converted into a business advantage?','Welche missverstandene Stärke sollte in einen Geschäftsvorteil übersetzt werden?'],
    'Milyen mintázat ismétlődik újra és újra a cég vagy személyes márka történetében?': ['Which pattern repeats throughout the history of the company or personal brand?','Welches Muster wiederholt sich immer wieder in der Geschichte des Unternehmens oder der Personenmarke?'],
    'Mi az, amit Ön már tud magáról vagy a cégéről, de a digitális világ még nem tud?': ['What do you already know about yourself or the company that the digital world does not yet know?','Was wissen Sie bereits über sich oder Ihr Unternehmen, was die digitale Welt noch nicht weiß?'],
    'Milyen átalakuláson kell átmennie a márkának a következő 6–18 hónapban?': ['What transformation must the brand undergo over the next 6–18 months?','Welche Transformation muss die Marke in den nächsten 6–18 Monaten durchlaufen?'],
    'Mi az a belső igazság, amit nem lehet hamis marketinggel pótolni?': ['What inner truth cannot be replaced by artificial marketing?','Welche innere Wahrheit lässt sich nicht durch künstliches Marketing ersetzen?'],
    'Ha a márka története legendává válna, mi lenne benne a fő üzenet?': ['If the brand story became a legend, what would its central message be?','Wenn die Markengeschichte zur Legende würde – was wäre ihre zentrale Botschaft?'],

    'Mi az a küldetés, amiért a cég vagy személyes márka létezik?': ['What is the mission for which the company or personal brand exists?','Was ist die Mission, für die das Unternehmen oder die Personenmarke existiert?'],
    'Kiért vállal felelősséget a márka?': ['For whom does the brand take responsibility?','Für wen übernimmt die Marke Verantwortung?'],
    'Milyen értékekből nem engedne akkor sem, ha gyorsabb pénzt lehetne keresni máshogy?': ['Which values would you refuse to compromise even if faster money could be made another way?','Bei welchen Werten würden Sie auch dann keine Kompromisse machen, wenn anders schneller Geld zu verdienen wäre?'],
    'Kik ülnek a kerekasztalnál?': ['Who sits at the round table?','Wer sitzt am runden Tisch?'],
    'Ki az, akinek a bizalmát mindenképp meg kell nyerni?': ['Whose trust must be won above all?', 'Wessen Vertrauen muss unbedingt gewonnen werden?'],
    'Milyen döntést kellene a vezetőnek végre meghoznia, hogy a márka tisztábban épülhessen?': ['Which decision does the leader finally need to make so the brand can be built more clearly?','Welche Entscheidung muss die Führungskraft endlich treffen, damit die Marke klarer aufgebaut werden kann?'],
    'Mi az a belső vagy külső konfliktus, amit rendezni kell a hiteles növekedéshez?': ['Which internal or external conflict must be resolved for credible growth?','Welcher interne oder externe Konflikt muss für glaubwürdiges Wachstum gelöst werden?'],
    'Milyen örökséget szeretne hagyni a cég vagy személyes márka maga után?': ['What legacy should the company or personal brand leave behind?','Welches Vermächtnis soll das Unternehmen oder die Personenmarke hinterlassen?'],

    'Milyen tudás vagy tapasztalat van Önben vagy a cégben, amit a piac még nem ért igazán?': ['What knowledge or experience do you or the company have that the market does not yet truly understand?','Welches Wissen oder welche Erfahrung steckt in Ihnen oder im Unternehmen, die der Markt noch nicht wirklich versteht?'],
    'Melyik múltbeli nehézségből, hibából vagy válságból lett később erő?': ['Which past difficulty, mistake or crisis later became a strength?','Welche frühere Schwierigkeit, welcher Fehler oder welche Krise wurde später zu einer Stärke?'],
    'Mi az az árnyék vagy félreérthető rész, amit nem elrejteni, hanem jól keretezni kellene?': ['Which shadow or ambiguous aspect should be framed well rather than hidden?','Welcher Schatten oder missverständliche Aspekt sollte nicht versteckt, sondern gut eingeordnet werden?'],
    'Mi az a fordulópont, amely után már nem ugyanaz a személy, cég vagy márka volt?': ['What turning point changed the person, company or brand fundamentally?','Welcher Wendepunkt hat Person, Unternehmen oder Marke grundlegend verändert?'],
    'Mi az az egy összetevő, ami ma hiányzik ahhoz, hogy a márka teljesebb képet mutasson?': ['What single ingredient is missing today for the brand to present a more complete picture?','Welcher eine Baustein fehlt heute, damit die Marke ein vollständigeres Bild zeigt?'],
    'Milyen régi identitást kell kinőni, hogy a következő szint hiteles legyen?': ['Which old identity must be outgrown for the next level to be credible?','Welche alte Identität muss überwunden werden, damit die nächste Stufe glaubwürdig ist?'],
    'Mi az az igazság, amit a márka már tud, de még nem mer elég tisztán kimondani?': ['What truth does the brand already know but still not state clearly enough?','Welche Wahrheit kennt die Marke bereits, spricht sie aber noch nicht klar genug aus?'],
    'Milyen új formában kellene megjelennie a márkának 6–18 hónap múlva?': ['In what new form should the brand appear 6–18 months from now?','In welcher neuen Form sollte die Marke in 6–18 Monaten auftreten?'],

    'Kinek lesz jobb az élete, munkája vagy döntési helyzete attól, hogy Ön vagy a cége sikeresebb lesz?': ['Whose life, work or decision-making will improve if you or your company become more successful?','Wessen Leben, Arbeit oder Entscheidungssituation verbessert sich, wenn Sie oder Ihr Unternehmen erfolgreicher werden?'],
    'Hol jelenik meg az együttérzés vagy emberi figyelem az üzleti működésben?': ['Where do empathy and human consideration appear in the way the business operates?','Wo zeigen sich Empathie und menschliche Aufmerksamkeit im geschäftlichen Handeln?'],
    'Milyen kárt vagy félreértést kell elkerülni a kommunikációban és növekedésben?': ['What harm or misunderstanding must be avoided in communication and growth?','Welcher Schaden oder welches Missverständnis muss in Kommunikation und Wachstum vermieden werden?'],
    'Mi az az etikai határ, amit a márka soha nem léphet át?': ['What ethical boundary must the brand never cross?','Welche ethische Grenze darf die Marke niemals überschreiten?'],
    'Ha bizalom sérült a múltban, hogyan lehet azt méltósággal helyreállítani?': ['If trust was damaged in the past, how can it be restored with dignity?','Wenn Vertrauen in der Vergangenheit beschädigt wurde – wie kann es würdevoll wiederhergestellt werden?'],
    'Milyen döntés hozna nagyobb tisztaságot és nyugalmat a vezetői működésbe?': ['Which decision would bring greater clarity and calm to leadership?','Welche Entscheidung würde mehr Klarheit und Ruhe in die Führung bringen?'],
    'Milyen felelősséget vállal a márka a következő generáció, közösség vagy iparág felé?': ['What responsibility does the brand assume toward the next generation, community or industry?','Welche Verantwortung übernimmt die Marke gegenüber der nächsten Generation, Gemeinschaft oder Branche?'],
    'Mi az az egyszerű, békés és igaz mondat, amit szeretne, hogy a világ megértsen Önről vagy a cégről?': ['What simple, calm and truthful sentence should the world understand about you or the company?','Welchen einfachen, ruhigen und wahren Satz soll die Welt über Sie oder Ihr Unternehmen verstehen?'],

    'A kérdőív betöltése nem sikerült.': ['The questionnaire could not be loaded.','Der Fragebogen konnte nicht geladen werden.'],
    'Kérjük, frissítse az oldalt. Ha a hiba megmarad, írjon az office@vipach.at címre.': ['Please refresh the page. If the problem persists, contact office@vipach.at.','Bitte laden Sie die Seite neu. Wenn das Problem weiterhin besteht, schreiben Sie an office@vipach.at.'],
    'JavaScript szükséges.': ['JavaScript is required.','JavaScript ist erforderlich.'],
    'A kérdőív interaktív funkciói JavaScriptet igényelnek.': ['The questionnaire’s interactive features require JavaScript.','Die interaktiven Funktionen des Fragebogens benötigen JavaScript.']
  };

  const idx = lang === 'de' ? 1 : 0;
  const normalize = s => String(s || '').replace(/\s+/g, ' ').trim();
  const translateNode = node => {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const p = node.parentElement;
    if (!p || ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA'].includes(p.tagName)) return;
    const key = normalize(node.nodeValue);
    const pair = X[key];
    if (!pair) return;
    const raw = node.nodeValue;
    node.nodeValue = (raw.match(/^\s*/)?.[0] || '') + pair[idx] + (raw.match(/\s*$/)?.[0] || '');
  };
  const run = root => {
    const target = root || document.body;
    if (!target) return;
    if (target.nodeType === Node.TEXT_NODE) return translateNode(target);
    const w = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    const a = [];
    while (w.nextNode()) a.push(w.currentNode);
    a.forEach(translateNode);
  };
  const start = () => {
    run(document.body);
    const o = new MutationObserver(ms => ms.forEach(m => {
      if (m.type === 'characterData') translateNode(m.target);
      m.addedNodes.forEach(n => run(n));
    }));
    o.observe(document.body, {subtree:true, childList:true, characterData:true});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true}); else start();
})();
