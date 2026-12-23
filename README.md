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

Deploy the repository to Vercel with the Next.js framework preset and
`npm run build`. The pages are prerendered; `/api/assistant` is a server-side
Next.js API route. `vercel.json` sets the framework and build command explicitly
so an earlier static-site preset does not skip the Next.js build. Node.js 20.9
or newer is required.

For local development run `npm ci` followed by `npm run dev`. Run `npm test`
for the assistant tests, and `npm run build` followed by
`python3 -m unittest discover -s tests -v` to check the rendered pages.

The legacy `cross_border_business_caafral_v1.html` address redirects to the
Spanish homepage.

Each About Us route contains only its own language. Keep the two translations
in sync when editing.

Next.js page components are in `pages/`, with shared header and footer components
in `components/`. Styles are in `css/`, and browser scripts and images are in
`public/js/` and `public/images/`. Keep the two language versions in sync.

No NestJS server or server-side enquiry processing is included.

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

Replace the four files in `public/images/`, or update the portal-specific
`.portal-hero__image` paths in `css/portals.css`. Portal hero images are
stationary. No partner logo is represented.

Jorge's portrait is shared at `public/images/jorge-corporate.jpg`; its color
and circular crop are controlled in `css/luxury.css`.
The decorative section diamonds animate only when reduced motion is not requested.
The homepage services, demo teaser, and contact sections use the architectural
gateway, global corridors, and network connections backgrounds respectively.
Their optimized images are in `public/images/`; overlays and positioning are
controlled in `css/luxury.css`.

## Interactive demo

Located on both homepages (`#demo`). The step-by-step comparison illustrates
potential time and coordination-cost savings, not guaranteed results.

## Customer assistant

The bilingual assistant appears on every page and sends one question at a time
to `/api/assistant`; it does not retain conversation history or automatically
send questions to the team. WhatsApp and email remain available for human help.
Questions are sent directly to Anthropic. Update the site's privacy disclosures
as appropriate before enabling the assistant.

To enable it on Vercel:

1. Set `ANTHROPIC_API_KEY` in Vercel for the desired environments. Never put
   the key in frontend code or commit it. Claude Opus 5.5 is used with low
   effort and a 2,048-token output limit, including thinking tokens.
2. Redeploy and try a question in each language. If the assistant returns 503,
   check Vercel function logs for a missing key or Anthropic error.

The assistant has no application-level rate limiting. Configure Anthropic
spending limits, monitor usage, and consider Vercel firewall protections to
reduce abuse and unexpected costs.
The assistant requires a Next.js server or Vercel Functions and will not work on
a static-only host.
