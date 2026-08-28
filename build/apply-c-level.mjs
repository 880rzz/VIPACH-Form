import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const pages = [
  path.join(dist, 'index.html'),
  path.join(dist, 'hu', 'index.html'),
  path.join(dist, 'en', 'index.html'),
  path.join(dist, 'de', 'index.html')
];

const designVersion = '20260828-c2';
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
<script src="/vipach-icons.js?v=${designVersion}" defer></script>`;

for (const file of pages) {
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/<meta name="theme-color" content="[^"]*"\s*\/>?/i, '');
  if (!html.includes('/vipach-c-level.css')) html = html.replace('</head>', `${headBlock}\n</head>`);
  fs.writeFileSync(file, html, 'utf8');
}

for (const asset of ['vipach-c-level.css', 'vipach-icons.js', 'favicon.svg', 'og-vipach.svg']) {
  fs.copyFileSync(path.join(root, asset), path.join(dist, asset));
}

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('/vipach-c-level.css')) throw new Error(`${file}: missing C-level stylesheet`);
  if (!html.includes('/vipach-icons.js')) throw new Error(`${file}: missing vector icon runtime`);
  if (!html.includes('/favicon.svg')) throw new Error(`${file}: missing favicon`);
  if (!html.includes('og-vipach.svg')) throw new Error(`${file}: missing OG image`);
}

console.log('Applied VIPACH monochrome C-level design, vector icons, favicon and OG metadata.');
