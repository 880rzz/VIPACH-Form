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
    const submissionIdField = ensureHidden('submissionId', 'submissionId');
    const sourceField = ensureHidden('formSourceUrl', 'formSourceUrl');
    const clientPageField = ensureHidden('clientPageUrl', 'clientPageUrl');
    const timestampField = ensureHidden('clientSubmissionTimestamp', 'clientSubmissionTimestamp');
    languageField.value = lang;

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
    let submittedAt = 0;
    let responseFallbackTimer = 0;

    const copy = {
      hu: {
        sending: 'KÜLDÉS FOLYAMATBAN...',
        processing: 'A beküldés feldolgozása akár 1–2 percig is eltarthat. Kérjük, ne zárja be és ne frissítse az oldalt.',
        error: 'A beküldés technikai hibába ütközött. A válaszai a megnyitott lapon maradtak. Ne frissítse a lapot, hanem próbálja meg újra a beküldést.',
        button: 'AUDIT ELINDÍTÁSA'
      },
      en: {
        sending: 'SUBMITTING...',
        processing: 'Processing your submission may take up to 1–2 minutes. Please do not close or refresh this page.',
        error: 'A technical error occurred while submitting the form. Your answers are still in this open tab. Please try submitting again without refreshing.',
        button: 'START AUDIT'
      },
      de: {
        sending: 'ÜBERMITTLUNG LÄUFT...',
        processing: 'Die Verarbeitung Ihrer Übermittlung kann bis zu 1–2 Minuten dauern. Bitte schließen oder aktualisieren Sie diese Seite nicht.',
        error: 'Beim Absenden ist ein technischer Fehler aufgetreten. Ihre Antworten stehen noch im geöffneten Tab. Bitte senden Sie erneut, ohne die Seite neu zu laden.',
        button: 'AUDIT STARTEN'
      }
    }[lang];

    let submissionNotice = document.getElementById('vipachSubmissionNotice');
    if (!submissionNotice) {
      submissionNotice = document.createElement('div');
      submissionNotice.id = 'vipachSubmissionNotice';
      submissionNotice.setAttribute('role', 'status');
      submissionNotice.setAttribute('aria-live', 'polite');
      submissionNotice.hidden = true;
      submissionNotice.className = 'vipach-submission-notice';
      if (submitButton?.parentElement) submitButton.parentElement.insertAdjacentElement('beforebegin', submissionNotice);
      else form.appendChild(submissionNotice);
    }

    if (!document.getElementById('vipach-submission-notice-style')) {
      const noticeStyle = document.createElement('style');
      noticeStyle.id = 'vipach-submission-notice-style';
      noticeStyle.textContent = `
        .vipach-submission-notice {
          margin: 18px 0 14px;
          padding: 14px 16px;
          border: 1px solid rgba(176,138,60,.34);
          border-radius: 12px;
          background: rgba(176,138,60,.09);
          color: var(--ink, #17283D);
          font-size: .92rem;
          line-height: 1.55;
        }
        .vipach-submission-notice[hidden] { display: none !important; }
      `;
      document.head.appendChild(noticeStyle);
    }

    const showProcessingNotice = () => {
      submissionNotice.textContent = copy.processing;
      submissionNotice.hidden = false;
    };
    const hideProcessingNotice = () => {
      submissionNotice.hidden = true;
      submissionNotice.textContent = '';
    };

    const clearAlert = () => {
      if (!formAlert) return;
      formAlert.textContent = '';
      formAlert.classList.remove('show');
    };

    const showError = message => {
      hideProcessingNotice();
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
      window.clearTimeout(responseFallbackTimer);
    };

    const redirectSuccess = candidateUrl => {
      if (submissionSettled) return;
      settle();
      let destination = successUrl;
      try {
        if (candidateUrl) {
          const candidate = new URL(candidateUrl, location.origin);
          if (candidate.origin === location.origin && candidate.pathname.startsWith(`/${lang}/success/`)) destination = candidate.toString();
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

    transportFrame.addEventListener('load', () => {
      if (!submissionArmed || submissionSettled || !submittedAt) return;
      if (Date.now() - submittedAt < 250) return;

      try {
        const href = transportFrame.contentWindow?.location?.href || '';
        if (href && href !== 'about:blank') {
          const candidate = new URL(href, location.origin);
          if (candidate.origin === location.origin && candidate.pathname.startsWith(`/${lang}/success/`)) {
            redirectSuccess(candidate.toString());
            return;
          }
        }
      } catch (_) {}

      window.clearTimeout(responseFallbackTimer);
      responseFallbackTimer = window.setTimeout(() => {
        if (!submissionArmed || submissionSettled) return;
        redirectSuccess(successUrl);
      }, 1200);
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
      hideProcessingNotice();

      activeSubmissionId = createSubmissionId();
      submissionIdField.value = activeSubmissionId;
      const sourcePage = location.origin + location.pathname;
      sourceField.value = sourcePage;
      clientPageField.value = sourcePage;
      timestampField.value = new Date().toISOString();
      languageField.value = lang;
      if (next) next.value = successUrl;

      submissionSettled = false;
      submissionArmed = true;
      submittedAt = Date.now();
      window.clearTimeout(responseFallbackTimer);

      if (submitButton) {
        if (!submitButton.dataset.originalText) submitButton.dataset.originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = copy.sending;
      }
      showProcessingNotice();

      window.setTimeout(() => {
        if (!event.defaultPrevented) return;
        submissionArmed = false;
        submissionSettled = false;
        submittedAt = 0;
        activeSubmissionId = '';
        hideProcessingNotice();
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = submitButton.dataset.originalText || copy.button;
        }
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
    document.documentElement.dataset.submissionTransport = 'iframe-response-load-fallback-v7';
    document.documentElement.dataset.submissionTransportVersion = '7';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
