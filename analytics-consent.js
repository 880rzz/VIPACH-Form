/* Retired analytics URL: remove only the two former Form identifiers without contacting Google. */
(() => {
  'use strict';
  if (location.protocol !== 'https:' || location.hostname !== 'form.vipach.at') return;
  window['ga-disable-G-QKLWTP62ZJ'] = true;
  const expiry = '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
  for (const name of ['vipach_form_ga', 'vipach_form_ga_QKLWTP62ZJ']) {
    // Old releases used the current hostname as Domain. Also expire exact host-only variants.
    document.cookie = name + expiry;
    document.cookie = name + expiry + '; Domain=form.vipach.at';
  }
})();
