# WincomAI Datacenter — website v3.0.0 (GitHub Pages)

Static, pre-rendered site for **wincom.intellisoft-tech.com**. Nothing to build — upload these files to the repository root.

## Publish
1. Upload everything in this folder to the repository root, replacing the v2.0 files (keep `CNAME` and `.nojekyll`).
2. Settings → Pages → *Deploy from a branch* → `main` / `(root)`. Custom domain: `wincom.intellisoft-tech.com`.
3. DNS (Hover): `CNAME` record `wincom` → `<github-owner>.github.io`. After verification, tick **Enforce HTTPS**.

## Turn on the contact form
Deploy the Apps Script project (see its README), then edit `config.js`:
```js
window.WINCOM_ENV = { mode: 'static', endpoint: 'https://script.google.com/macros/s/XXXX/exec' };
```
Without an endpoint the form falls back to "prepare & copy" mode, so nothing breaks.

## Included
`index.html` + 14 capability/region pages (same URLs as v2.0, so existing links keep working) · `404.html` · `sitemap.xml` · `robots.txt` ·
`og.png` social preview · Organization/Breadcrumb structured data · `styles.css`, `data.js`, `site.js`, `config.js`.

Preview locally: run `python3 -m http.server` in this folder and open http://localhost:8000.
Content is planning guidance; it makes no capacity, uptime, certification or NVIDIA-partnership claims.
