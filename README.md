# ComplyChase AI — Design System

Static HTML/CSS front-end designs for [complychaseai.com](https://complychaseai.com). These files are design references and prototypes — the production app lives in [complychaseai/complychaseai.com](https://github.com/complychaseai/complychaseai.com).

## Pages

| Path | Description |
|------|-------------|
| [`landing/index.html`](landing/index.html) | Full marketing landing page with product copy, pricing, features, integrations, and FAQ |
| [`heroes/hero-white/index.html`](heroes/hero-white/index.html) | Hero panel — CSS particle animation |
| [`heroes/hero-gsap-docs/index.html`](heroes/hero-gsap-docs/index.html) | Hero panel — GSAP floating documents animation |

## Structure

```
css/
  base.css          Design tokens, typography, layout
  components.css    Buttons, cards, header, footer, pricing, FAQ
  hero-white.css    CSS-only hero animation
  hero-gsap.css     GSAP hero animation styles
  landing.css       Full landing page layout
js/
  hero-white.js     Particle generator
  hero-gsap.js      GSAP timeline + floating docs
```

## Product summary

**ComplyChase AI** is client document chasing software for UK accountants and bookkeepers.

- Collect AML, VAT, Self Assessment, and year-end documents via secure upload links
- Track expiry dates and send email reminders
- AI suggests document type and expiry — staff confirm before saving
- No client login required; private workspace storage
- Plans: Solo £29/mo · Practice £59/mo · Firm £129/mo · 14-day free trial

**Brand note:** ComplyChase AI is independent SaaS — not affiliated with JPMorgan Chase.

## Preview locally

Open any `index.html` in a browser, or serve the folder:

```bash
cd design
python3 -m http.server 8080
# http://localhost:8080/landing/
```

## License

Proprietary — ComplyChase AI.
