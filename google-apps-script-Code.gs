/**
 * Digitális Entitás Audit – Google Workspace / Apps Script form backend
 *
 * Mit csinál?
 * 1) Fogadja a HTML form POST beküldését.
 * 2) Archiválja a teljes beküldést Google Sheetbe.
 * 3) Email értesítést küld a Google Business / Workspace email címre.
 * 4) A kitöltőnek a beküldés nyelvén visszaigazoló emailt küld.
 * 5) Sikeres beküldés után a megfelelő HU / EN / DE sikeroldalra irányít.
 */

const CONFIG = {
  RECIPIENT_EMAIL: 'office@vipach.at',
  SPREADSHEET_NAME: 'Digitális Entitás Audit – beküldések',
  SHEET_NAME: 'Beküldések',
  DEFAULT_SUCCESS_URL: 'https://form.vipach.at/hu/success/',

  // Élesítés után átállítható true-ra, ha csak a saját domainről engednéd a beküldést.
  STRICT_SOURCE_CHECK: true,
  ALLOWED_SOURCE_PREFIXES: ['https://form.vipach.at', 'http://form.vipach.at'],
};

function doGet() {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><body style="font-family:Arial,sans-serif;padding:24px">' +
    '<h2>VIPACH for Business stratégiai diagnózis form endpoint aktív.</h2>' +
    '<p>Ez az URL a HTML űrlap beküldési végpontja. A form POST kéréssel küldi ide az adatokat.</p>' +
    '</body></html>'
  );
}

function doPost(e) {
  const now = new Date();
  const payload = parsePayload_(e);

  payload.serverTimestamp = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  payload.serverTimestampIso = now.toISOString();

  try {
    if (payload._honey && String(payload._honey).trim()) {
      return redirectHtml_(successUrlForPayload_(payload));
    }

    validateSource_(payload);

    const sheetUrl = appendToSheet_(payload);

    try {
      sendNotificationEmail_(payload, sheetUrl);
    } catch (mailError) {
      payload.emailSendError = String(mailError && mailError.message ? mailError.message : mailError);
      appendToSheet_(payload, 'Email hibák');
    }

    try {
      sendClientConfirmationEmail_(payload);
    } catch (confirmationError) {
      payload.clientConfirmationError = String(confirmationError && confirmationError.message ? confirmationError.message : confirmationError);
      appendToSheet_(payload, 'Email hibák');
    }

    return redirectHtml_(successUrlForPayload_(payload));
  } catch (error) {
    const safeMessage = String(error && error.message ? error.message : error);
    try {
      MailApp.sendEmail({
        to: CONFIG.RECIPIENT_EMAIL,
        subject: 'HIBA – Digitális Entitás Audit form beküldés',
        body: 'Hiba történt a form feldolgozása közben:\n\n' + safeMessage + '\n\nPayload:\n' + JSON.stringify(payload, null, 2),
      });
    } catch (ignored) {}

    return HtmlService.createHtmlOutput(
      '<!doctype html><html><body style="font-family:Arial,sans-serif;padding:24px;color:#17283D">' +
      '<h2>A beküldés technikai hibába ütközött.</h2>' +
      '<p>Kérjük, lépjen vissza, mentse le PDF-be a válaszokat, és próbálja újra később.</p>' +
      '<p style="color:#6B7280;font-size:13px">Hiba: ' + escapeHtml_(safeMessage) + '</p>' +
      '</body></html>'
    );
  }
}

function testSetup() {
  const demoPayload = {
    _subject: 'TESZT – Digitális Entitás Audit',
    name: 'Teszt Beküldő',
    email: CONFIG.RECIPIENT_EMAIL,
    companyName: 'Teszt Cég',
    clientPageUrl: 'manual-test',
    page_language: 'hu',
    'Teljes kérdések és válaszok': 'Ez egy teszt beküldés. Ha ezt megkapod emailben és látod a Google Sheetben, a backend működik.',
    serverTimestamp: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss'),
    serverTimestampIso: new Date().toISOString(),
  };
  const sheetUrl = appendToSheet_(demoPayload);
  sendNotificationEmail_(demoPayload, sheetUrl);
  Logger.log('Teszt kész. Sheet: ' + sheetUrl);
}

function parsePayload_(e) {
  const payload = {};

  if (e && e.parameters) {
    Object.keys(e.parameters).forEach((key) => {
      const value = e.parameters[key];
      payload[key] = Array.isArray(value) ? value.join('\n') : value;
    });
  } else if (e && e.parameter) {
    Object.keys(e.parameter).forEach((key) => {
      payload[key] = e.parameter[key];
    });
  }

  if (e && e.postData && e.postData.type && e.postData.type.indexOf('application/json') !== -1) {
    try {
      Object.assign(payload, JSON.parse(e.postData.contents || '{}'));
    } catch (error) {
      payload.jsonParseError = String(error && error.message ? error.message : error);
    }
  }

  return payload;
}

