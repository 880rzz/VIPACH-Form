import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const runtime = fs.readFileSync('dist/vipach-i18n-form.js', 'utf8');
const retired = /^vipach_entity_audit_draft(?:_|$)/;
const query = 'SYNTHETIC_PRIVATE_QUERY_MARKER';
const fragment = 'SYNTHETIC_PRIVATE_FRAGMENT_MARKER';
const privateText = 'SYNTHETIC_PRIVATE_FORM_CONTEXT';
const seedKey = 'vipach_entity_audit_draft_v35';
const seedValue = JSON.stringify({ fields: { name: 'SYNTHETIC_OLD_NAME', privateContext: 'SYNTHETIC_OLD_CONTEXT' } });
for (const route of ['','hu/','en/','de/']) {
  const target = 'https://form.vipach.at/' + route;
  const lang = route.startsWith('de') ? 'de' : route.startsWith('en') ? 'en' : 'hu';
  const vc = new VirtualConsole();
  const errors = [];
  vc.on('jsdomError', err => errors.push(err));
  const dom = new JSDOM(fs.readFileSync('dist/' + route + 'index.html', 'utf8'), {
    url: target + '?token=' + query + '&lang=' + lang + '#' + fragment,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: vc
  });
  try {
    const { window } = dom;
    const { document, localStorage, sessionStorage } = window;
    const { setItem, getItem } = window.Storage.prototype;
    for (const storage of [localStorage, sessionStorage]) {
      setItem.call(storage, seedKey, seedValue);
      setItem.call(storage, 'vipach_entity_audit_draft_v17', seedValue);
      setItem.call(storage, 'unrelated_preference', 'keep');
    }
    setItem.call(localStorage, 'vipach_form_language_v1', lang);
    window.Storage.prototype.setItem = function (name, value) {
      throw new Error('Application wrote to browser storage: ' + name);
    };
    window.Storage.prototype.getItem = function (name) {
      assert.ok(!retired.test(name), 'Never read a legacy draft payload');
      return getItem.call(this, name);
    };
    window.HTMLElement.prototype.scrollIntoView = () => {};
    window.matchMedia = () => ({ matches: true });
    window.CSS = { escape: value => value };
    window.fetch = () => assert.fail('No live network is allowed');
    window.XMLHttpRequest.prototype.send = () => assert.fail('No live network is allowed');

    assert.equal(document.querySelectorAll('#assessmentForm [required]').length, 9);
    assert.match(document.querySelector('meta[name="robots"]').content, /^noindex, nofollow/);
    const form = document.getElementById('assessmentForm');
    assert.equal(form.getAttribute('autocomplete'), 'off');
    assert.match(form.getAttribute('action'), /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/);
    assert.ok(!document.getElementById('passwordGate'));
    assert.ok(!document.getElementById('clearDraftButton'));
    assert.equal(document.querySelector('[data-entry-copy="accessnotice"]').textContent.trim().length > 20, true);
    const inline = [...document.scripts].find(el => el.textContent.includes('const purgeRetiredDrafts')).textContent;
    window.eval(inline);
    window.eval(runtime);
    if (document.readyState === 'loading') {
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
    }

    const source = document.getElementById('formSourceUrl');
    const clientPage = document.getElementById('clientPageUrl');
    const name = document.getElementById('contactName');
    const privateContext = document.getElementById('privateContext');
    const formattedAnswers = document.getElementById('formattedAnswers');
    assert.equal(source.value, target);
    assert.equal(clientPage.value, target);
    assert.equal(document.getElementById('nextUrl').value, 'https://form.vipach.at/' + lang + '/success/?lang=' + lang);
    assert.equal(name.value, '');
    assert.equal(privateContext.value, '');
    for (const storage of [localStorage, sessionStorage]) {
      assert.ok(!Object.keys(storage).some(key => retired.test(key)));
      assert.equal(storage.getItem('unrelated_preference'), 'keep');
    }
    assert.equal(localStorage.getItem('vipach_form_language_v1'), lang);

    // A synthetic rerun of an older cached tab must not reintroduce a draft.
    setItem.call(localStorage, seedKey, seedValue);
    window.dispatchEvent(new window.StorageEvent('storage', { key: seedKey, newValue: seedValue }));
    assert.equal(getItem.call(localStorage, seedKey), null);

    name.value = 'SYNTHETIC_UNSUBMITTED_NAME';
    privateContext.value = privateText;
    for (const field of [name, privateContext]) {
      field.dispatchEvent(new window.Event('input', { bubbles: true }));
      field.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
    window.dispatchEvent(new window.Event('pagehide'));
    window.dispatchEvent(new window.Event('beforeunload'));
    document.dispatchEvent(new window.Event('visibilitychange'));
    await new Promise(resolve => setImmediate(resolve));
    for (const storage of [localStorage, sessionStorage]) {
      assert.ok(!Object.keys(storage).some(key => retired.test(key)));
      assert.ok(!Object.values(storage).some(value => [privateText, query, fragment].some(text => value.includes(text))));
    }

    // Only run submit listeners, never native form navigation, and inspect
    // the outgoing data shape. Earlier form validation remains unchanged.
    form.addEventListener('submit', event => event.preventDefault(), { capture: true, once: true });
    form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    assert.equal(source.value, target);
    assert.equal(clientPage.value, target);
    assert.ok(formattedAnswers.value.includes('Forrásoldal: ' + target + '\n'));
    assert.ok(formattedAnswers.value.includes(privateText), 'Private context is still included only when submitting');
    for (const [, value] of new window.FormData(form).entries()) {
      assert.ok(!String(value).includes(query) && !String(value).includes(fragment));
    }
    assert.equal(document.getElementById('nextUrl').value, target + '?sent=1');

    // Reset clears live values and stays off through subsequent lifecycle events.
    setItem.call(localStorage, seedKey, seedValue);
    document.getElementById('resetButton').click();
    assert.equal(name.value, '');
    assert.equal(privateContext.value, '');
    assert.equal(formattedAnswers.value, '');
    assert.equal(getItem.call(localStorage, seedKey), null);
    assert.ok(document.getElementById('formResetStatus').textContent);
    window.dispatchEvent(new window.Event('pagehide'));
    window.dispatchEvent(new window.Event('beforeunload'));
    assert.ok(!Object.keys(localStorage).some(key => retired.test(key)));
    assert.deepEqual(errors, []);
  } finally {
    dom.window.close();
  }
  console.log('PASS: no draft reads or writes; old drafts purged; no query/fragment in payload; form unchanged — /' + route);
}
