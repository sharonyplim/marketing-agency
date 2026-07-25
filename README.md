# Momentum Marketing Consultancy

A single-page marketing consultancy website. Static HTML/CSS/JS with no framework, build step, or package manager. Monochrome, Japanese-influenced visual design (ensō dividers, Shippori Mincho type, fluid scroll-reveal animation) built around a single conversion goal: getting visitors to claim a free growth audit via the enquiry form.

![Screenshot of the Momentum Marketing Consultancy site](screenshot.png)

## Structure

- `index.html` — all markup: sticky nav, hero, stats strip, testimonials, lead-magnet ("free growth audit") section, enquiry form with FAQ, footer, sticky mobile CTA bar, floating WhatsApp widget
- `styles.css` — all styling, mobile-first with `min-width` media queries layered on top of base (small-screen) styles
- `script.js` — mobile nav toggle, smooth-scroll anchor handling, scroll-reveal animation (IntersectionObserver, progressively enhanced), sticky mobile CTA visibility, WhatsApp widget toggle, enquiry form validation + submission
- `favicon.svg`, `robots.txt`, `sitemap.xml` — SEO/metadata assets

## Running

Open `index.html` directly in a browser — no server or build process required.

## Notes

- Styling is driven by CSS custom properties defined in `:root` in `styles.css` (colors, spacing scale, radius, nav height, max width, motion easing). Reuse these variables rather than hardcoding new values so the palette/spacing stay consistent.
- The enquiry form (`#enquiryForm`) submits to FormSubmit.co via `fetch()` as JSON. The `FORM_ENDPOINT` in `script.js` points at `sharon.lim@hotmail.com` — no account/API key required, but the first submission triggers a one-time confirmation email that must be clicked before FormSubmit starts forwarding messages.
- Client-side validation (required fields + email regex) happens before any network call.
- Scroll-reveal and ensō-divider animations are added via JS classes at runtime (not baked into the HTML), so content stays fully visible with JavaScript disabled or `prefers-reduced-motion` set.
- The floating WhatsApp widget (`#whatsappWidget`) sits bottom-right; clicking it opens a panel of suggested queries that deep-link to `https://wa.me/6591551654` with a pre-filled message. The number is set via `WHATSAPP_NUMBER` in `script.js`.
- `index.html` includes `ProfessionalService` JSON-LD, Open Graph/Twitter tags, and a canonical URL pointed at the GitHub Pages URL below — update these if the site moves to a custom domain.

## Deployment

The site is deployed to GitHub Pages via GitHub Actions (see `.github/workflows`) at https://sharonyplim.github.io/marketing-agency/.