function validateSource_(payload) {
  if (!CONFIG.STRICT_SOURCE_CHECK) return;
  const source = String(payload.clientPageUrl || payload.formSourceUrl || '');
  const allowed = CONFIG.ALLOWED_SOURCE_PREFIXES.some((prefix) => source.indexOf(prefix) === 0);
  if (!allowed) {
    throw new Error('Nem engedélyezett forrásoldal: ' + source);
  }
}

function appendToSheet_(payload, sheetNameOverride) {
  const ss = getOrCreateSpreadsheet_();
  const sheetName = sheetNameOverride || CONFIG.SHEET_NAME;
  const sheet = getOrCreateSheet_(ss, sheetName);

  const preferredHeaders = [
    'serverTimestamp',
    'serverTimestampIso',
    'name',
    'email',
    'contactPhone',
    'companyName',
    'companyWebsite',
    'auditFocus',
    'page_language',
    'preferredLanguage',
    'billingName',
    'billingEmail',
    'Teljes kérdések és válaszok',
    'clientPageUrl',
    'clientUserAgent',
    'emailSendError',
    'clientConfirmationError',
  ];

  const payloadKeys = Object.keys(payload).filter((key) => key !== '_honey');
  let headers = getHeaders_(sheet);

  if (!headers.length) {
    headers = preferredHeaders.concat(payloadKeys.filter((key) => preferredHeaders.indexOf(key) === -1));
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  } else {
    const missing = payloadKeys.filter((key) => headers.indexOf(key) === -1);
    if (missing.length) {
      headers = headers.concat(missing);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }

  const row = headers.map((key) => payload[key] || '');
  sheet.appendRow(row);
  autoResize_(sheet, headers.length);

  return ss.getUrl();
}

function getOrCreateSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('SUBMISSIONS_SPREADSHEET_ID');

  if (existingId) {
    try {
      return SpreadsheetApp.openById(existingId);
    } catch (error) {
      props.deleteProperty('SUBMISSIONS_SPREADSHEET_ID');
    }
  }

  const ss = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
  props.setProperty('SUBMISSIONS_SPREADSHEET_ID', ss.getId());
  return ss;
}

function getOrCreateSheet_(ss, sheetName) {
  return ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
}

function getHeaders_(sheet) {
  const lastColumn = sheet.getLastColumn();
  if (!lastColumn) return [];
  return sheet.getRange(1, 1, 1, lastColumn).getValues()[0].filter(Boolean);
}

function autoResize_(sheet, columns) {
  try {
    sheet.autoResizeColumns(1, Math.min(columns, 20));
  } catch (ignored) {}
}

function sendNotificationEmail_(payload, sheetUrl) {
  const subject = payload._subject || 'Digitális Entitás Audit – új beküldés';
  const senderName = payload.name || payload.contactName || 'Ismeretlen kitöltő';
  const senderEmail = payload.email || payload._replyto || payload.billingEmail || '';
  const company = payload.companyName || '';
  const fullAnswers = payload['Teljes kérdések és válaszok'] || '';

  const summaryHtml = [
    ['Beküldés ideje', payload.serverTimestamp || ''],
    ['Név', senderName],
    ['Email', senderEmail],
    ['Cég / márka', company],
    ['Weboldal', payload.companyWebsite || ''],
    ['Oldal nyelve', resolveLanguage_(payload).toUpperCase()],
    ['Forrásoldal', payload.clientPageUrl || payload.formSourceUrl || ''],
    ['Google Sheet archívum', sheetUrl],
  ].map((row) => '<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #e5e7eb;background:#f9fafb;width:180px">' + escapeHtml_(row[0]) + '</th><td style="padding:8px;border-bottom:1px solid #e5e7eb">' + linkOrText_(row[1]) + '</td></tr>').join('');

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;color:#17283D;line-height:1.55">' +
    '<h2 style="margin:0 0 12px">Új Digitális Entitás Audit beküldés</h2>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:900px;border:1px solid #e5e7eb">' + summaryHtml + '</table>' +
    '<h3 style="margin:24px 0 8px">Teljes kérdések és válaszok</h3>' +
    '<pre style="white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px;font-family:Arial,sans-serif;font-size:13px;line-height:1.55">' + escapeHtml_(fullAnswers || JSON.stringify(payload, null, 2)) + '</pre>' +
    '</div>';

  const plainBody =
    'Új Digitális Entitás Audit beküldés\n\n' +
    'Beküldés ideje: ' + (payload.serverTimestamp || '') + '\n' +
    'Név: ' + senderName + '\n' +
    'Email: ' + senderEmail + '\n' +
    'Cég / márka: ' + company + '\n' +
    'Oldal nyelve: ' + resolveLanguage_(payload).toUpperCase() + '\n' +
    'Google Sheet archívum: ' + sheetUrl + '\n\n' +
    'Teljes kérdések és válaszok:\n\n' +
    (fullAnswers || JSON.stringify(payload, null, 2));

  const mailOptions = {
    to: CONFIG.RECIPIENT_EMAIL,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: 'Digitális Entitás Audit Form',
  };

  if (senderEmail && senderEmail.indexOf('@') !== -1) {
    mailOptions.replyTo = senderEmail;
  }

  MailApp.sendEmail(mailOptions);
}

