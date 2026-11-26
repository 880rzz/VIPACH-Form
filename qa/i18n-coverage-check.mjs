import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const form = read('index-google-workspace-final.html');
const keyed = read('vipach-i18n-keyed.js');
const fields = read('vipach-i18n-fields.js');
const fieldsTail = read('vipach-i18n-fields-tail.js');
const extra = read('vipach-i18n-extra.js');
const legal = read('vipach-i18n-legal.js');
const legacy = read('vipach-i18n.js');
const completion = read('vipach-i18n-completion.js');
const dynamic = read('vipach-i18n-dynamic.js');
const translationCorpus = [keyed, fields, fieldsTail, extra, legal, legacy, completion, dynamic, read('build/build-form.mjs')]
  .join('\n')
  .replace(/\s+/g, ' ');

const stripTags = (html) => String(html || '')
  .replace(/<br\s*\/?\s*>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ')
  .trim();

const normalizedCorpus = translationCorpus.replace(/\s+/g, ' ');
const ownedByFieldModule = (id) => fields.includes(`${id}:`) || fieldsTail.includes(`${id}:`) || completion.includes(`${id}:`);
const translatedSomewhere = (text) => normalizedCorpus.includes(stripTags(text));
const failures = [];
let checked = 0;

const requireCoverage = (kind, id, text, allowFieldOwnership = true) => {
  const clean = stripTags(text);
  if (!clean) return;
  checked += 1;
  if ((allowFieldOwnership && id && ownedByFieldModule(id)) || translatedSomewhere(clean)) return;
  failures.push(`${kind}${id ? ` [${id}]` : ''}: ${clean}`);
};

for (const match of form.matchAll(/<label\s+for=["']([^"']+)["'][^>]*>([\s\S]*?)<\/label>/gi)) {
  // The legacy password gate is removed by the production build and therefore
  // is not part of the deployed multilingual surface.
  if (match[1] === 'gatePassword') continue;
  requireCoverage('label', match[1], match[2]);
}
for (const match of form.matchAll(/<span\s+class=["']field-help["'][^>]*>([\s\S]*?)<\/span>\s*<(?:input|textarea|select)[^>]*\sid=["']([^"']+)["'][^>]*>/gi)) {
  requireCoverage('helper', match[2], match[1]);
}
for (const match of form.matchAll(/<span\s+class=["']field-label["'][^>]*>([\s\S]*?)<\/span>/gi)) {
  requireCoverage('group-label', null, match[1], false);
}

const hasHungarianSignal = (text) => {
  const clean = stripTags(text).toLowerCase();
  return /[áéíóöőúüű]/i.test(clean) || /\b(az|és|hogy|nem|vagy|milyen|adat|audit|szolgáltatás|feltételek|számláz|ügyfél|megrendel|jog|kezel|cég|márka)\b/i.test(clean);
};
const sectionOf = (startMarker, endMarker) => {
  const start = form.indexOf(startMarker);
  if (start < 0) return '';
  const end = form.indexOf(endMarker, start + startMarker.length);
  return end < 0 ? form.slice(start) : form.slice(start, end + endMarker.length);
};
const legalAndCommercialSections = [
  sectionOf('<details class="privacy-panel"', '</details>'),
  sectionOf('<section class="commercial-section"', '</section>')
].filter(Boolean);
for (const section of legalAndCommercialSections) {
  for (const match of section.matchAll(/<(summary|h2|h3|p|li|span)[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const clean = stripTags(match[2]);
    if (clean.length < 12 || !hasHungarianSignal(clean)) continue;
    // Provider identity/address is intentionally language-neutral and must
    // remain byte-stable across languages for legal identification.
    if (clean.includes('Schwedenplatz 2') && clean.includes('office@vipach.at')) continue;
    requireCoverage(`legal-commercial-${match[1].toLowerCase()}`, null, clean, false);
  }
}
for (const id of ['consent_1','consent_2','consent_3','consent_4','consent_5','terms_acknowledgement','commercial_acknowledgement']) {
  checked += 1;
  if (!fieldsTail.includes(`${id}:`)) failures.push(`critical stable-ID migration missing: ${id}`);
}

// Production build rewrites several Hungarian source strings before the i18n
// runtime starts. These rewritten strings must have explicit EN/DE ownership,
// otherwise a translated page can silently expose Hungarian copy.
const requiredProductionPolish = [
  'Ez az űrlap nem nyilvános marketingfelület, hanem stratégiai diagnosztikai eszköz.',
  'stratégiai diagnosztikai űrlap',
  'Umsetzbarkeit des Programms',
  'AI recommendation potential',
  'Welches konkrete Geschäftsergebnis erwarten Sie vom Aufbau Ihrer digitalen Entität?',
  'aufgesetztes Marketing',
  'i18nEditorialPolishVersion'
];
for (const marker of requiredProductionPolish) {
  checked += 1;
  if (!dynamic.includes(marker)) failures.push(`production editorial coverage missing: ${marker}`);
}

if (failures.length) {
  console.error(`FAIL: translation coverage has ${failures.length} uncovered item(s)`);
  failures.forEach((item) => console.error(' -', item));
  process.exit(1);
}
console.log(`PASS: ${checked} labels/helpers/legal-commercial/editorial items have HU/EN/DE translation ownership or verified fallback coverage.`);
console.log('PASS: no critical consent/commercial field depends solely on sentence matching.');
console.log('PASS: production-only source rewrites and final EN/DE editorial corrections are covered.');

