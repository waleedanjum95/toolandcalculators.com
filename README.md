# ToolAndCalculators

Free online tools and calculators - https://toolandcalculators.com

Pure static site (HTML/CSS/JS). No server, no secrets, no build step required.

## Deploy on Cloudflare Pages
- Framework preset: None
- Build command: (leave empty) or `npm run build`
- Build output directory: `/` (project root)
- Add `toolandcalculators.com` AND `www.toolandcalculators.com` as custom domains; `_redirects` 301s www -> non-www.
- Enable "Always Use HTTPS" in Cloudflare SSL/TLS > Edge Certificates.

Contact: contact@toolandcalculators.com
