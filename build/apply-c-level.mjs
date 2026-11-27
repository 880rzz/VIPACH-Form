import fs from 'node:fs';
import path from 'node:path';
import { localizeFormHtml } from './localize-form.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const pages = [
  { file: path.join(dist, 'index.html'), lang: 'hu' },
  { file: path.join(dist, 'hu', 'index.html'), lang: 'hu' },
  { file: path.join(dist, 'en', 'index.html'), lang: 'en' },
  { file: path.join(dist, 'de', 'index.html'), lang: 'de' }
];

const designVersion = '20261127-c5';
const headBlock = `
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=${designVersion}">
<link rel="alternate icon" href="/favicon.svg?v=${designVersion}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VIPACH for Business">
<meta property="og:title" content="VIPACH for Business — Digitális Entitásépítési Audit">
<meta property="og:description" content="C-level stratégiai diagnózis, deep search, AI-érthetőség és digitális entitásépítés.">
<meta property="og:url" content="https://form.vipach.at/">
<meta property="og:image" content="https://form.vipach.at/og-vipach.svg?v=${designVersion}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="VIPACH for Business — Digitális Entitásépítési Audit">
<meta name="twitter:description" content="C-level stratégiai diagnózis, deep search, AI-érthetőség és digitális entitásépítés.">
<meta name="twitter:image" content="https://form.vipach.at/og-vipach.svg?v=${designVersion}">
<link rel="stylesheet" href="/vipach-c-level.css?v=${designVersion}">
<style>
.vipach-parent-bar{position:sticky;top:0;z-index:1000;width:100%;background:rgba(255,255,255,.88);border-bottom:1px solid rgba(0,0,0,.08);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;color:#6e6e73}
.vipach-parent-bar__inner{min-height:44px;width:min(1120px,calc(100% - 48px));margin:0 auto;display:flex;align-items:center;justify-content:flex-start;gap:5px;font-size:13px;line-height:1.2;letter-spacing:-.01em;white-space:nowrap}
.vipach-parent-bar a{color:#1d1d1f;text-decoration:none;font-weight:600;transition:opacity .18s ease}
.vipach-parent-bar a:hover{opacity:.58}.vipach-parent-bar a:focus-visible{outline:2px solid #1d1d1f;outline-offset:4px;border-radius:2px}.vipach-parent-bar__arrow{color:#86868b;font-size:12px;margin-left:2px}
.vipach-whatsapp{position:fixed;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));z-index:1100;display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 12px 8px 10px;border:1px solid rgba(0,0,0,.10);border-radius:999px;background:rgba(255,255,255,.94);color:#1d1d1f;text-decoration:none;box-shadow:0 8px 28px rgba(0,0,0,.10);-webkit-backdrop-filter:saturate(180%) blur(18px);backdrop-filter:saturate(180%) blur(18px);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;font-size:13px;font-weight:600;letter-spacing:-.01em;transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
.vipach-whatsapp:hover{transform:translateY(-2px);box-shadow:0 12px 34px rgba(0,0,0,.14);background:#fff}.vipach-whatsapp:active{transform:scale(.98)}.vipach-whatsapp:focus-visible{outline:2px solid #1d1d1f;outline-offset:3px}
.vipach-whatsapp__icon{width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:#1d1d1f;color:#fff;flex:0 0 30px}.vipach-whatsapp__icon svg{width:18px;height:18px;display:block;fill:currentColor}.vipach-whatsapp__text{white-space:nowrap}
@media(max-width:820px){.vipach-parent-bar__inner{width:calc(100% - 32px)}}
@media(max-width:520px){.vipach-parent-bar__inner{width:calc(100% - 24px);min-height:42px;font-size:12px;overflow:hidden;text-overflow:ellipsis}.vipach-whatsapp{right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));width:48px;height:48px;min-height:48px;padding:0;justify-content:center}.vipach-whatsapp__icon{width:34px;height:34px;flex-basis:34px}.vipach-whatsapp__icon svg{width:20px;height:20px}.vipach-whatsapp__text{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}}
@media(prefers-reduced-motion:reduce){.vipach-whatsapp{transition:none}}
</style>
<script src="/vipach-icons.js?v=${designVersion}" defer></script>`;

const parentLinks = {
  hu: { href: 'https://business.vipach.at/', lead: 'A', name: 'business.vipach.at', tail: 'része', aria: 'Vissza a VIPACH for Business magyar oldalára' },
  en: { href: 'https://business.vipach.at/en/', lead: 'Part of', name: 'business.vipach.at', tail: '', aria: 'Back to the VIPACH for Business English site' },
  de: { href: 'https://business.vipach.at/de-at/', lead: 'Teil von', name: 'business.vipach.at', tail: '', aria: 'Zurück zur deutschen VIPACH for Business Seite' }
};

const whatsappCopy = {
  hu: { text: 'Kérdése van? Írjon WhatsAppon', aria: 'Kérdése van? Írjon nekünk WhatsAppon' },
  en: { text: 'Questions? Message us on WhatsApp', aria: 'Questions? Message us on WhatsApp' },
  de: { text: 'Fragen? Schreiben Sie uns auf WhatsApp', aria: 'Fragen? Schreiben Sie uns auf WhatsApp' }
};

