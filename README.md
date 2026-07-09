# AV Speciality Clinic — Website

A fast, mobile-first static website for AV Speciality Clinic & Diagnostics, Uppal, Hyderabad.
Built as plain HTML/CSS/JS — no build step, hostable anywhere (Cloudflare Pages, Netlify, Vercel, or any static host).

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `doctors.html` | Doctors (6 consultants) |
| `services.html` | Services / specialties |
| `diagnostics.html` | Lab tests & health packages (with price table) |
| `contact.html` | Contact, map & appointment request |

Shared assets: `css/style.css`, `js/main.js`, `img/` (logo, favicon, optimized photos), plus `sitemap.xml`, `robots.txt`.

## Run locally
```
npx serve site -l 4173
```
Then open http://localhost:4173. (During development, `serve.json` disables caching.)

## Key features
- Mobile-first, sticky bottom action bar (Call / WhatsApp / Directions / Book)
- Click-to-call and WhatsApp deep links (prefilled booking messages) — number: **+91 99498 69495**
- Appointment form hands off to WhatsApp with the visitor's details (no backend required)
- Google Maps embed + directions link (17.4086046, 78.5592377)
- MedicalClinic JSON-LD schema, per-page titles/descriptions, sitemap & robots
- Live "Open now / Opens 4:30 PM" status computed in the browser
- Recreated SVG logo + favicon; brand colours navy `#122a7a` + green `#148f43`

## ⚠️ Before going live — client must confirm
1. **Doctor details** (names, qualifications, registration numbers, timings) — currently sourced from clinic signage. Verify every entry in `doctors.html`; wrong registration numbers are a liability.
2. **Prices** in `diagnostics.html` — confirm current test/package rates (marked "indicative").
3. **Phone/WhatsApp** number and add an **email** if available.
4. **Photos** — replace Justdial-sourced images in `img/` with client-owned originals (ideally a fresh shoot). Sources are the clinic's own public gallery; confirm ownership.
5. **Domain** — `avspecialityclinic.in` is used as a placeholder in canonical/OG/schema URLs. Register the real domain, then find-and-replace it across the HTML.

## After launch (local SEO — see /WEBSITE-PLAN.md §6)
- Claim & correct the **Google Business Profile**, **Practo**, **Justdial** listings; add the website link; fix hours; report the duplicate "Closed Down" listing.
- Add GA4 + Google Search Console; submit the sitemap.
- Put up a review-collection QR poster at reception.

## To update the logo wordmark
`img/logo.svg` is a self-contained SVG. The header/footer reference it with explicit `width`/`height` and `?v=` cache-busting — bump the `?v=` number when you change any shared asset.
