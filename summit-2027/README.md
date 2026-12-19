# NorthBridge CyberAI Summit 2027 — Event Website

> **"L’avenir de la cybersécurité à l’ère de l’IA"** · **"Tech that connects"** · **"Where events become opportunities"**

Zero-build static website for the **NorthBridge CyberAI Summit 2027** (January 30–31, 2027 · Hôtel Barceló Tanger).
Same visual identity as the main NorthBridge website (navy, electric blue, cyan, purple, FR/EN, Light/Dark).

This folder is a self-contained static site. The main company website stays in the parent folder.

## Folder structure

```text
summit-2027/
├── assets/
│   ├── logo.png                       (copied from the main site)
│   ├── hotel-barcelo-exterior.jpg     ← drop your photo here
│   ├── hotel-conference-hall.jpg      ← drop your photo here
│   ├── hotel-competition-room.jpg     ← drop your photo here
│   ├── hackathon.jpg                  ← drop your photo here
│   ├── ctf.jpg                        ← drop your photo here
│   ├── workshops.jpg                  ← drop your photo here
│   └── networking.jpg                 ← drop your photo here
├── index.html
├── styles.css
├── config.js
├── translations.js
├── app.js
└── README.md
```

Until a local photo exists, the page shows an Unsplash placeholder (and an inline SVG as last resort), so it always looks complete.

## Change links and connect the forms (`config.js`)

| Key | Role |
| --- | --- |
| `mainSiteUrl` | Target of every **"← Back to NorthBridge"** button |
| `instagramUrl` | Official Instagram link |
| `contactEmail` | Footer e-mail, copy button, error message |
| `formEndpoint` | Form delivery URL. Empty = demo mode (no request, local confirmation) |
| `eventStartISO` | Countdown target (Jan 30, 2027, 08:30 UTC+1) |

Each form sends one JSON `POST`:

```json
{ "formType": "conf | ctf | hack | guest | volunteer", "reference": "NB27-CONF-XXXX", "submittedAt": "ISO date", "lang": "fr | en", "data": { ... } }
```

Works with Formspree (`https://formspree.io/f/xxxx`), a Google Apps Script web app, or your own backend / Cloudflare Worker.

## Local preview

```bash
cd summit-2027
python -m http.server 8080
# open http://127.0.0.1:8080
```

## Deploy on Cloudflare Pages / Workers (static assets)

```bash
# Cloudflare Pages (direct upload, no build)
npx wrangler pages deploy . --project-name northbridge-summit-2027

# or Workers with static assets
npx wrangler deploy --assets . --name northbridge-summit-2027
```

No build step, no dependencies.
