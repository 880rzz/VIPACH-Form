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
const translationCorpus = [keyed, fields, fieldsTail, extra, legal, legacy]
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
const ownedByFieldModule = (id) => fields.includes(`${id}:`) || fieldsTail.includes(`${id}:`);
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

// Every explicit form label must either be owned by stable field-ID i18n or
// have a verified EN/DE compatibility translation in the remaining corpus.
for (const match of form.matchAll(/<label\s+for=["']([^"']+)["'][^>]*>([\s\S]*?)<\/label>/gi)) {
  requireCoverage('label', match[1], match[2]);
}

// Associate helper copy with the next form control. This captures all normal
// question helpers, including the optional C4-C11 strategic test suite.
for (const match of form.matchAll(/<span\s+class=["']field-help["'][^>]*>([\s\S]*?)<\/span>\s*<(?:input|textarea|select)[^>]*\sid=["']([^"']+)["'][^>]*>/gi)) {
  requireCoverage('helper', match[2], match[1]);
}

// Group labels (checkbox/radio questions) do not always have a single control
// id, so they must be covered by keyed or compatibility translation copy.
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
    requireCoverage(`legal-commercial-${match[1].toLowerCase()}`, null, clean, false);
  }
}

// Critical consent/commercial contracts must be stable-ID owned, not merely
// dependent on Hungarian sentence matching.
for (const id of [
  'consent_1','consent_2','consent_3','consent_4','consent_5',
  'terms_acknowledgement','commercial_acknowledgement'
]) {
  checked += 1;
  if (!fieldsTail.includes(`${id}:`)) failures.push(`critical stable-ID migration missing: ${id}`);
}

if (failures.length) {
  console.error(`FAIL: translation coverage has ${failures.length} uncovered item(s)`);
  failures.slice(0, 80).forEach((item) => console.error(' -', item));
  if (failures.length > 80) console.error(` - ... ${failures.length - 80} more`);
  process.exit(1);
}

console.log(`PASS: ${checked} labels/helpers/legal-commercial items have HU/EN/DE translation ownership or verified fallback coverage.`);
console.log('PASS: no critical consent/commercial field depends solely on sentence matching.');
