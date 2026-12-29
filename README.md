# GenZ Solutions

Static website for full-stack mentoring (students and beginners) and website development (IT professionals and businesses). Plain HTML, CSS and JavaScript, with no build step.

## Run locally

```
python -m http.server 8000
```

Open http://localhost:8000.

## Components

`components.js` defines reusable HTML tags with no framework: `<stack-showcase>`, `<tech-marquee>` and `<stack-cards>`. To advertise another technology, add one entry to `STACKS` in that file, and add the same name to the Technology list in `contact.html`.

## Before you launch

1. Read `terms.html`, `privacy.html` and `academic-integrity.html`. They are promises you must keep, so have a lawyer check them.
2. Ask the lawyer whether you must show a business address or tax details.

Contact details are set once, near the top of `script.js` (`WHATSAPP_NUMBER`, `WHATSAPP_LINK`, `EMAIL`).

## Deploy

The site is live on Cloudflare Pages: https://genz-solutions.pages.dev

Publish only the web files (not this README or `ownership.txt`). `_headers` sets the security headers on Cloudflare.

## Enquiries

The contact form posts to `functions/api/contact.js`, which saves each enquiry in the Cloudflare D1 database `genz-enquiries` (tables in `schema.sql`) and emails it to `NOTIFY_EMAIL` (in `wrangler.toml`) through Resend. The API key is the Cloudflare secret `RESEND_API_KEY`; never commit it.

```
wrangler pages secret put RESEND_API_KEY --project-name genz-solutions
wrangler d1 execute genz-enquiries --remote --command "SELECT * FROM enquiries ORDER BY id DESC LIMIT 20"
```

Customers get a confirmation from `NOTIFY_EMAIL` through Gmail SMTP (`functions/_lib/gmail.js`). It needs the secret `GMAIL_APP_PASSWORD`, a Google app password; without it no confirmation is sent.

Redeploy after changing a secret. To test locally:

```
wrangler d1 execute genz-enquiries --local --file schema.sql
wrangler pages dev . --d1 DB=7fff1c42-301a-45e2-8d15-be7cc56a2688 --binding NOTIFY_EMAIL=you@example.com
```

## Third-party libraries

Bootstrap (MIT) and Font Awesome Free load from CDNs with integrity hashes. If you change a version, update its hash too.
