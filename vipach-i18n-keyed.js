(() => {
  'use strict';

  const SUPPORTED = ['hu', 'en', 'de'];
  const STORAGE_KEY = 'vipach_form_language_v1';
  const requested = (new URLSearchParams(location.search).get('lang') || '').toLowerCase().split('-')[0];
  let lang = SUPPORTED.includes(requested) ? requested : null;
  if (!lang) {
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase().split('-')[0];
      if (SUPPORTED.includes(saved)) lang = saved;
    } catch (_) {}
  }
  if (!lang) lang = 'hu';

  const messages = {
    'meta.title': {
      hu: 'VIPACH for Business | Stratégiai diagnózis és Digitális Entitás Audit',
      en: 'VIPACH for Business | Strategic Diagnosis and Digital Entity Audit',
      de: 'VIPACH for Business | Strategische Diagnose und Digital Entity Audit'
    },
    'form.contact.name.label': { hu: 'Kapcsolattartó teljes neve', en: 'Full name of contact person', de: 'Vollständiger Name der Kontaktperson' },
    'form.contact.email.label': { hu: 'E-mail-cím', en: 'Email address', de: 'E-Mail-Adresse' },
    'form.contact.phone.label': { hu: 'Telefonszám', en: 'Phone number', de: 'Telefonnummer' },
    'form.preferredLanguage.label': { hu: 'Elemzés preferált nyelve', en: 'Preferred language of the analysis', de: 'Bevorzugte Sprache der Analyse' },
    'form.owner.fullName.label': { hu: 'Tulajdonos / ügyvezető / személyes márka neve', en: 'Owner / managing director / personal brand name', de: 'Name des Eigentümers / Geschäftsführers / der Personenmarke' },
    'form.owner.role.label': { hu: 'Jelenlegi fő szerep vagy pozíció', en: 'Current primary role or position', de: 'Aktuelle Hauptrolle oder Position' },
    'form.owner.base.label': { hu: 'Földrajzi bázis', en: 'Geographic base', de: 'Geografischer Standort' },
    'form.owner.languages.label': { hu: 'Beszélt nyelvek', en: 'Languages spoken', de: 'Gesprochene Sprachen' },
    'form.company.name.label': { hu: 'Cég vagy márka neve', en: 'Company or brand name', de: 'Unternehmens- oder Markenname' },
    'form.company.legalName.label': { hu: 'Jogi név és cégforma', en: 'Legal name and company form', de: 'Rechtlicher Name und Rechtsform' },
    'form.company.website.label': { hu: 'Fő weboldal', en: 'Primary website', de: 'Hauptwebsite' },
    'form.company.base.label': { hu: 'Székhely, telephelyek, működési országok', en: 'Head office, locations and operating countries', de: 'Sitz, Standorte und Tätigkeitsländer' },
    'form.communication.label': { hu: 'Preferált kommunikációs csatorna', en: 'Preferred communication channel', de: 'Bevorzugter Kommunikationskanal' },
    'form.referral.label': { hu: 'Honnan találta meg a szolgáltatást?', en: 'How did you find the service?', de: 'Wie haben Sie den Service gefunden?' },
    'form.billing.name.label': { hu: 'Számlázási név', en: 'Billing name', de: 'Rechnungsname' },
    'form.billing.contact.label': { hu: 'Számlázási kapcsolattartó', en: 'Billing contact', de: 'Ansprechpartner für Rechnungen' },
    'form.billing.email.label': { hu: 'Számlázási e-mail-cím', en: 'Billing email address', de: 'E-Mail-Adresse für Rechnungen' },
    'form.billing.country.label': { hu: 'Számlázási ország', en: 'Billing country', de: 'Rechnungsland' },
    'form.billing.address.label': { hu: 'Számlázási cím', en: 'Billing address', de: 'Rechnungsadresse' },
    'form.billing.tax.label': { hu: 'Belföldi adószám / adóazonosító', en: 'Domestic tax number / tax identifier', de: 'Inländische Steuernummer / Steuer-ID' },
    'form.billing.vat.label': { hu: 'EU-s adószám / közösségi adószám', en: 'EU VAT ID', de: 'EU-Umsatzsteuer-ID' },
    'form.billing.po.label': { hu: 'Megrendelésszám / PO szám', en: 'Purchase order / PO number', de: 'Bestellnummer / PO-Nummer' },
    'form.billing.reference.label': { hu: 'Számlán feltüntetendő referencia', en: 'Reference to appear on the invoice', de: 'Referenz auf der Rechnung' },
    'button.clearDraft': { hu: 'HELYI MENTÉS TÖRLÉSE', en: 'CLEAR LOCAL DRAFT', de: 'LOKALEN ENTWURF LÖSCHEN' },
    'button.reset': { hu: 'ŰRLAP TÖRLÉSE', en: 'RESET FORM', de: 'FORMULAR ZURÜCKSETZEN' },
    'button.submit': { hu: 'AUDIT ELINDÍTÁSA', en: 'START AUDIT', de: 'AUDIT STARTEN' }
  };

  const bindings = {
    contactName: 'form.contact.name.label',
    contactEmail: 'form.contact.email.label',
    contactPhone: 'form.contact.phone.label',
    preferredLanguage: 'form.preferredLanguage.label',
    ownerFullName: 'form.owner.fullName.label',
    ownerRole: 'form.owner.role.label',
    ownerBaseCountry: 'form.owner.base.label',
    ownerLanguages: 'form.owner.languages.label',
    companyName: 'form.company.name.label',
    legalName: 'form.company.legalName.label',
    companyWebsite: 'form.company.website.label',
    companyBase: 'form.company.base.label',
    communicationPreference: 'form.communication.label',
    referralSource: 'form.referral.label',
    billingName: 'form.billing.name.label',
    billingContact: 'form.billing.contact.label',
    billingEmail: 'form.billing.email.label',
    billingCountry: 'form.billing.country.label',
    billingAddress: 'form.billing.address.label',
    billingTaxNumber: 'form.billing.tax.label',
    billingEuVatId: 'form.billing.vat.label',
    purchaseOrderNumber: 'form.billing.po.label',
    billingReference: 'form.billing.reference.label'
  };

  const buttonBindings = {
    clearDraftButton: 'button.clearDraft',
    resetButton: 'button.reset',
    submitButton: 'button.submit'
  };

  const get = (key, locale = lang) => messages[key]?.[locale] || messages[key]?.hu || key;

  const bindLabel = (fieldId, key) => {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.dataset.i18nKey = key;
    const label = document.querySelector(`label[for="${CSS.escape(fieldId)}"]`);
    if (!label) return;
    label.dataset.i18nKey = key;
    const required = label.querySelector('.required');
    const text = get(key);
    if (required) {
      Array.from(label.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) node.nodeValue = '';
      });
      label.insertBefore(document.createTextNode(text + ' '), required);
    } else {
      label.textContent = text;
    }
  };

  const apply = () => {
    document.documentElement.lang = lang;
    document.title = get('meta.title');
    Object.entries(bindings).forEach(([id, key]) => bindLabel(id, key));
    Object.entries(buttonBindings).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.dataset.i18nKey = key;
      if (!el.disabled) el.textContent = get(key);
    });
    document.documentElement.dataset.i18nKeyed = 'true';
    document.documentElement.dataset.i18nKeyedVersion = '1';
  };

  window.VIPACH_I18N_KEYS = Object.freeze({
    language: lang,
    get,
    messages,
    apply
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
})();