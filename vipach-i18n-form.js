(() => {
  'use strict';

  const supported = ['hu', 'en', 'de'];
  const params = new URLSearchParams(location.search);
  let lang = (params.get('lang') || '').toLowerCase().split('-')[0];
  if (!supported.includes(lang)) {
    try { lang = (localStorage.getItem('vipach_form_language_v1') || 'hu').toLowerCase(); }
    catch (_) { lang = 'hu'; }
  }
  if (!supported.includes(lang)) lang = 'hu';

  const init = () => {
    const form = document.getElementById('assessmentForm');
    if (!form) return;

    const submitButton = document.getElementById('submitButton') || form.querySelector('button[type="submit"], input[type="submit"]');
    const formAlert = document.getElementById('formAlert');
    const AUTOSAVE_KEY = 'vipach_entity_audit_draft_v35';

    const ensureHidden = (name, id) => {
      let field = form.querySelector(`input[name="${name}"]`);
      if (!field) {
        field = document.createElement('input');
        field.type = 'hidden';
        field.name = name;
        if (id) field.id = id;
        form.appendChild(field);
      }
      return field;
    };

    const languageField = ensureHidden('page_language');
    languageField.value = lang;
    const submissionIdField = ensureHidden('submissionId', 'submissionId');
    const sourceField = ensureHidden('formSourceUrl', 'formSourceUrl');
    const clientPageField = ensureHidden('clientPageUrl', 'clientPageUrl');
    const timestampField = ensureHidden('clientSubmissionTimestamp', 'clientSubmissionTimestamp');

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
    if (preferred && !preferred.value) preferred.value = lang;

    if (!document.getElementById('vipach-mobile-submit-layout-fix')) {
      const layoutStyle = document.createElement('style');
      layoutStyle.id = 'vipach-mobile-submit-layout-fix';
      layoutStyle.textContent = `
        @media (max-width: 520px) {
          .utility-panel { margin-bottom: 14px !important; }
          .utility-actions { gap: 10px !important; }
          .utility-actions .utility-status {
            flex: 0 0 auto !important;
            width: 100%;
            min-height: 0 !important;
            margin: 0;
          }
          .utility-panel + .button-group { margin-top: 18px !important; }
        }
      `;
      document.head.appendChild(layoutStyle);
    }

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
        timeout: 'A szerver nem küldött vissza igazolt választ időben. Az űrlap helyi mentése megmaradt. Kérjük, próbálja újra.',
        error: 'A beküldés technikai hibába ütközött. Az űrlap helyi mentése megmaradt; kérjük, próbálja újra.',
        button: 'AUDIT ELINDÍTÁSA'
      },
      en: {
        sending: 'SUBMITTING...',
        timeout: 'The server did not return a verified response in time. Your local draft is still saved. Please try again.',
        error: 'A technical error occurred while submitting the form. Your local draft is still saved; please try again.',
        button: 'START AUDIT'
      },
      de: {
        sending: 'ÜBERMITTLUNG LÄUFT...',
        timeout: 'Der Server hat nicht rechtzeitig eine bestätigte Antwort gesendet. Ihre lokale Zwischenspeicherung bleibt erhalten. Bitte versuchen Sie es erneut.',
        error: 'Beim Absenden ist ein technischer Fehler aufgetreten. Ihre lokale Zwischenspeicherung bleibt erhalten; bitte versuchen Sie es erneut.',
        button: 'AUDIT STARTEN'
      }
    }[lang];

    const clearAlert = () => {
      if (!formAlert) return;
      formAlert.textContent = '';
      formAlert.classList.remove('show');
    };

    const showError = message => {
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

    const createSubmissionId = () => {
      try {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
      } catch (_) {}
      return `vipach-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
    };

    const settle = () => {
      submissionSettled = true;
      submissionArmed = false;
      window.clearTimeout(submissionTimeoutTimer);
    };

    const redirectSuccess = candidateUrl => {
      if (submissionSettled) return;
      settle();
      try { localStorage.removeItem(AUTOSAVE_KEY); } catch (_) {}
      let destination = successUrl;
      try {
        if (candidateUrl) {
          const candidate = new URL(candidateUrl, location.origin);
          if (candidate.origin === location.origin && candidate.pathname.startsWith(`/${lang}/success/`)) {
            destination = candidate.toString();
          }
        }
      } catch (_) {}
      window.location.replace(destination);
    };

    const normalizeMessageData = raw => {
      if (raw && typeof raw === 'object') return raw;
      if (typeof raw === 'string') {
        try {
          const parsed = JSON.parse(raw);
          return parsed && typeof parsed === 'object' ? parsed : null;
        } catch (_) { return null; }
      }
      return null;
    };

    /*
     * Google Apps Script responses can traverse multiple sandbox/wrapper frames.
     * The sender origin may therefore vary between browsers. Authentication is
     * tied to the one-time unpredictable submissionId generated immediately
     * before this exact POST. Messages without that exact nonce are ignored.
     */
    window.addEventListener('message', event => {
      if (!submissionArmed || submissionSettled) return;
      const data = normalizeMessageData(event.data);
      if (!data || data.type !== 'VIPACH_FORM_RESULT') return;
      if (!activeSubmissionId || String(data.submissionId || '') !== activeSubmissionId) return;
      if (data.status === 'success') {
        redirectSuccess(data.successUrl || '');
      } else if (data.status === 'error') {
        settle();
        showError(String(data.message || copy.error));
      }
    });

    /* Legacy backend: accept only an actual same-origin success destination. */
    transportFrame.addEventListener('load', () => {
      if (!submissionArmed || submissionSettled) return;
      try {
        const href = transportFrame.contentWindow?.location?.href || '';
        if (!href || href === 'about:blank') return;
        const candidate = new URL(href, location.origin);
        if (candidate.origin !== location.origin) return;
        if (!candidate.pathname.startsWith(`/${lang}/success/`)) return;
        redirectSuccess(candidate.toString());
      } catch (_) {
        // Expected while the response remains on a Google origin.
      }
    });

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
    const visualTarget = field => field.closest('.form-group, .acknowledgement-panel, .checkbox-item, .radio-item') || field;
    const navigateToInvalid = field => {
      if (!(field instanceof HTMLElement) || navigationLocked) return;
      navigationLocked = true;
      openAncestorDetails(field);
      const target = visualTarget(field);
      target.classList.add('vipach-invalid-target');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center', inline: 'nearest' });
        try { field.focus({ preventScroll: true }); } catch (_) { try { field.focus(); } catch (_) {} }
        highlightTimer = window.setTimeout(() => target.classList.remove('vipach-invalid-target'), 2200);
      }));
    };

    form.addEventListener('pointerdown', event => {
      if (event.target instanceof Element && event.target.closest('button[type="submit"], input[type="submit"]')) resetNavigationCycle();
    }, true);
    form.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey && event.target instanceof Element && event.target.tagName !== 'TEXTAREA') resetNavigationCycle();
    }, true);
    form.addEventListener('invalid', event => {
      if (event.target instanceof HTMLElement) navigateToInvalid(event.target);
    }, true);
    const clearValidHighlight = event => {
      const field = event.target;
      if (!(field instanceof HTMLElement) || typeof field.checkValidity !== 'function' || !field.checkValidity()) return;
      visualTarget(field).classList.remove('vipach-invalid-target');
    };
    form.addEventListener('input', clearValidHighlight);
    form.addEventListener('change', clearValidHighlight);

    form.addEventListener('submit', event => {
      resetNavigationCycle();
      clearAlert();

      activeSubmissionId = createSubmissionId();
      submissionIdField.value = activeSubmissionId;
      sourceField.value = location.href;
      clientPageField.value = location.href;
      timestampField.value = new Date().toISOString();
      languageField.value = lang;
      if (next) next.value = successUrl;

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
          settle();
          showError(copy.timeout);
        }, 45000);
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
          box-shadow: 0 0 0 5px rgba(192,57,43,.09);
          scroll-margin-block: 110px;
        }
      `;
      document.head.appendChild(style);
    }

    document.documentElement.dataset.requiredFieldNavigation = 'true';
    document.documentElement.dataset.requiredFieldNavigationVersion = '1';
    document.documentElement.dataset.mobileSubmitLayoutFix = 'true';
    document.documentElement.dataset.submissionTransport = 'iframe-nonce-verified-v5';
    document.documentElement.dataset.submissionTransportVersion = '5';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
