(() => {
  'use strict';

  const supported = ['hu','en','de'];
  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];

  if (!supported.includes(lang)) {
    try {
      lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase();
    } catch (_) {
      lang = 'hu';
    }
  }
  if (!supported.includes(lang)) lang = 'hu';

  const init = () => {
    const form = document.getElementById('assessmentForm');
    if (!form) return;

    const submitButton = document.getElementById('submitButton') || form.querySelector('button[type="submit"], input[type="submit"]');
    const formAlert = document.getElementById('formAlert');
    const AUTOSAVE_KEY = 'vipach_entity_audit_draft_v35';

    let hidden = form.querySelector('input[name="page_language"]');
    if (!hidden) {
      hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = 'page_language';
      form.appendChild(hidden);
    }
    hidden.value = lang;

    let submissionIdField = form.querySelector('input[name="submissionId"]');
    if (!submissionIdField) {
      submissionIdField = document.createElement('input');
      submissionIdField.type = 'hidden';
      submissionIdField.name = 'submissionId';
      submissionIdField.id = 'submissionId';
      form.appendChild(submissionIdField);
    }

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
    if (preferred && !preferred.value && supported.includes(lang)) preferred.value = lang;

    /* Mobile layout guard. */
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
     * The POST response stays inside a hidden iframe. The top-level VIPACH page
     * only redirects after receiving an explicit VIPACH_FORM_RESULT success
     * message whose submissionId matches this exact submission attempt.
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

    let activeSubmissionId = '';
    let submissionArmed = false;
    let submissionSettled = false;
    let submissionTimeoutTimer = 0;

    const copy = {
      hu: {
        sending: 'KÜLDÉS FOLYAMATBAN...',
        timeout: 'A szerver nem küldött vissza igazolt választ időben. Az űrlap helyi mentése megmaradt. Kérjük, ellenőrizze a kapcsolatot, majd próbálja újra.',
        error: 'A beküldés technikai hibába ütközött. Az űrlap helyi mentése megmaradt; kérjük, próbálja újra.',
        button: 'AUDIT ELINDÍTÁSA'
      },
      en: {
        sending: 'SUBMITTING...',
        timeout: 'The server did not return a verified response in time. Your local draft is still saved. Please check your connection and try again.',
        error: 'A technical error occurred while submitting the form. Your local draft is still saved; please try again.',
        button: 'START AUDIT'
      },
      de: {
        sending: 'ÜBERMITTLUNG LÄUFT...',
        timeout: 'Der Server hat nicht rechtzeitig eine bestätigte Antwort gesendet. Ihre lokale Zwischenspeicherung bleibt erhalten. Bitte prüfen Sie die Verbindung und versuchen Sie es erneut.',
        error: 'Beim Absenden ist ein technischer Fehler aufgetreten. Ihre lokale Zwischenspeicherung bleibt erhalten; bitte versuchen Sie es erneut.',
        button: 'AUDIT STARTEN'
      }
    }[lang];

    const showSubmissionError = message => {
      if (formAlert) {
        formAlert.textContent = message;
        formAlert.classList.add('show');
        formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitButton.dataset.originalText || copy.button;
      }
    };

    const clearSubmissionAlert = () => {
      if (!formAlert) return;
      formAlert.textContent = '';
      formAlert.classList.remove('show');
    };

    const createSubmissionId = () => {
      try {
        if (crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
      } catch (_) {}
      const random = Math.random().toString(36).slice(2);
      return `vipach-${Date.now().toString(36)}-${random}`;
    };

    const settleSubmission = () => {
      submissionSettled = true;
      submissionArmed = false;
      window.clearTimeout(submissionTimeoutTimer);
    };

    const redirectToVerifiedSuccess = messageSuccessUrl => {
      if (submissionSettled) return;
      settleSubmission();
      try { localStorage.removeItem(AUTOSAVE_KEY); } catch (_) {}

      let destination = successUrl;
      try {
        if (messageSuccessUrl) {
          const candidate = new URL(messageSuccessUrl, location.origin);
          if (candidate.origin === location.origin && candidate.pathname.startsWith(`/${lang}/success/`)) {
            destination = candidate.toString();
          }
        }
      } catch (_) {}

      window.location.replace(destination);
    };

    const isTrustedAppsScriptOrigin = origin => {
      /*
       * Apps Script HtmlService runs in a sandboxed iframe. Safari/WebKit may
       * expose that sender as the opaque origin "null" instead of a Google host.
       * We allow that sandbox case only after the message type and the one-time
       * cryptographically random submissionId have both matched below.
       */
      if (origin === 'null') return true;
      if (!origin) return false;
      try {
        const url = new URL(origin);
        if (url.protocol !== 'https:') return false;
        return (
          url.hostname === 'script.google.com' ||
          url.hostname === 'script.googleusercontent.com' ||
          url.hostname.endsWith('.script.googleusercontent.com') ||
          url.hostname.endsWith('.googleusercontent.com')
        );
      } catch (_) {
        return false;
      }
    };

    window.addEventListener('message', event => {
      if (!submissionArmed || submissionSettled) return;

      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type !== 'VIPACH_FORM_RESULT') return;
      if (!activeSubmissionId || String(data.submissionId || '') !== activeSubmissionId) return;
      if (!isTrustedAppsScriptOrigin(event.origin)) return;

      if (data.status === 'success') {
        redirectToVerifiedSuccess(data.successUrl || '');
        return;
      }

      if (data.status === 'error') {
        settleSubmission();
        showSubmissionError(String(data.message || copy.error));
      }
    });

    /* Required-field navigation. */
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

    form.addEventListener('pointerdown', event => {
      if (event.target instanceof Element && event.target.closest('button[type="submit"], input[type="submit"]')) {
        resetNavigationCycle();
      }
    }, true);

    form.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey && event.target instanceof Element && event.target.tagName !== 'TEXTAREA') {
        resetNavigationCycle();
      }
    }, true);

    form.addEventListener('invalid', event => {
      if (event.target instanceof HTMLElement) navigateToInvalid(event.target);
    }, true);

    const clearValidHighlight = event => {
      const field = event.target;
      if (!(field instanceof HTMLElement) || typeof field.checkValidity !== 'function') return;
      if (!field.checkValidity()) return;
      getVisualTarget(field).classList.remove('vipach-invalid-target');
    };
    form.addEventListener('input', clearValidHighlight);
    form.addEventListener('change', clearValidHighlight);

    /*
     * A submit event means native constraint validation has passed. We generate
     * an unguessable ID before the default POST occurs, then wait for the backend
     * to echo that exact ID in its postMessage response.
     */
    form.addEventListener('submit', event => {
      resetNavigationCycle();
      clearSubmissionAlert();

      activeSubmissionId = createSubmissionId();
      submissionIdField.value = activeSubmissionId;
      submissionSettled = false;
      submissionArmed = true;
      window.clearTimeout(submissionTimeoutTimer);

      if (submitButton) {
        if (!submitButton.dataset.originalText) submitButton.dataset.originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = copy.sending;
      }

      window.setTimeout(() => {
        if (event.defaultPrevented) {
          submissionArmed = false;
          submissionSettled = false;
          activeSubmissionId = '';
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = submitButton.dataset.originalText || copy.button;
          }
          return;
        }

        submissionTimeoutTimer = window.setTimeout(() => {
          if (!submissionArmed || submissionSettled) return;
          settleSubmission();
          showSubmissionError(copy.timeout);
        }, 30000);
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
    document.documentElement.dataset.submissionTransport = 'iframe-verified-postmessage';
    document.documentElement.dataset.submissionTransportVersion = '3';
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once:true });
  } else {
    init();
  }
})();
