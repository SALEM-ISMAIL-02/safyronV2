# SAFYRON ENGINEERING

Bilingual static marketing site with the existing scroll-driven three.js deluge sequence on the homepage. A small Node build generates pre-rendered French and English pages from shared templates. French is the current root default.

## Preview locally

Use Node.js 22 or later.

```sh
npm ci
npm start
```

Open [French](http://127.0.0.1:8731/fr/) or [English](http://127.0.0.1:8731/en/). Run `npm run build` after editing while the preview is running. Use `npm run preview -- 3000` to serve an existing build on a different port.

## Edit the site

| Source | What it controls |
| --- | --- |
| `site/content.js` | Localised labels, sections, industries, deluge captions and routes |
| `site/services.js` | Service descriptions, deliverables, tools, FAQs and metadata |
| `site/render.js` | Page templates, header, footer and contact form |
| `site/assets/` | Logo derivative, favicon and still from the scene |
| `styles.css` | Responsive layouts |
| `scene3d.js` | Procedural scene, camera and effects |
| `script.js` | Navigation, progressive scene loading and contact interactions |
| `theme.js` | System theme, header toggle and saved theme preference |
| `tools/build.js` | Static export and deployment settings |

The content after the animation starts at `#offre`. Text and navigation are available without JavaScript. The build serves three.js locally and requests it only on eligible desktop homepages. The old network-stage and theme harnesses target the previous interface. The geometry harness can still inspect the scene on a desktop preview via a dedicated Edge or Chrome CDP instance.

## Configure a deployment

Publish only `dist/`. Provide these build environment variables as SAFYRON confirms the details.

| Variable | Purpose |
| --- | --- |
| `SAFYRON_SITE_ORIGIN` | Approved HTTPS origin for canonical URLs, sharing metadata and sitemap |
| `SAFYRON_DEFAULT_LANGUAGE` | `fr` or `en` |
| `SAFYRON_FORM_ENDPOINT` | HTTPS form receiver that accepts multipart POST, supports attachments and signals errors via HTTP status |
| `SAFYRON_BOOKING_URL` | Approved Calendly or Cal.com booking URL |
| `SAFYRON_EMAIL` | Company email |
| `SAFYRON_PHONE` | Company phone number in international format |
| `SAFYRON_LINKEDIN_URL` | Company LinkedIn page |
| `SAFYRON_ADDRESS` | Company address |

Robots.txt blocks indexing until the site origin is configured. The contact form stays disabled until a receiver is configured. Run a real delivery test with the chosen provider, including an attachment and an error case. Complete and approve legal and privacy copy before launch. The project reference pages are reserved and excluded from search indexing and navigation pending approved project material.
