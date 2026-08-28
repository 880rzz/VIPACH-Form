# Production runtime audit — 2026-08-28

The GitHub Pages branch artifact was inspected directly after deployment.

## Root cause found

`index.html` matched the verified `dist/index.html`, but two JavaScript assets served from the repository root did **not** match the assets verified in `dist/`:

- `vipach-i18n.js` was the unguarded legacy sentence translator. The verified build added keyed-content guards only inside `dist/`, so branch-based Pages served a different runtime. This allowed competing MutationObservers to rewrite keyed content and could cause browser hangs/regressions.
- `vipach-i18n-fields.js` was only the core field module. The verified build bundled the field tail and completion translation modules into `dist/vipach-i18n-fields.js`, but branch-based Pages served the unbundled root file.

## Corrective architecture

- Immutable source inputs are now separated as `vipach-i18n-legacy.js` and `vipach-i18n-fields-core.js`.
- The verified production files remain `vipach-i18n.js` and `vipach-i18n-fields.js`.
- CI builds the production artifact and materialises the exact verified runtime files to the branch root that GitHub Pages serves.
- CI now checks JavaScript syntax, static-entrypoint invariants, the unchanged Google Apps Script backend contract, multilingual coverage, and byte-for-byte root/dist production parity.
- Production startup is hardened so blocked `sessionStorage`/local browser storage cannot abort the form runtime.

No production form submission is performed by QA.