const parentBar = (lang) => {
  const item = parentLinks[lang];
  return `<div class="vipach-parent-bar" data-vipach-parent-business="true"><div class="vipach-parent-bar__inner"><span>${item.lead}</span> <a href="${item.href}" aria-label="${item.aria}">${item.name}</a>${item.tail ? ` <span>${item.tail}</span>` : ''}<span class="vipach-parent-bar__arrow" aria-hidden="true">↗</span></div></div>`;
};

const whatsappButton = (lang) => {
  const copy = whatsappCopy[lang];
  return `<a class="vipach-whatsapp" data-vipach-whatsapp="true" href="https://wa.me/4367761655592" target="_blank" rel="noopener noreferrer" aria-label="${copy.aria}"><span class="vipach-whatsapp__icon" aria-hidden="true"><svg viewBox="0 0 32 32" role="img"><path d="M16.02 3.2c-6.93 0-12.56 5.54-12.56 12.37 0 2.18.58 4.31 1.68 6.18L3.36 28.2l6.67-1.72a12.72 12.72 0 0 0 5.99 1.5h.01c6.92 0 12.56-5.55 12.56-12.38 0-3.3-1.31-6.41-3.69-8.75A12.56 12.56 0 0 0 16.02 3.2Zm0 22.69c-1.88 0-3.72-.5-5.33-1.45l-.38-.23-3.96 1.02 1.06-3.8-.25-.39a10.15 10.15 0 0 1-1.59-5.47c0-5.69 4.69-10.31 10.46-10.31 2.79 0 5.41 1.07 7.38 3.01a10.2 10.2 0 0 1 3.07 7.3c0 5.69-4.69 10.32-10.46 10.32Zm5.74-7.72c-.31-.16-1.86-.9-2.15-1-.29-.1-.5-.16-.71.16-.21.31-.81 1-.99 1.21-.18.21-.37.23-.68.08-.31-.16-1.33-.48-2.53-1.53-.94-.82-1.57-1.83-1.75-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.69-.97-2.31-.26-.61-.52-.52-.71-.53h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.06-1.1 2.58s1.13 2.99 1.28 3.2c.16.21 2.21 3.33 5.36 4.67.75.32 1.33.51 1.79.65.75.23 1.43.2 1.97.12.6-.09 1.86-.75 2.12-1.47.26-.73.26-1.35.18-1.48-.08-.13-.29-.21-.6-.36Z"/></svg></span><span class="vipach-whatsapp__text">${copy.text}</span></a>`;
};

const localizeFooterBusinessLink = (html, lang) => html.replace(/<footer\b[\s\S]*?<\/footer>/i, (footer) => {
  const target = parentLinks[lang].href;
  return footer
    .replace(/href=["']https:\/\/form\.vipach\.at\/?["']/gi, `href="${target}"`)
    .replace(/>\s*form\.vipach\.at\s*</gi, '>business.vipach.at<');
});

for (const page of pages) {
  let html = fs.readFileSync(page.file, 'utf8');
  html = html.replace(/<meta name="theme-color" content="[^"]*"\s*\/>?/i, '');
  if (!html.includes('/vipach-c-level.css')) html = html.replace('</head>', `${headBlock}\n</head>`);
  if (!html.includes('data-vipach-parent-business="true"')) html = html.replace(/(<body\b[^>]*>)/i, `$1\n${parentBar(page.lang)}`);
  if (!html.includes('data-vipach-whatsapp="true"')) html = html.replace(/<\/body>/i, `${whatsappButton(page.lang)}\n</body>`);
  html = localizeFooterBusinessLink(html, page.lang);
  html = await localizeFormHtml(html, page.lang, file => fs.readFileSync(path.join(dist, file), 'utf8'));
  fs.writeFileSync(page.file, html, 'utf8');
}

for (const asset of ['vipach-c-level.css', 'vipach-icons.js', 'favicon.svg', 'og-vipach.svg']) fs.copyFileSync(path.join(root, asset), path.join(dist, asset));

for (const page of pages) {
  const html = fs.readFileSync(page.file, 'utf8');
  if (!html.includes('/vipach-c-level.css')) throw new Error(`${page.file}: missing C-level stylesheet`);
  if (!html.includes('/vipach-icons.js')) throw new Error(`${page.file}: missing vector icon runtime`);
  if (!html.includes('/favicon.svg')) throw new Error(`${page.file}: missing favicon`);
  if (!html.includes('og-vipach.svg')) throw new Error(`${page.file}: missing OG image`);
  if (!html.includes('data-vipach-parent-business="true"')) throw new Error(`${page.file}: missing VIPACH for Business parent header`);
  if (!html.includes(parentLinks[page.lang].href)) throw new Error(`${page.file}: wrong localized VIPACH for Business destination`);
  if (!html.includes('data-vipach-whatsapp="true"')) throw new Error(`${page.file}: missing WhatsApp contact button`);
  if (!html.includes('https://wa.me/4367761655592')) throw new Error(`${page.file}: wrong WhatsApp destination`);
  if (!html.includes(whatsappCopy[page.lang].text)) throw new Error(`${page.file}: missing localized WhatsApp copy`);
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] || '';
  if (!footer.includes('business.vipach.at')) throw new Error(`${page.file}: footer missing business.vipach.at`);
  if (footer.includes('form.vipach.at')) throw new Error(`${page.file}: footer still contains form.vipach.at`);
}

console.log('Applied VIPACH C-level design, localized Business header/footer links, WhatsApp contact button, vector icons, favicon and OG metadata.');

