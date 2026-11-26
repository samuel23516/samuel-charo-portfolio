# Samuel Charo Kahindi: Portfolio

A single-page portfolio. Everything (HTML, CSS, JavaScript, images) is inside `index.html`, so nothing needs installing or building.

## Open it locally
Double-click `index.html`, or run `npx serve .`

## Deploy
- **Vercel:** drag the folder onto vercel.com/new, or run `npx vercel`. Security headers load from `vercel.json`.
- **Netlify / Cloudflare Pages:** upload the folder. Headers load from `_headers`.

Pages use hash links (`#about`, `#projects`, `#skills`, `#services`, `#contact`, `#cv`), so no server routing is needed.

## Edit your details
Search `index.html` for `const CONFIG` (email, GitHub, LinkedIn, CV link) and `const PROJECTS` (projects).
**After any edit run `node update-security.mjs`** to refresh the security hashes. See `SECURITY.md`.

## Contact form
The form validates input and opens the visitor's email app. To receive messages directly, connect Formspree or EmailJS inside `submitForm` (and allow its domain in `update-security.mjs`).
