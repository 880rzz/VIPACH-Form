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
    const successUrl = (() => {
      try {
        const url = new URL(`/${lang}/success/`, location.origin);
        url.searchParams.set('lang', lang);
        return url.toString();
      } catch (_) {
        return `/${lang}/success/?lang=${encodeURIComponent(lang)}`;
      }
    })();

    if (next) next.value = successUrl;

    const preferred = document.getElementById('preferredLanguage');
    if (preferred && !preferred.value && ['hu','en','de'].includes(lang)) preferred.value = lang;

    /*
     * Mobile layout guard.
     * .utility-status has a desktop flex-basis of 220px. When .utility-actions
     * switches to flex-direction:column on phones, that basis becomes vertical
     * space and creates the large empty area above the submit buttons.
     */
    if (!document.getElementById('vipach-mobile-submit-layout-fix')) {
      const layoutStyle = document.createElement('style');
      layoutStyle.id = 'vipach-mobile-submit-layout-fix';
      layoutStyle.textContent = `
        @media (max-width: 520px) {
          .utility-panel {
            margin-bottom: 14px !important;
          }
          .utility-actions {
            gap: 10px !important;
          }
          .utility-actions .utility-status {
            flex: 0 0 auto !important;
            width: 100%;
            min-height: 0 !important;
            margin: 0;
          }
          .utility-panel + .button-group {
            margin-top: 18px !important;
          }
        }
      `;
      document.head.appendChild(layoutStyle);
    }

    /*
     * Apps Script response isolation.
     * The Google Apps Script endpoint may return or redirect through a Google
     * hosted page. On mobile Safari that response must never replace the form's
     * top-level page. Submit into a hidden iframe, then move the top-level page
     * to the first-party VIPACH success page after the response completes.
     */
    const frameName = 'vipachSubmissionTransport';
    let transportFrame = document.querySelector(`iframe[name="${frameName}"]`);
    if (!transportFrame) {
      transportFrame = document.createElement('iframe');
      transportFrame.name = frameName;
      transportFrame.title = 'VIPACH submission transport';
      transportFrame.hidden = true;
      transportFrame.setAttribute('aria-hidden', 'true');
      transportFrame.tabIndex = -1;
      document.body.appendChild(transportFrame);
    }
    form.target = frameName;

    let submissionArmed = false;
    let submissionStartedAt = 0;
    let submissionFallbackTimer = 0;
    let submissionRedirected = false;

    const redirectToSuccess = () => {
      if (submissionRedirected) return;
      submissionRedirected = true;
      submissionArmed = false;
      window.clearTimeout(submissionFallbackTimer);
      try { localStorage.removeItem('vipach_entity_audit_draft_v35'); } catch (_) {}
      window.location.replace(successUrl);
    };

    transportFrame.addEventListener('load', () => {
      if (!submissionArmed || submissionRedirected) return;
      // Ignore any initial about:blank load and only react to a real POST cycle.
      if (Date.now() - submissionStartedAt < 350) return;
      window.setTimeout(redirectToSuccess, 120);
    });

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

    // A submit event means native constraint validation has passed. Arm the
    // background transport before the browser performs its default POST action.
    form.addEventListener('submit', event => {
      resetNavigationCycle();
      submissionRedirected = false;
      submissionArmed = true;
      submissionStartedAt = Date.now();
      window.clearTimeout(submissionFallbackTimer);

      // If a later validation handler cancels this submit, disarm after event
      // propagation so a stale transport load cannot trigger a false redirect.
      window.setTimeout(() => {
        if (event.defaultPrevented) {
          submissionArmed = false;
          return;
        }

        // Network fallback: keep the user on the first-party site even if a
        // Google-hosted response never emits a reliable iframe load event.
        submissionFallbackTimer = window.setTimeout(redirectToSuccess, 15000);
      }, 0);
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
    document.documentElement.dataset.mobileSubmitLayoutFix = 'true';
    document.documentElement.dataset.submissionTransport = 'iframe-first-party-success';
    document.documentElement.dataset.submissionTransportVersion = '1';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();
