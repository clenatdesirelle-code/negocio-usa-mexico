# THE CORRIDOR BUILDER — Website V2

International Market Access & Business Development
By CAAFRAL LLC

## Structure

- `/` — Spanish homepage (default)
- `/en/` — English homepage
- `/es/mexico-to-usa` — Portal México → USA
- `/es/uk-venture` — Portal UK & Europe Venture
- `/es/middle-east` — Portal Middle East (Mouj)
- `/es/usa-to-mexico` — Portal USA → Mexico (Jorge)
- Matching `/en/...` routes
- `/es/nosotros` and `/en/about-us` — bilingual About Us portal

## Deploy

This is a static site. Deploy the entire folder to Vercel (same project as before).

The legacy `cross_border_business_caafral_v1.html` address redirects to the
Spanish homepage.

Each About Us route contains only its own language. Keep the two translations
in sync when editing.

The static frontend is organized into `css/main.css` (shared design tokens,
layout and components), `css/home.css`, `css/portals.css`, `css/about.css`,
`css/demo.css`, and `js/` (navigation and the interactive demo). Page templates
remain in `en/`, `es/`, and the Spanish root homepage. Approved portraits live
in `images/jorge-bw.jpg` and `images/clenat-bw.png`.

The shared navigation is generated from `src/frontend/components/header.js`
and `src/frontend/i18n/navigation.js`. After editing either file, run
`node scripts/generate-headers.js` and commit the resulting HTML. Run
`node scripts/generate-headers.js --check` to detect stale generated headers.
The output remains static, so Vercel does not require a build step or a
JavaScript-enabled browser to render navigation. The rest of the page content
is still maintained in the existing localized HTML files.

No NestJS server is included: the current site has no server-side enquiry
processing and deploys as static files on Vercel. Introduce a separate API
only when there is a real backend requirement, without changing these routes.

The site uses native Spanish and English pages. Translation opt-out attributes
and the Google notranslate directive request that browsers leave the interface
unchanged; browser extensions may not honor them.

## Stripe links (do not change)

Fixed-price services link to checkout directly. For services priced "from",
request and agree on the scope and final quotation before sending the
appropriate payment link; never send a buyer directly to an unconfirmed charge.

- Commercial Representation: https://buy.stripe.com/8x29AMgWU5x275f6ajg7e05
- Market Entry Project: https://buy.stripe.com/bJe00c6ig9Ni0GRbuDg7e07
- Qualified Business Introduction: https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02
- Research & Market Access: https://buy.stripe.com/8x27sE220bVqexH42bg7e03
- Partner Discovery: https://buy.stripe.com/14A6oAeOM6B6ahr1U3g7e04
- Ecosystem Briefing: https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08

## WhatsApp

https://wa.me/525531384528

Email: business@caafral.com

## Portal images

Replace the four files in `/images/`, or update the portal-specific
`.portal-hero__image` paths in `css/portals.css`. Hero motion respects the
visitor's reduced-motion preference. No partner logo is represented.

## Interactive demo

Located on both homepages (`#demo`). The step-by-step comparison illustrates
potential time and coordination-cost savings, not guaranteed results.
