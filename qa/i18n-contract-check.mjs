import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const fail = (message) => { console.error('FAIL:', message); process.exitCode = 1; };
const pass = (message) => console.log('PASS:', message);

const index = read('index.html');
const form = read('index-google-workspace-final.html');
const keyed = read('vipach-i18n-keyed.js');
const formI18n = read('vipach-i18n-form.js');
const dynamicI18n = read('vipach-i18n-dynamic.js');

const requiredScripts = [
  'vipach-i18n-extra.js',
  'vipach-i18n-legal.js',
  'vipach-i18n.js',
  'vipach-i18n-form.js',
  'vipach-i18n-dynamic.js',
  'vipach-i18n-keyed.js'
];

for (const script of requiredScripts) {
  index.includes(script) ? pass(`bootstrap includes ${script}`) : fail(`bootstrap missing ${script}`);
}

const endpoint = 'https://script.google.com/macros/s/AKfycbzBg2mqGap0S3vJpyEeHx_awSHYsCBMY_elTMq0HOlTJ7yOypdpuAfny88H0r3YaV1ILg/exec';
form.includes(`action="${endpoint}"`) ? pass('Google Apps Script endpoint unchanged') : fail('Google Apps Script endpoint changed or missing');

const requiredNames = [
  'name','email','contactPhone','preferredLanguage','auditFocus','ownerFullName',
  'companyName','companyWebsite','agreeDataProcessing','agreeResearch','agreeEmail',
  'agreeConfidentiality','agreeTerms','agreeConsultingTerms','agreeCommercialTerms'
];
for (const name of requiredNames) {
  new RegExp(`name=["']${name}["']`).test(form) ? pass(`field contract: ${name}`) : fail(`missing field contract: ${name}`);
}

for (const language of ['hu','en','de']) {
  keyed.includes(`${language}:`) ? pass(`keyed dictionary contains ${language}`) : fail(`keyed dictionary missing ${language}`);
}

keyed.includes('data-i18n-key') || keyed.includes('i18nKey') ? pass('stable i18n keys enabled') : fail('stable i18n keys not enabled');
keyed.includes('runtime.autosave.active') && keyed.includes('runtime.validation.focus')
  ? pass('runtime translations centralized in keyed dictionary')
  : fail('runtime keyed messages missing');
keyed.includes('const format =') ? pass('parameterized keyed formatter enabled') : fail('keyed formatter missing');
dynamicI18n.includes('window.VIPACH_I18N_KEYS')
  ? pass('dynamic translator consumes keyed API')
  : fail('dynamic translator is not using keyed API');
dynamicI18n.includes('const exact = new Map(Object.entries')
  ? fail('legacy duplicated EN/DE runtime dictionary still present')
  : pass('duplicated dynamic EN/DE dictionary removed');

const requiredShellKeys = [
  'shell.kicker',
  'shell.hero.title',
  'shell.hero.intro',
  'shell.explainer.title',
  'shell.diagnosis.title',
  'shell.diagnosis.body',
  'shell.deliverables.title',
  'shell.form.status',
  'shell.form.howTo',
  'shell.form.basic'
];
for (const key of requiredShellKeys) {
  keyed.includes(`'${key}'`) ? pass(`keyed shell contract: ${key}`) : fail(`missing keyed shell contract: ${key}`);
}
keyed.includes('bindShellText') ? pass('shell content binder enabled') : fail('shell content binder missing');
keyed.includes("dataset.i18nKeyedVersion = '3'") ? pass('keyed i18n schema version 3 enabled') : fail('keyed i18n schema version is below 3');

formI18n.includes('page_language') ? pass('page_language submission metadata enabled') : fail('page_language metadata missing');
formI18n.includes("searchParams.set('lang', lang)") ? pass('return URL preserves language') : fail('return URL language preservation missing');

if (!process.exitCode) console.log('\nVIPACH multilingual contract QA passed.');
