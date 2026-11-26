/* Form analytics: optional, disabled on each load, with in-flow withdrawal. */
(() => {
  'use strict';

  const id = 'G-QKLWTP62ZJ';
  const disable = 'ga-disable-' + id;
  const cookiePrefix = 'vipach_form';
  window[disable] = true;

  const copy = {
    hu: {
      title: 'Opcionális látogatottságmérés',
      description: 'A Google Analytics csak az Ön engedélyével indul. Az űrlap engedély nélkül is használható. Döntése erre az oldalmegnyitásra szól.',
      allow: 'Engedélyezem', decline: 'Nem kérem', withdraw: 'Hozzájárulás visszavonása',
      enabled: 'A látogatottságmérés be van kapcsolva.', disabled: 'A látogatottságmérés ki van kapcsolva.'
    },
    en: {
      title: 'Optional website analytics',
      description: 'Google Analytics only loads if you allow it. You can use the form without analytics. Your choice applies to this page view.',
      allow: 'Allow analytics', decline: 'No thanks', withdraw: 'Withdraw consent',
      enabled: 'Website analytics is on.', disabled: 'Website analytics is off.'
    },
    de: {
      title: 'Optionale Besuchermessung',
      description: 'Google Analytics lädt erst nach Ihrer Zustimmung. Das Formular funktioniert auch ohne Besuchermessung. Ihre Wahl gilt für diesen Seitenaufruf.',
      allow: 'Erlauben', decline: 'Ablehnen', withdraw: 'Einwilligung widerrufen',
      enabled: 'Die Besuchermessung ist aktiv.', disabled: 'Die Besuchermessung ist deaktiviert.'
    }
  }[document.documentElement.lang.toLowerCase().split('-')[0]];

  let loaded = false;
  let enabled = false;

  function start() {
    enabled = true;
    window[disable] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };

    let referrer = '';
    try {
      if (document.referrer) {
        const url = new URL(document.referrer);
        referrer = url.origin + url.pathname;
      }
    } catch (_) {}

    window.gtag('js', new Date());
    window.gtag('config', id, {
      page_location: location.origin + location.pathname,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: location.hostname,
      cookie_prefix: cookiePrefix,
      cookie_path: '/'
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }

  function stop() {
    window[disable] = true;
    if (!enabled) return;
    enabled = false;
    // Clear only this form's Analytics cookies, not drafts or other sites' cookies.
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (!/^vipach_form_ga(?:_[A-Za-z0-9_]+)?$/.test(name)) continue;
        const expiry = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
        document.cookie = expiry;
        document.cookie = expiry + '; Domain=' + location.hostname;
      }
    } catch (_) {}
  }

  function mount() {
    const box = document.getElementById('vipach-analytics-consent');
    if (!copy || !box || box.childElementCount) return;

    const heading = document.createElement('h2');
    heading.id = 'vipach-analytics-heading';
    heading.textContent = copy.title;
    box.setAttribute('aria-labelledby', heading.id);
    const description = document.createElement('p');
    description.textContent = copy.description;

    const actions = document.createElement('div');
    actions.className = 'vipach-analytics-actions';
    const allow = document.createElement('button');
    allow.type = 'button';
    allow.textContent = copy.allow;
    const deny = document.createElement('button');
    deny.type = 'button';
    deny.textContent = copy.decline;
    const state = document.createElement('p');
    state.setAttribute('role', 'status');
    state.className = 'vipach-analytics-status';

    function renderChoice() {
      deny.textContent = enabled ? copy.withdraw : copy.decline;
      state.textContent = enabled ? copy.enabled : copy.disabled;
    }
    allow.addEventListener('click', () => { start(); renderChoice(); });
    deny.addEventListener('click', () => { stop(); renderChoice(); });
    actions.append(allow, deny);
    box.append(heading, description, actions, state);
    box.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
