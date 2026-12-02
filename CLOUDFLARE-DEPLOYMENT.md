# Cloudflare Pages deployment

This is a **pure static HTML project**. No Node.js server, package installation, or build command is required.

## Pages project settings

- Connect the GitHub repository to Cloudflare Pages.
- Framework preset: **None**. Build command: leave blank. Build output directory: `/` (the repository root containing `index.html`).
- Add `toolandcalculators.com` as a custom domain and ensure the apex hostname is attached to this Pages project.
- Enable Universal SSL and **Always Use HTTPS** in the Cloudflare zone. The deployed `_headers` file also sends HSTS.

## Required www-to-apex redirect

Cloudflare Pages `_redirects` supports path-based redirects only; it does **not** apply domain-level redirects. The requested host-form line is retained in `_redirects` as a reference, but Cloudflare will ignore it. Configure the actual 301 in **Cloudflare Dashboard → Rules → Redirect Rules**:

- When incoming requests match: wildcard pattern `https://www.toolandcalculators.com/*`
- Target URL: `https://toolandcalculators.com/${1}`
- Status code: `301`
- Preserve query string: enabled

Cloudflare documents domain-level redirects as unsupported in Pages `_redirects` and documents the Redirect Rule approach here: https://developers.cloudflare.com/pages/configuration/redirects/ and https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/.

## Environment and forms

- The current project requires no environment variables and has no backend API. Do not place private API keys in browser code.
- The contact page uses `contact@toolandcalculators.com`; it is not a server-submitted form. The only form is the homepage tool-search form. Therefore, server-side validation and server-side spam protection cannot be added without introducing a form-processing service.
- No Node.js server is required. The source archive’s Vercel-specific `vercel.json` was removed because this project now targets Cloudflare Pages.
