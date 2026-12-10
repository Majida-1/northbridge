# NorthBridge — Official Landing Website

> **"Where events become opportunities"** · **"Tech that connects"**

Responsive, bilingual (`EN` / `FR`), Light & Dark themed multi-section website for **NorthBridge**, a Moroccan tech initiative starting in northern Morocco (Tétouan & Tangier) and expanding nationwide to connect students, young tech talents, universities, and recruiting companies.

## Features
- **Bilingual Switcher (`EN` / `FR`)**: Instant translation of all sections, navigation, interactive tabs, dashboard preview, and forms with `localStorage` persistence (`nb_lang`).
- **Light & Dark Mode Toggle**: Smooth theme switching respecting `prefers-color-scheme` initially and persisted in `localStorage` (`nb_theme`).
- **Direct Instagram Integration**: Centralized in `config.js` (`window.NB_CONFIG`), linking to [`@north.bridgeofficiel`](https://www.instagram.com/north.bridgeofficiel?hvrq=MTVrYjBxNm9uZHlscQ==) in the Navbar, Hero CTA, Community section, Form confirmation, and Footer.
- **7 Activity Poles**: Interactive category filters covering Tech Events & Competitions, Schools & Universities, Companies & Startups, Training & Skill Development, Carnaval Tech Festival, Online Challenges, and Tech Project Showcase.
- **Why NorthBridge & Agile Logistics**: Side-by-side comparison (Mobile Tour vs. Static Events, Live Proof vs. Passive CVs, In-Person Community vs. Virtual-Only) plus 3-step festival logistics.
- **Ecosystem Value Tabs**: Tailored value propositions for Students, Schools, Companies, and Experts.
- **City Tour & Dashboard Preview**: Interactive selector for Tétouan, Tangier, Fes, Marrakech, and Agadir updating KPIs, SVG registration growth chart, Morocco route map, and platform rollout progress.
- **Interactive Join / Partner Form**: Multi-role form (Student, School, Company, Expert) with dynamic placeholders, validation, and instant confirmation feedback.

## Project Structure
```text
northbridge/
├── assets/
│   └── logo.png
├── index.html
├── styles.css
├── config.js
├── translations.js
├── app.js
└── README.md
```

## Local Preview
Serve the directory with any static HTTP server:
```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```
Then open `http://localhost:8080`.

## Free Hosting / Deployment
- **Netlify Drop**: Drag and drop the `northbridge/` folder directly onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages / Vercel / Cloudflare Pages**: Push this folder to a Git repository and deploy as a zero-build static site (output directory: `.`).
