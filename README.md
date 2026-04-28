# Buda Square — Available Spaces module (preview build)

Standalone HTML preview of the new "Available Spaces" sub-page, prepared for client review.

## Structure

- **`index.html`** — listing page (8 sample spaces, sticky filters by floor / status / size).
- **`teruletek/BSQ-0-E.html`** — fully designed detail page (Ground Floor — E Wing). For this preview every row on the listing links to this same page, so the client can see the expected look-and-feel for every space.
- **`teruletek/BSQ-0-E-print.html`** — A4 landscape PDF source. Open in browser, Ctrl/Cmd+P to save as PDF, or render server-side via `wkhtmltopdf` / Spatie's Laravel-PDF / Browsershot.
- **`pdfs/BSQ-0-E.pdf`** — pre-rendered downloadable PDF, served by the "Download" button on the detail page.
- **`assets/`** — all CSS / JS / fonts / logos.
   - `bsq-original.css` + `bsq-original.js` are verbatim copies of the live budasquare.com Bootstrap 4.6 stylesheet + JS bundle. They drive the navbar, hamburger menu, footer, Sora font.
   - `styles.css` adds the module-specific styles only (page hero, sticky filters, list, detail, lightbox).
   - `spaces-data.js` is the single source of truth for the 8 spaces — edit names, sizes, statuses, descriptions here.
- **`images/`** — gallery images. Currently only `BSQ-0-E-render.png` is real (the floor plan); the 3 photo thumbnails on the detail page are placeholders.

## How to view

Open `index.html` in any modern browser, or host the whole folder on GitHub Pages, Netlify, Vercel etc. No build step needed.

## Design alignment with budasquare.com

- Navbar markup is verbatim from budasquare.com: Bootstrap 4.6 `navbar-expand-xl fixed-top`, hamburger spin animation, full-screen overlay menu on mobile, the doubled-text yellow hover effect on links.
- Footer markup is verbatim from the live site: contact details left, social icons + Buda Square logo + powered-by line right.
- Font: Sora, loaded via the same `@import` URL the original site uses.
- Colors: `#fcbf4c` primary yellow, `#233d4d` dark, `#fe7f2d` orange (status pill), `#1d8043` green (status pill).

For the preview, all navbar / logo / footer links and social icons are inert (`<span class="bsq-nav-disabled">` / `bsq-foot-disabled`) so the client can't accidentally click out of the demo.

## Module pages — what's new

- **Page hero** — dark band with uppercase title + lead, full-width 8px yellow underline.
- **Sticky filter bar** — sticks under the navbar on scroll. 3 dropdowns + clear button on desktop, 2-column on mobile.
- **List** — desktop table with Space / Floor / Size / Status / Description columns. Mobile cards with yellow left border. Reserved rows are dimmed and non-clickable.
- **Detail page** — gallery on the left (floor plan + 3 photo placeholders), info column on the right (status pill, title, data table, description, Floor Plan CTA, Contact prompt). Floor plan is shown cropped (cover) in the viewbox; clicking opens a lightbox with the full image. The Floor Plan CTA "Download" button serves the pre-rendered A4 PDF.
- **A4 PDF** — pre-rendered landscape sheet with header, floor plan, info column, photos, and contact strip footer. Source is HTML+CSS for easy templating in Laravel/Blade.

## Sample data

The 8 spaces are seeded from the floor plans you provided. Names ("Ground Floor — B Wing" etc.) and IDs (`BSQ-0-B`, `BSQ-2-B` etc.) follow the agreed pattern. Status distribution: 5 Available, 2 Coming soon, 1 Reserved. Body copy is placeholder — written to demonstrate tone and length, not to be published as-is.

## Demo behavior

For this preview every row on the list links to the BSQ-0-E detail page, so the client can see the expected layout for every space. In the live build each row will link to its own detail page (`teruletek/BSQ-0-B.html`, etc.).

---

Built by Simple Web Kft. for ESTON / Buda Square.
