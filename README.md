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

## Third-party libraries

Bootstrap (MIT) and Font Awesome Free load from CDNs with integrity hashes. If you change a version, update its hash too.
