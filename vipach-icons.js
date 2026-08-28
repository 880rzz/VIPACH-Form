(() => {
  'use strict';
  const icons = {
    target:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v2M20 12h-2M12 20v-2M4 12h2"/></svg>',
    research:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4 4M8 10.5h5M10.5 8v5"/></svg>',
    ai:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/><path d="M9 10.5h6M9 13.5h6M12 5V2M12 22v-3M5 12H2M22 12h-3"/></svg>',
    shield:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5.5 5.7v5.5c0 4.2 2.6 7.5 6.5 9.8 3.9-2.3 6.5-5.6 6.5-9.8V5.7L12 3Z"/><path d="m9.2 12 1.8 1.8 3.8-4"/></svg>',
    company:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V8l8-4v17M12 9h8v12M7.5 10h1M7.5 14h1M7.5 18h1M15.5 12h1M15.5 16h1M15.5 20h1"/></svg>',
    person:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5.5 20c.8-4 3-6 6.5-6s5.7 2 6.5 6"/></svg>',
    globe:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3c2.4 2.5 3.5 5.5 3.5 9S14.4 18.5 12 21M12 3C9.6 5.5 8.5 8.5 8.5 12S9.6 18.5 12 21"/></svg>',
    lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10M12 14v2"/></svg>',
    route:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h3.5a3.5 3.5 0 0 1 0 7H9a3 3 0 0 0 0 6h8"/></svg>',
    send:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 17-7-7 17-2.2-7.8L3 11Z"/><path d="m10.8 13.2 4.7-4.7"/></svg>'
  };
  const make = (name) => {
    const el = document.createElement('span');
    el.className = 'vipach-icon';
    el.setAttribute('aria-hidden','true');
    el.innerHTML = icons[name] || icons.target;
    return el;
  };
  const prepend = (selector,name) => document.querySelectorAll(selector).forEach(el => {
    if (el.querySelector(':scope > .vipach-icon')) return;
    el.prepend(make(name));
  });
  const init = () => {
    prepend('.value-tile:nth-child(1)','research');
    prepend('.value-tile:nth-child(2)','shield');
    prepend('.value-tile:nth-child(3)','route');
    prepend('.deliverable-item:nth-child(1)','research');
    prepend('.deliverable-item:nth-child(2)','ai');
    prepend('.deliverable-item:nth-child(3)','shield');
    prepend('.deliverable-item:nth-child(4)','company');
    prepend('.deliverable-item:nth-child(5)','route');
    prepend('.deliverable-item:nth-child(6)','target');
    prepend('.path-card:nth-child(1)','person');
    prepend('.path-card:nth-child(2)','company');
    const privacy = document.querySelector('.gdpr-intake-notice');
    if (privacy && !privacy.querySelector(':scope > .vipach-icon')) privacy.prepend(make('lock'));
    const submit = document.querySelector('button[type="submit"]');
    if (submit && !submit.querySelector('.vipach-icon')) {
      const icon = make('send'); icon.style.color='currentColor'; icon.style.width='19px'; icon.style.height='19px'; icon.style.marginRight='8px';
      submit.prepend(icon);
    }
    document.documentElement.dataset.vipachVectorIcons = '1';
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