function sendClientConfirmationEmail_(payload) {
  const recipient = String(payload.email || payload._replyto || '').trim();
  if (!recipient || recipient.indexOf('@') === -1) return;

  const lang = resolveLanguage_(payload);
  const name = String(payload.name || payload.contactName || '').trim();
  const copy = {
    hu: {
      subject: 'VIPACH – megkaptuk a stratégiai diagnózis kérdőívét',
      greeting: name ? 'Kedves ' + name + '!' : 'Köszönjük a beküldést!',
      lead: 'A stratégiai diagnózis kérdőíve sikeresen beérkezett a VIPACH rendszerébe.',
      next: 'A beküldött információk alapján megkezdjük az audit és a stratégiai előkészítés feldolgozását.',
      note: 'Ezt az automatikus visszaigazolást azért küldtük, hogy Ön is biztos lehessen benne: a beküldés továbbításra került.',
      signoff: 'Üdvözlettel,\nVIPACH',
    },
    en: {
      subject: 'VIPACH – we received your strategic diagnosis questionnaire',
      greeting: name ? 'Dear ' + name + ',' : 'Thank you for your submission.',
      lead: 'Your strategic diagnosis questionnaire has been successfully received by the VIPACH system.',
      next: 'Based on the information submitted, we will begin processing the audit and strategic preparation.',
      note: 'This automatic confirmation is sent so you can be certain that your submission was successfully forwarded.',
      signoff: 'Kind regards,\nVIPACH',
    },
    de: {
      subject: 'VIPACH – wir haben Ihren Fragebogen zur strategischen Diagnose erhalten',
      greeting: name ? 'Guten Tag ' + name + ',' : 'Vielen Dank für Ihre Übermittlung.',
      lead: 'Ihr Fragebogen zur strategischen Diagnose ist erfolgreich im VIPACH-System eingegangen.',
      next: 'Auf Grundlage Ihrer Angaben beginnen wir mit der Verarbeitung des Audits und der strategischen Vorbereitung.',
      note: 'Diese automatische Bestätigung erhalten Sie, damit Sie sicher sein können, dass Ihre Übermittlung erfolgreich weitergeleitet wurde.',
      signoff: 'Freundliche Grüße\nVIPACH',
    },
  }[lang];

  const body = [copy.greeting, '', copy.lead, '', copy.next, '', copy.note, '', copy.signoff].join('\n');
  const htmlBody =
    '<div style="font-family:Arial,sans-serif;color:#17283D;line-height:1.65;max-width:640px">' +
    '<p>' + escapeHtml_(copy.greeting) + '</p>' +
    '<p><strong>' + escapeHtml_(copy.lead) + '</strong></p>' +
    '<p>' + escapeHtml_(copy.next) + '</p>' +
    '<p>' + escapeHtml_(copy.note) + '</p>' +
    '<p style="margin-top:28px">' + escapeHtml_(copy.signoff).replace(/\n/g, '<br>') + '</p>' +
    '</div>';

  MailApp.sendEmail({
    to: recipient,
    subject: copy.subject,
    body: body,
    htmlBody: htmlBody,
    name: 'VIPACH for Business',
    replyTo: CONFIG.RECIPIENT_EMAIL,
  });
}

function resolveLanguage_(payload) {
  const raw = String(payload.page_language || payload.preferredLanguage || 'hu').toLowerCase().split('-')[0];
  return ['hu', 'en', 'de'].indexOf(raw) !== -1 ? raw : 'hu';
}

function successUrlForPayload_(payload) {
  const requested = String(payload._next || '').trim();
  if (requested && requested.indexOf('https://form.vipach.at/') === 0) return requested;
  return 'https://form.vipach.at/' + resolveLanguage_(payload) + '/success/';
}

function redirectHtml_(url) {
  const safeUrl = url || CONFIG.DEFAULT_SUCCESS_URL;
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head>' +
    '<meta charset="utf-8">' +
    '<meta http-equiv="refresh" content="0;url=' + escapeAttr_(safeUrl) + '">' +
    '<title>Beküldés sikeres</title>' +
    '</head><body style="font-family:Arial,sans-serif;padding:24px;color:#17283D">' +
    '<h2>Beküldés sikeres.</h2>' +
    '<p>Visszairányítjuk az oldalra...</p>' +
    '<script>window.location.replace(' + JSON.stringify(safeUrl) + ');</script>' +
    '</body></html>'
  );
}

function linkOrText_(value) {
  const text = String(value || '');
  if (/^https?:\/\//i.test(text)) {
    return '<a href="' + escapeAttr_(text) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml_(text) + '</a>';
  }
  return escapeHtml_(text);
}

function escapeHtml_(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeAttr_(value) {
  return escapeHtml_(value).replace(/\n/g, ' ');
}
