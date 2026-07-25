# Momentum Marketing Consultancy

A single-page marketing consultancy website. Static HTML/CSS/JS with no framework, build step, or package manager.

![Screenshot of the Momentum Marketing Consultancy site](screenshot.png)

## Structure

- `index.html` — all markup: sticky nav, hero, testimonials, enquiry form, footer
- `styles.css` — all styling, mobile-first with `min-width` media queries layered on top of base (small-screen) styles
- `script.js` — mobile nav toggle, smooth-scroll anchor handling, enquiry form validation + submission

## Running

Open `index.html` directly in a browser — no server or build process required.

## Notes

- Styling is driven by CSS custom properties defined in `:root` in `styles.css` (colors, spacing scale, radius, nav height, max width). Reuse these variables rather than hardcoding new values so the palette/spacing stay consistent.
- The enquiry form (`#enquiryForm`) submits to FormSubmit.co via `fetch()` as JSON. The `FORM_ENDPOINT` in `script.js` points at `sharon.lim@hotmail.com` — no account/API key required, but the first submission triggers a one-time confirmation email that must be clicked before FormSubmit starts forwarding messages.
- Client-side validation (required fields + email regex) happens before any network call.

## Deployment

The site is deployed to GitHub Pages via GitHub Actions (see `.github/workflows`).
