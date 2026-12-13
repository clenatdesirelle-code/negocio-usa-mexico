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

The bilingual frontend is a static site with no frontend compile step. Deploy
the site files to Vercel. The NestJS API lives in `/backend` and must be
deployed as a separate Node.js service for the enquiry forms to work.

Run the local integrity tests with `python3 -m unittest discover -s tests -v`.
For a local browser preview, run `python3 -m http.server 8000` from the project
root and open `http://localhost:8000`.

The legacy `cross_border_business_caafral_v1.html` address redirects to the
Spanish homepage.

Each About Us route contains only its own language. Keep the two translations
in sync when editing.

The static frontend is organized into `css/main.css` (shared design tokens,
layout and components), `css/home.css`, `css/portals.css`, `css/about.css`,
`css/demo.css`, and `js/`. `js/components.js` renders the shared header and
footer; `js/main.js` handles navigation and language switching, and `js/demo.js`
drives the interactive demo. `js/contact-form.js` submits enquiries.
Page-specific native-language content remains in `en/`, `es/`, and the Spanish
root homepage. Approved portraits live in `images/jorge-bw.jpg` and
`images/clenat-bw.png`.

Load `js/components.js` in each page's head so the shared header is rendered
before the page content. The homepage demo initializes before the sections
below it to prevent contact links from shifting as the demo loads.

The homepages include bilingual enquiry forms that submit to
the NestJS API at `POST /api/enquiries`. The API validates submissions, limits
requests, and emails them to the configured recipient; it does not store them.

## Enquiry API

1. In `backend/`, run `npm install`.
2. Copy `.env.example` to `.env` and configure SMTP credentials, `MAIL_FROM`,
   `MAIL_TO`, and the frontend origin(s) in `FRONTEND_ORIGIN`.
3. Run `npm run start:dev` locally or `npm run build && npm run start:prod` in
   production. Serve the static site locally on port 8000 for the example CORS
   setting. The API health check is `GET /api/health`.
4. When the API is deployed on a separate domain, update the `data-endpoint`
   on both homepage enquiry forms to the full `https://.../api/enquiries` URL.
   Configure `FRONTEND_ORIGIN` to allow the deployed frontend origin.

Submissions return `503` until SMTP settings are provided. Keep `.env` out of
version control; only the placeholder `.env.example` belongs in the repository.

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
