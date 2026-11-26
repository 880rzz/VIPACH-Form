import assert from 'node:assert/strict';
import { JSDOM, VirtualConsole } from 'jsdom';

// Only trusted, local, display-only translation modules are run. Neither the
// document scripts nor external assets, forms, trackers or runtime state run
// in this offline DOM. Keep production's existing dynamic translation for
// subsequently rendered validation and progress messages.
const translationFiles = [
  'vipach-i18n-keyed.js', 'vipach-i18n-fields.js', 'vipach-i18n-extra.js',
  'vipach-i18n-legal.js', 'vipach-i18n.js', 'vipach-i18n-dynamic.js'
];

const contract = (document) => {
  const forms = [...document.forms];
  const attributes = (el, names) => names.map((name) => el.getAttribute(name));
  return {
    forms: forms.map(form => ({
      attributes: attributes(form, ['id','action','method','target','novalidate','accept-charset','autocomplete']),
      fields: [...form.querySelectorAll('input,select,textarea,button')].map(el => ({
        tag: el.tagName,
        attributes: attributes(el, [
          'id','name','type','value','required','checked','disabled','readonly','multiple',
          'pattern','min','max','minlength','maxlength','accept','autocomplete','inputmode','form'
        ]),
        storedValue: el.value,
        options: el.tagName === 'SELECT'
          ? [...el.options].map(o => [o.value, o.selected, o.disabled])
          : null
      })),
      labels: [...form.querySelectorAll('label')].map(el => el.htmlFor),
      details: [...form.querySelectorAll('details')].map(el => [el.id, el.open])
    })),
    scripts: [...document.scripts].map(el => [el.getAttribute('src'), el.textContent]),
    robots: [...document.querySelectorAll('meta[name]')]
      .filter(el => /noindex|nofollow|nosnippet/i.test(el.content))
      .map(el => [el.name, el.content])
  };
};

export async function localizeFormHtml(html, lang, readAsset) {
  if (lang === 'hu') return html;
  assert.ok(lang === 'en' || lang === 'de', 'Unexpected form language');
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(html, {
    url: 'https://form.vipach.at/' + lang + '/?lang=' + lang,
    runScripts: 'outside-only',
    virtualConsole: vc
  });
  const { window } = dom;
  const { document } = window;
  const before = contract(document);
  try {
    // The translation scripts only pass identifiers from the authored field
    // dictionaries to CSS.escape; reject anything outside that simple alphabet.
    window.CSS = {
      escape(value) {
        assert.match(value, /^[a-zA-Z_][a-zA-Z0-9_-]*$/);
        return value;
      }
    };
    for (const file of translationFiles) window.eval(readAsset(file));
    if (document.readyState === 'loading') {
      await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
    }
    // Allow synchronous DOMContentLoaded handlers and observer microtasks to settle.
    await new Promise(resolve => setImmediate(resolve));
    if (errors.length) throw new AggregateError(errors, lang + ': offline translation failed');

    // These runtime-generated elements are deliberately rebuilt in-browser so
    // that their handlers are attached to only one language switcher.
    for (const id of ['vipachLanguageSwitcher','vipach-language-style','vipach-typography-guard']) {
      document.getElementById(id)?.remove();
    }
    for (const name of document.documentElement.getAttributeNames()) {
      if (/^data-(?:i18n|typography-guard|llm-deep-research-consent)/.test(name)) {
        document.documentElement.removeAttribute(name);
      }
    }

    document.documentElement.lang = lang === 'de' ? 'de-AT' : lang;
    const description = document.querySelector('meta[name="description"]').content;
    for (const [selector, value] of Object.entries({
      'meta[property="og:title"]': document.title,
      'meta[name="twitter:title"]': document.title,
      'meta[property="og:description"]': description,
      'meta[name="twitter:description"]': description
    })) document.querySelector(selector)?.setAttribute('content', value);

    assert.deepEqual(contract(document), before, lang + ': translation changed the submission/robots contract');
    const out = dom.serialize();
    assert.match(document.querySelector('h1').textContent, lang === 'en' ? /Digital Entit/i : /Audit digitaler Entitäten/);
    assert.ok(document.querySelector('#assessmentForm label[for="contactName"]').textContent.includes(lang === 'en' ? 'name' : 'Name'));
    return out;
  } finally {
    window.close();
  }
}
