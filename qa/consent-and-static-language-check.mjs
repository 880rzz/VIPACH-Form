import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const source = fs.readFileSync('dist/analytics-consent.js', 'utf8');
const disabled = 'ga-disable-G-QKLWTP62ZJ';
const analyticsNetwork = /googletagmanager\.com|google-analytics\.com|doubleclick\.net|vipach-analytics-consent|vipach-analytics-actions/i;
const cookieNames = ['vipach_form_ga', 'vipach_form_ga_QKLWTP62ZJ'];
assert.doesNotMatch(source, analyticsNetwork);
assert.doesNotMatch(source,/\b(fetch|sendBeacon|XMLHttpRequest|createElement|dataLayer|localStorage|sessionStorage)\b/);

const robots = doc => [...doc.querySelectorAll('meta[name]')]
  .filter(el => /noindex|nofollow|nosnippet/i.test(el.content))
  .map(el => [el.name, el.content]);
let baseline;
for (const lang of ['hu','en','de']) {
  const dom = new JSDOM(fs.readFileSync('dist/' + lang + '/index.html', 'utf8'), {
    url: 'https://form.vipach.at/' + lang + '/',
    runScripts: 'outside-only'
  });
  try {
    const { window } = dom;
    const { document } = window;
    const form = document.getElementById('assessmentForm');
    assert.ok(form);
    assert.doesNotMatch(document.documentElement.outerHTML, analyticsNetwork);
    assert.equal(document.documentElement.lang, lang === 'de' ? 'de-AT' : lang);
    assert.equal(document.querySelector('meta[name="robots"]').content, 'noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate');
    if (lang === 'hu') baseline = robots(document);
    else assert.deepEqual(robots(document), baseline);

    const heading = document.querySelector('h1').textContent;
    const nameLabel = form.querySelector('label[for="contactName"]').textContent;
    const headings = { hu: /Digitális Entitásépítési Audit/, en: /Digital Entit/i, de: /Audit digitaler Entitäten/ };
    const nameLabels = { hu: /neve/, en: /name/i, de: /Name/ };
    assert.match(heading, headings[lang], lang);
    assert.match(nameLabel, nameLabels[lang], lang);
    if (lang !== 'hu') {
      assert.match(document.querySelector('meta[name="description"]').content, lang === 'en' ? /strategic|digital/i : /strategisch|digital/i);
      assert.equal(document.querySelector('meta[property="og:title"]').content, document.title);
      assert.equal(document.querySelector('meta[name="twitter:title"]').content, document.title);
      assert.ok(!document.querySelector('#vipachLanguageSwitcher'));
      const walker = document.createTreeWalker(document.querySelector('main'), window.NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script,style,noscript,textarea')) continue;
        assert.doesNotMatch(node.textContent, /[őű]/i, lang + ': untranslated static display text');
      }
      assert.doesNotMatch(document.querySelector('.progress-shell').getAttribute('aria-label'), /Űrlap/i);
    }

    assert.ok(document.querySelector('script[src$="analytics-consent.js?v=20261127-privacy"]'));
    assert.match(document.querySelector('[data-entry-copy="analyticsnotice"]').textContent, {
      hu:/nem használ Google Analytics/, en:/does not use Google Analytics/, de:/weder Google Analytics/
    }[lang]);
    for (const marker of cookieNames) {
      document.cookie = marker + '=host; Path=/; Secure';
      document.cookie = marker + '=domain; Path=/; Secure; Domain=form.vipach.at';
    }
    document.cookie = cookieNames[0] + '=keep_parent; Path=/; Secure; Domain=vipach.at';
    document.cookie = '_ga=keep_this_cookie; Path=/; Secure';
    document.cookie = 'vipach_form_other=keep_form_functionality; Path=/; Secure';
    window.eval(source);
    assert.equal(window[disabled], true);
    assert.equal(window.dataLayer, undefined);
    assert.doesNotMatch(document.cookie, /=(?:host|domain)(?:;|$)/);
    assert.match(document.cookie, /vipach_form_ga=keep_parent/);
    assert.match(document.cookie, /_ga=keep_this_cookie/);
    assert.match(document.cookie, /vipach_form_other=keep_form_functionality/);
  } finally {
    dom.window.close();
  }
}
const compiledCss = fs.readFileSync('dist/vipach-c-level.css', 'utf8');
assert.doesNotMatch(compiledCss, analyticsNetwork);
const rootPage = fs.readFileSync('dist/index.html','utf8');
assert.doesNotMatch(rootPage, analyticsNetwork);
assert.ok(rootPage.includes('src="./analytics-consent.js?v=20261127-privacy"'), 'neutral entry also busts the former tag URL');
for (const f of fs.readdirSync('dist').filter(f=>f.endsWith('.js'))) {
  assert.doesNotMatch(fs.readFileSync('dist/'+f,'utf8'), analyticsNetwork, 'no analytics loader in '+f);
}
for (const lang of ['hu','en','de']) for (const kind of ['privacy','success']) {
  const auxiliary = fs.readFileSync(lang + '/' + kind + '/index.html','utf8');
  assert.match(auxiliary, /analytics-consent\.js\?v=20261127-privacy/);
  assert.doesNotMatch(auxiliary, analyticsNetwork);
  assert.match(auxiliary, new RegExp('href="/' + lang + '/"'));
  if (kind === 'privacy') assert.doesNotMatch(auxiliary,/G-QKLWTP62ZJ|Consent applies to the current page view|aktuellen Seitenaufruf|aktuális oldalmegnyitás/);
}
for (const url of ['https://vipach.at/','https://business.vipach.at/','http://form.vipach.at/']) {
  const {window}=new JSDOM('', {url,runScripts:'outside-only'});
  try {
    Object.defineProperty(window.document,'cookie',{get(){throw new Error('read outside the Form host');},set(){throw new Error('write outside the Form host');}});
    window.eval(source);
    assert.equal(window[disabled],undefined);
  } finally { window.close(); }
}
console.log('PASS: static HU/EN/DE delivery, unchanged noindex, no tracker or banner, narrowly scoped expiry, and versioned privacy/confirmation routes.');
