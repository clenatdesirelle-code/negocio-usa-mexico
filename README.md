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

Deploy the entire folder to Vercel (same project as before). The site is static
apart from the customer assistant's Vercel function.

The legacy `cross_border_business_caafral_v1.html` address redirects to the
Spanish homepage.

Each About Us route contains only its own language. Keep the two translations
in sync when editing.

The static frontend is organized into `css/main.css` (shared design tokens,
layout and components), `css/home.css`, `css/portals.css`, `css/about.css`,
`css/demo.css`, and `js/` (navigation and the interactive demo). Page templates
remain in `en/`, `es/`, and the Spanish root homepage. Approved portraits live
in `images/jorge-bw.jpg` and `images/clenat-bw.png`.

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

Replace the four files in `/images/`, or update the portal-specific
`.portal-hero__image` paths in `css/portals.css`. Hero motion respects the
visitor's reduced-motion preference. No partner logo is represented.

## Interactive demo

Located on both homepages (`#demo`). The step-by-step comparison illustrates
potential time and coordination-cost savings, not guaranteed results.

## Customer assistant

The bilingual assistant appears on every page and sends one question at a time
to `/api/assistant`; it does not retain conversation history or automatically
send questions to the team. WhatsApp and email remain available for human help.
Questions are sent to Anthropic, so update the site's privacy disclosures as
appropriate before enabling the assistant.

To enable it on Vercel:

1. Create a new Anthropic API key and a dedicated Upstash Redis database.
2. Set `ANTHROPIC_API_KEY`, `UPSTASH_REDIS_REST_URL`, and
   `UPSTASH_REDIS_REST_TOKEN` as Vercel environment variables for the desired
   environments. Never put keys in frontend code or commit them. Optionally set
   `ANTHROPIC_MODEL` to a Messages API model available to your account; the
   default is `claude-opus-5-5`.
3. Redeploy and try a question in each language. Configure Anthropic spending
   limits and monitor usage.

The function fails closed if configuration, the client IP, or Redis is
unavailable. Redis enforces at most 10 requests per IP per hour and 300 requests
across the deployment per rolling 24-hour window; requests are counted before
calling Anthropic, including failed provider calls. IP addresses are hashed for
the temporary Redis keys. These limits reduce abuse but do not replace provider
spending limits or Vercel firewall protections. The function relies on Vercel's
trusted `x-forwarded-for` header; do not expose it behind an untrusted proxy.
The assistant requires Vercel Functions and will not work on a static-only host.
