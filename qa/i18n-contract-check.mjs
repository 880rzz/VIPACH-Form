import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const fail = (message) => { console.error('FAIL:', message); process.exitCode = 1; };
const pass = (message) => console.log('PASS:', message);

const form = read('index-google-workspace-final.html');
const build = read('build/build-form.mjs');
const keyed = read('vipach-i18n-keyed.js');
const fields = read('vipach-i18n-fields.js');
const fieldsTail = read('vipach-i18n-fields-tail.js');
const formI18n = read('vipach-i18n-form.js');
const dynamicI18n = read('vipach-i18n-dynamic.js');

const requiredScripts = [
  'vipach-i18n-keyed.js', 'vipach-i18n-fields.js', 'vipach-i18n-extra.js',
  'vipach-i18n-legal.js', 'vipach-i18n.js', 'vipach-i18n-form.js', 'vipach-i18n-dynamic.js'
];
for (const script of requiredScripts) {
  build.includes(`'${script}'`) ? pass(`production build includes ${script}`) : fail(`production build missing ${script}`);
}
build.includes("read('vipach-i18n-fields-tail.js')")
  ? pass('field-ID tail module is bundled into production field asset')
  : fail('field-ID tail module is not bundled into production field asset');

const endpoint = 'https://script.google.com/macros/s/AKfycbzBg2mqGap0S3vJpyEeHx_awSHYsCBMY_elTMq0HOlTJ7yOypdpuAfny88H0r3YaV1ILg/exec';
form.includes(`action="${endpoint}"`) ? pass('Google Apps Script endpoint unchanged') : fail('Google Apps Script endpoint changed or missing');

const requiredNames = [
  'name','email','contactPhone','preferredLanguage','auditFocus','ownerFullName',
  'companyName','companyWebsite','communicationPreference','referralSource','additionalComments',
  'billingName','billingContact','billingEmail','billingCountry','billingAddress','billingTaxNumber',
  'billingEuVatId','purchaseOrderNumber','billingReference','agreeDataProcessing','agreeResearch','agreeEmail',
  'agreeConfidentiality','agreeTerms','agreeConsultingTerms','agreeCommercialTerms'
];
for (const name of requiredNames) {
  new RegExp(`name=["']${name}["']`).test(form) ? pass(`field contract: ${name}`) : fail(`missing field contract: ${name}`);
}

for (const language of ['hu','en','de']) {
  keyed.includes(`${language}:`) ? pass(`keyed dictionary contains ${language}`) : fail(`keyed dictionary missing ${language}`);
  fields.includes(`${language}:`) ? pass(`field-ID dictionary contains ${language}`) : fail(`field-ID dictionary missing ${language}`);
  fieldsTail.includes(`${language}:`) ? pass(`field-ID tail dictionary contains ${language}`) : fail(`field-ID tail dictionary missing ${language}`);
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
  'shell.kicker','shell.hero.title','shell.hero.intro','shell.explainer.title',
  'shell.diagnosis.title','shell.diagnosis.body','shell.deliverables.title',
  'shell.form.status','shell.form.howTo','shell.form.basic'
];
for (const key of requiredShellKeys) {
  keyed.includes(`'${key}'`) ? pass(`keyed shell contract: ${key}`) : fail(`missing keyed shell contract: ${key}`);
}

const requiredSectionKeys = [
  'section.a','section.a1','section.a2','section.a3','section.a4',
  'section.b','section.b1','section.b2','section.b3','section.b4',
  'section.c','section.c1','section.c2','section.c3','section.c4','section.c5',
  'section.c6','section.c7','section.c8','section.c9','section.c10','section.c11',
  'section.d','section.e'
];
for (const key of requiredSectionKeys) {
  keyed.includes(`'${key}'`) ? pass(`keyed section contract: ${key}`) : fail(`missing keyed section contract: ${key}`);
}

const requiredOptionKeys = [
  'option.lang.hu','option.lang.en','option.lang.de','option.lang.multi',
  'option.focus.owner','option.focus.company','option.focus.ai','option.focus.reputation','option.focus.export','option.focus.succession',
  'option.research.basic','option.research.deep','option.research.strategic',
  'option.communication.email','option.communication.phone','option.communication.video','option.communication.message',
  'option.referral.google','option.referral.ai','option.referral.linkedin','option.referral.referral','option.referral.event','option.referral.other'
];
for (const key of requiredOptionKeys) {
  keyed.includes(`'${key}'`) ? pass(`keyed option contract: ${key}`) : fail(`missing keyed option contract: ${key}`);
}

keyed.includes('bindKeyedText') ? pass('generic keyed text/option binder enabled') : fail('generic keyed text/option binder missing');
keyed.includes("dataset.i18nKeyedVersion = '4'") ? pass('keyed i18n schema version 4 enabled') : fail('keyed i18n schema version is below 4');
keyed.includes('.value =') ? fail('keyed translator must not mutate backend option values') : pass('keyed translator leaves backend option values untouched');

const requiredFieldIds = [
  'ownerOneSentence','ownerCompanyRelation','ownerOriginStory','ownerEducation','ownerCareerMilestones','ownerAwards',
  'ownerPressLinks','ownerOldNames','ownerCurrentExpertise','ownerWebsites','ownerSocialProfiles','ownerAiResult',
  'ownerReputationRisks','ownerPublicProof','ownerFuturePosition','ownerTargetMarkets','ownerDesiredAiAnswer','ownerContentCapacity',
  'companyOneSentence','companyStakeholders','companyHistory','companyMilestones','companyOldFootprint','companyPastIssues',
  'companyProducts','companyCustomers','companyMarkets','companyProofAssets','brandPressLinks','companyOnlineProfiles','companyAiResult',
  'companyFutureMarkets','companyFuturePositioning','companySuccession','companyDesiredAiAnswer','knownSources','privateContext',
  'aiMisunderstandings','entityConfusions','sensitiveTopics','decisionMakers','availableResources','successDefinition'
];
for (const id of requiredFieldIds) {
  fields.includes(`${id}:`) ? pass(`field-ID keyed contract: ${id}`) : fail(`missing field-ID keyed contract: ${id}`);
}

const requiredTailIds = [
  'contactName','contactEmail','contactPhone','preferredLanguage','ownerFullName','ownerRole','ownerBaseCountry','ownerLanguages',
  'companyName','legalName','companyWebsite','companyBase','communicationPreference','referralSource','additionalComments',
  'consent_1','consent_2','consent_3','consent_4','consent_5','billingName','billingContact','billingEmail','billingCountry',
  'billingAddress','billingTaxNumber','billingEuVatId','purchaseOrderNumber','billingReference','terms_acknowledgement','commercial_acknowledgement'
];
for (const id of requiredTailIds) {
  fieldsTail.includes(`${id}:`) ? pass(`field-ID tail contract: ${id}`) : fail(`missing field-ID tail contract: ${id}`);
}

for (const source of [fields, fieldsTail]) {
  source.includes('.value =') ? fail('field-ID translator must not mutate backend field values') : pass('field-ID translator leaves backend values untouched');
}

formI18n.includes('page_language') ? pass('page_language submission metadata enabled') : fail('page_language metadata missing');
formI18n.includes("searchParams.set('lang', lang)") ? pass('return URL preserves language') : fail('return URL language preservation missing');

if (!process.exitCode) console.log('\nVIPACH multilingual contract QA passed.');
