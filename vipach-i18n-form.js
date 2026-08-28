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
        const url = new URL(`/${lang}/success/`, location.origin);
        url.searchParams.set('lang', lang);
        next.value = url.toString();
      } catch (_) {}
    }

    const preferred = document.getElementById('preferredLanguage');
    if (preferred && !preferred.value && ['hu','en','de'].includes(lang)) preferred.value = lang;

    /*
     * Required-field navigation.
     * Native constraint validation prevents the submit event from firing when a
     * required field is missing, therefore the invalid event is handled in the
     * capture phase. Only the first invalid control is navigated to per attempt.
     */
    let navigationLocked = false;
    let highlightTimer = 0;

    const resetNavigationCycle = () => {
      navigationLocked = false;
      window.clearTimeout(highlightTimer);
    };

    const openAncestorDetails = field => {
      let current = field.parentElement;
      while (current && current !== form) {
        if (current.tagName === 'DETAILS') current.open = true;
        current = current.parentElement;
      }
    };

    const getVisualTarget = field =>
      field.closest('.form-group, .acknowledgement-panel, .checkbox-item, .radio-item') || field;

    const navigateToInvalid = field => {
      if (!(field instanceof HTMLElement) || navigationLocked) return;
      navigationLocked = true;

      openAncestorDetails(field);
      const target = getVisualTarget(field);
      target.classList.add('vipach-invalid-target');

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'center',
            inline: 'nearest'
          });

          try { field.focus({ preventScroll: true }); }
          catch (_) { try { field.focus(); } catch (_) {} }

          highlightTimer = window.setTimeout(() => {
            target.classList.remove('vipach-invalid-target');
          }, 2200);
        });
      });
    };

    // Reset before mouse/touch submission so each attempt can navigate anew.
    form.addEventListener('pointerdown', event => {
      if (event.target instanceof Element && event.target.closest('button[type="submit"], input[type="submit"]')) {
        resetNavigationCycle();
      }
    }, true);

    // Keyboard submission (Enter) follows the same behaviour.
    form.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey && event.target instanceof Element && event.target.tagName !== 'TEXTAREA') {
        resetNavigationCycle();
      }
    }, true);

    // Browser-native required/type/pattern validation reaches this before submit.
    form.addEventListener('invalid', event => {
      if (event.target instanceof HTMLElement) navigateToInvalid(event.target);
    }, true);

    // Remove the visual error state as soon as the field becomes valid.
    const clearValidHighlight = event => {
      const field = event.target;
      if (!(field instanceof HTMLElement) || typeof field.checkValidity !== 'function') return;
      if (!field.checkValidity()) return;
      getVisualTarget(field).classList.remove('vipach-invalid-target');
    };
    form.addEventListener('input', clearValidHighlight);
    form.addEventListener('change', clearValidHighlight);

    // A submit event means native constraint validation has passed.
    form.addEventListener('submit', () => {
      resetNavigationCycle();
    }, true);

    if (!document.getElementById('vipach-required-navigation-style')) {
      const style = document.createElement('style');
      style.id = 'vipach-required-navigation-style';
      style.textContent = `
        .vipach-invalid-target {
          outline: 2px solid var(--error, #C0392B);
          outline-offset: 4px;
          border-radius: var(--radius-sm, 12px);
          box-shadow: 0 0 0 5px rgba(192, 57, 43, 0.09);
          transition: outline-color .2s ease, box-shadow .2s ease;
          scroll-margin-block: 110px;
        }
        @media (prefers-reduced-motion: reduce) {
          .vipach-invalid-target { transition: none; }
        }
      `;
      document.head.appendChild(style);
    }

    document.documentElement.dataset.requiredFieldNavigation = 'true';
    document.documentElement.dataset.requiredFieldNavigationVersion = '1';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();
