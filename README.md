# GenZ Solutions

Static website for full-stack mentoring (students and beginners) and website development (IT professionals and businesses). Plain HTML, CSS and JavaScript, with no build step.

## Run locally

```
python -m http.server 8000
```

Open http://localhost:8000.

## Before you launch

1. In `script.js`, set `WHATSAPP_NUMBER`, `WHATSAPP_LINK` and `EMAIL`. The enquiry form sends nothing until the real WhatsApp link is set.
2. In `CONTACTS` in `script.js`, check that the Instagram, LinkedIn and GitHub names are yours, or remove them.
3. Read `terms.html`, `privacy.html` and `academic-integrity.html`. They are promises you must keep, so have a lawyer check them.
4. Add your business address to the contact page.

## Deploy

Upload the folder to any static host, such as GitHub Pages, Netlify or Vercel, and turn on HTTPS.

## Third-party libraries

Bootstrap (MIT), AOS (MIT) and Font Awesome Free load from CDNs with integrity hashes. If you change a version, update its hash too.
