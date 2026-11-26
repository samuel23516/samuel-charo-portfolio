# Security

## What is built in
**Page code (`index.html`)**
- No third-party scripts, trackers, cookies or analytics. The only external requests are Google Fonts.
- No `eval`, no inline event handlers, and no user input is ever written into the page as HTML.
- Contact form: server-free (opens the visitor's email app), with length limits, newline stripping against header injection, a hidden honeypot field, a minimum-fill-time check and a send cooldown.
- External links use `rel="noopener noreferrer"`. Profile links in the config must start with `https://` or they are ignored. The config object is frozen.
- Referrer policy set to `strict-origin-when-cross-origin`.

**Server headers (`vercel.json` and `_headers`)**
- Content-Security-Policy using script and style hashes (no `unsafe-inline` for scripts), `default-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `frame-ancestors 'none'`, `object-src 'none'` and `base-uri 'none'`.
- HSTS with preload, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, a restrictive Permissions-Policy, and Cross-Origin Opener and Resource policies.
- `/.well-known/security.txt` so researchers know how to contact you.

## After you edit `index.html`
The CSP is tied to the exact script and style text. Run this after any change, then redeploy:

    node update-security.mjs

If the page loads without styling or scripts after an edit, you forgot this step.

## Deployment checklist
1. Deploy on Vercel (uses `vercel.json`) or Netlify / Cloudflare Pages (uses `_headers`). GitHub Pages cannot set custom headers.
2. Use a custom domain with HTTPS, and submit it to hstspreload.org once stable.
3. Turn on two-factor authentication for GitHub, Vercel, your domain registrar and your email.
4. Keep passwords and API keys out of the repository. Use the host's environment settings.
5. If you connect a form service (Formspree, EmailJS), add its domain to `connect-src` and `form-action` in `update-security.mjs`, and keep any secret keys on the service side.
6. Test your headers at securityheaders.com and observatory.mozilla.org.
