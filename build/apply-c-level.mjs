import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const pages = [
  { file: path.join(dist, 'index.html'), lang: 'hu' },
  { file: path.join(dist, 'hu', 'index.html'), lang: 'hu' },
  { file: path.join(dist, 'en', 'index.html'), lang: 'en' },
  { file: path.join(dist, 'de', 'index.html'), lang: 'de' }
];

const designVersion = '20260828-c3';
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
@media(max-width:820px){.vipach-parent-bar__inner{width:calc(100% - 32px)}}
@media(max-width:520px){.vipach-parent-bar__inner{width:calc(100% - 24px);min-height:42px;font-size:12px;overflow:hidden;text-overflow:ellipsis}}
</style>
<script src="/vipach-icons.js?v=${designVersion}" defer></script>`;

const parentLinks = {
  hu: {
    href: 'https://business.vipach.at/',
    lead: 'A',
    name: 'business.vipach.at',
    tail: 'része',
    aria: 'Vissza a VIPACH for Business magyar oldalára'
  },
  en: {
    href: 'https://business.vipach.at/en/',
    lead: 'Part of',
    name: 'business.vipach.at',
    tail: '',
    aria: 'Back to the VIPACH for Business English site'
  },
  de: {
    href: 'https://business.vipach.at/de-at/',
    lead: 'Teil von',
    name: 'business.vipach.at',
    tail: '',
    aria: 'Zurück zur deutschen VIPACH for Business Seite'
  }
};

const parentBar = (lang) => {
  const item = parentLinks[lang];
  return `<div class="vipach-parent-bar" data-vipach-parent-business="true"><div class="vipach-parent-bar__inner"><span>${item.lead}</span> <a href="${item.href}" aria-label="${item.aria}">${item.name}</a>${item.tail ? ` <span>${item.tail}</span>` : ''}<span class="vipach-parent-bar__arrow" aria-hidden="true">↗</span></div></div>`;
};

for (const page of pages) {
  let html = fs.readFileSync(page.file, 'utf8');
  html = html.replace(/<meta name="theme-color" content="[^"]*"\s*\/>?/i, '');
  if (!html.includes('/vipach-c-level.css')) html = html.replace('</head>', `${headBlock}\n</head>`);
  if (!html.includes('data-vipach-parent-business="true"')) {
    html = html.replace(/(<body\b[^>]*>)/i, `$1\n${parentBar(page.lang)}`);
  }
  fs.writeFileSync(page.file, html, 'utf8');
}

for (const asset of ['vipach-c-level.css', 'vipach-icons.js', 'favicon.svg', 'og-vipach.svg']) {
  fs.copyFileSync(path.join(root, asset), path.join(dist, asset));
}

for (const page of pages) {
  const html = fs.readFileSync(page.file, 'utf8');
  if (!html.includes('/vipach-c-level.css')) throw new Error(`${page.file}: missing C-level stylesheet`);
  if (!html.includes('/vipach-icons.js')) throw new Error(`${page.file}: missing vector icon runtime`);
  if (!html.includes('/favicon.svg')) throw new Error(`${page.file}: missing favicon`);
  if (!html.includes('og-vipach.svg')) throw new Error(`${page.file}: missing OG image`);
  if (!html.includes('data-vipach-parent-business="true"')) throw new Error(`${page.file}: missing VIPACH for Business parent header`);
  if (!html.includes(parentLinks[page.lang].href)) throw new Error(`${page.file}: wrong localized VIPACH for Business destination`);
}

console.log('Applied VIPACH monochrome C-level design, localized Business parent header, vector icons, favicon and OG metadata.');
