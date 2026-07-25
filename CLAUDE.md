# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page marketing consultancy website. Static HTML/CSS/JS with no framework, build step, or package manager.

- `index.html` — all markup: sticky nav, hero, testimonials, enquiry form, footer
- `styles.css` — all styling, mobile-first with `min-width` media queries layered on top of base (small-screen) styles
- `script.js` — mobile nav toggle, smooth-scroll anchor handling, enquiry form validation + submission

## Running

Open `index.html` directly in a browser — no server or build process required.

## Architecture notes

- Styling is driven by CSS custom properties defined in `:root` in `styles.css` (colors, spacing scale, radius, nav height, max width). Reuse these variables rather than hardcoding new values so the palette/spacing stay consistent.
- The enquiry form in `index.html` (`#enquiryForm`) submits to FormSubmit.co via `fetch()` as JSON from `script.js`. `FORM_ENDPOINT` in `script.js` is `https://formsubmit.co/ajax/sharon.lim@hotmail.com` — no account/API key required, but the first submission triggers a one-time confirmation email that must be clicked before FormSubmit starts forwarding messages.
- Client-side validation (required fields + email regex) happens in `script.js` before any network call; each form field has a paired `.form__error` element (e.g. `#nameError`) that validation writes into.
- Nav links and the hero CTA are plain anchor links (`href="#id"`); `script.js` intercepts clicks on any `a[href^="#"]` to smooth-scroll via `scrollIntoView`, and closes the mobile nav menu on link click.
