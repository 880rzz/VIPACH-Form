import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const source = fs.readFileSync('dist/analytics-consent.js', 'utf8');
const disabled = 'ga-disable-G-QKLWTP62ZJ';
const tag = 'script[src*="googletagmanager.com"]';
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
    const box = document.getElementById('vipach-analytics-consent');
    assert.ok(form && box?.hidden);
    assert.equal(form.nextElementSibling, box);
    assert.ok(!form.contains(box));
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

    assert.equal(document.querySelectorAll(tag).length, 0);
    window.eval(source);
    if (document.readyState === 'loading') {
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
    }
    const [allow, deny] = box.querySelectorAll('button');
    const [allowText, denyText, withdrawText] = {
      hu: ['Engedélyezem','Nem kérem','Hozzájárulás visszavonása'],
      en: ['Allow analytics','No thanks','Withdraw consent'],
      de: ['Erlauben','Ablehnen','Einwilligung widerrufen']
    }[lang];
    assert.equal(box.hidden, false);
    assert.equal(allow.type, 'button');
    assert.equal(deny.type, 'button');
    assert.equal(allow.textContent, allowText);
    assert.equal(deny.textContent, denyText);
    assert.equal(window[disabled], true);
    assert.equal(document.querySelectorAll(tag).length, 0);
    deny.click();
    assert.equal(window[disabled], true);
    assert.equal(document.querySelectorAll(tag).length, 0);
    allow.click();
    assert.equal(window[disabled], false);
    assert.equal(document.querySelectorAll(tag).length, 1);
    assert.equal(deny.textContent, withdrawText);
    const config = Array.from(window.dataLayer[1])[2];
    assert.equal(config.cookie_domain, 'form.vipach.at');
    assert.equal(config.cookie_prefix, 'vipach_form');
    assert.equal(config.page_location, 'https://form.vipach.at/' + lang + '/');
    window.document.cookie = 'vipach_form_ga=offline_test; Path=/; Secure';
    window.document.cookie = '_ga=keep_this_cookie; Path=/; Secure';
    deny.click();
    assert.equal(window[disabled], true);
    assert.equal(deny.textContent, denyText);
    assert.doesNotMatch(document.cookie, /vipach_form_ga/);
    assert.match(document.cookie, /_ga=keep_this_cookie/);
    assert.ok(box.isConnected && !box.hidden);
    assert.equal(document.querySelectorAll(tag).length, 1);
  } finally {
    dom.window.close();
  }
}
console.log('PASS: static HU/EN/DE delivery, unchanged noindex, explicit equal analytics controls and offline withdrawal.');
