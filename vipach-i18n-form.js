(() => {
  'use strict';
  const supported = ['hu','en','de'];
  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];
  if (!supported.includes(lang)) {
    try { lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase(); } catch (_) { lang = 'hu'; }
  }
  if (!supported.includes(lang)) lang = 'hu';

  const init = () => {
    const form = document.getElementById('assessmentForm');
    if (!form) return;

    let hidden = form.querySelector('input[name="page_language"]');
    if (!hidden) {
      hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = 'page_language';
      form.appendChild(hidden);
    }
    hidden.value = lang;

    const next = document.getElementById('nextUrl') || form.querySelector('input[name="_next"]');
    if (next) {
      try {
        const url = new URL(next.value || location.origin + '/');
        if (lang === 'hu') url.searchParams.delete('lang');
        else url.searchParams.set('lang', lang);
        next.value = url.toString();
      } catch (_) {}
    }

    const preferred = document.getElementById('preferredLanguage');
    if (preferred && !preferred.value && ['hu','en','de'].includes(lang)) preferred.value = lang;
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();
