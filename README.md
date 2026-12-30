# BathPlan Calculators — static site

Plain HTML/CSS/JS, no build step. Serve the folder root over HTTPS (any static host).

## Before launch — replace placeholders

1. **Domain** `bathplan.example` in `sitemap.xml` and `robots.txt` → your real domain.
2. **AdSense pub ID** in `ads.txt` (`pub-0000000000000000`) → your real `pub-XXXXXXXXXXXXXXXX`.
3. **Contact email** `hello@bathplan.example` (in `contact/`, `about/`, `privacy/`, and every lead form's `data-mailto`) → a real monitored inbox. Forms open a pre-filled email in the visitor's mail app until you connect a form/lead endpoint — swap the form `action`/JS handler then, and remove the "connect your lead-partner endpoint" note.
4. **Ad slots**: `.ad-slot` divs on tool pages reserve 280px height (CLS protection). Paste real AdSense code there if/when approved; keep them below the results, never above the fold.

## Pages

Homepage, 4 tool pages (each: tool → interpretation → formula/assumptions → FAQ with matching FAQPage JSON-LD + WebApplication schema → lead form), standalone `/faq` (15 Q&As, 5 categories, JSON-LD), `/about`, `/contact`, `/privacy`, 3 guides, `ads.txt`, `robots.txt`, `sitemap.xml`.

## Pre-AdSense checklist

- [ ] Placeholders above replaced; site live on HTTPS 2–3 weeks
- [ ] Homepage + tool pages indexed in Google
- [ ] Mobile check: tool visible above fold, tap targets ≥44px, LCP < 2.5s, CLS < 0.1
- [ ] No internal 404s (About/Contact/Privacy linked sitewide)
