import Head from "next/head";
import CorridorMarquee from "../../components/CorridorMarquee";
import PromotionalVideo from "../../components/PromotionalVideo";
import GlobalNetwork from "../../components/GlobalNetwork";

export default function Page() {
  return (
    <>
      <Head><title>THE CORRIDOR BUILDER | International Business Development</title><meta name="description" content={"Connect with the right people to move your business forward. International market access across Mexico, the United States, the UK, Europe and the Middle East."} /></Head>
      <main>
    <section className="hero" id="home"><div className="wrap home-hero"><div className="home-hero__content">
      <p className="eyebrow eyebrow-light">International business development</p>
      <h1>Connect with the markets and people that can move your business forward.</h1>
      <p className="hero__copy">Access new markets, identify business partners and develop international opportunities with on-the-ground support and a cross-border professional network.</p>
      <p className="hero__statement">Less time searching for contacts. More time developing opportunities.</p>
      <div className="actions"><a className="btn btn--gold" href="/en/pricing">View Services &amp; Pricing</a><a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Contact Jorge on WhatsApp</a></div>
      <p className="home-geography">Mexico · United States · United Kingdom · Europe · Middle East</p>
    </div><PromotionalVideo english /></div></section>
    <CorridorMarquee english />
    <section className="home-services mono-section" id="servicios"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Professional services · Priced in USD</p><h2>From a qualified business introduction to a complete market-entry project.</h2><p>Services for companies that need relevant contacts, research, market access and international business development.</p><p className="price-range">Services starting at $250, with larger projects from $4,500.</p></div>
      <a className="pricing-entry" href="/en/pricing"><span className="pricing-entry__index">01 / 04</span><span className="pricing-entry__label">Explore pricing by corridor</span><span className="pricing-entry__arrow">↗</span></a>
    </div></section>
    <section className="home-corridors" id="pathways"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Four markets · One platform</p><h2>Explore where you can grow your business.</h2></div>
      <div className="corridor-grid">
        <article className="corridor-card"><img src="/images/mexico.jpeg" width="1536" height="1024" alt="" loading="lazy" /><div><p className="eyebrow">01 · Mexico → United States</p><h3>Take your Mexican business into the United States.</h3><p>Identify buyers, distributors, suppliers and business partners to develop your presence in the US market.</p><a href="/en/mexico-to-usa">Explore Market →</a></div></article>
        <article className="corridor-card"><img src="/images/uk-europe.jpeg" width="2048" height="945" alt="" loading="lazy" /><div><p className="eyebrow">02 · United Kingdom &amp; Europe</p><h3>Connect with the UK and European venture ecosystem.</h3><p>Explore funds, investors, professional networks and partnership opportunities.</p><a href="/en/uk-venture">Explore Ecosystem →</a></div></article>
        <article className="corridor-card"><img src="/images/usa-mexico.jpeg" width="1000" height="667" alt="" loading="lazy" /><div><p className="eyebrow">03 · United States → Mexico</p><h3>Your gateway to the Mexican market.</h3><p>Identify manufacturers, suppliers, distributors and commercial opportunities with local support.</p><a href="/en/usa-to-mexico">Discover Mexico →</a></div></article>
        <article className="corridor-card"><img src="/images/middle-east.jpeg" width="1920" height="1080" alt="" loading="lazy" /><div><p className="eyebrow">04 · Middle East / MENA</p><h3>Explore expansion opportunities in the Middle East.</h3><p>Discover the capabilities of network contact Mouj Solutions in market strategy, research and digital growth.</p><a href="/en/middle-east">Explore the Middle East →</a></div></article>
      </div>
    </div></section>
    <section className="demo-section demo-teaser" id="demo"><div className="wrap">
      <div className="section-head"><p className="eyebrow eyebrow-light">One coordinated pathway</p><h2>Less time coordinating. More time growing.</h2><p>Compare a fragmented approach with one coordinated point of contact and a defined scope.</p></div>
      <a className="btn btn--gold" href="/en/demo">Explore interactive demo ↗</a>
    </div></section>
    <section className="home-team" id="about"><div className="wrap">
      <div className="section-head"><p className="eyebrow">The people behind the platform</p><h2>Mexican market experience. International perspective.</h2></div>
      <div className="team-preview"><article><span className="team-portrait"><img className="portrait-image portrait-image--jorge" src="/images/jorge-corporate.jpg" alt="Jorge — Mexico Business Operations & Commercial Network" width="956" height="1276" loading="lazy" /></span><div><h3>Jorge</h3><p>Around 30 years of practical commercial experience in Mexico, import, export, retail and local business relationships.</p></div></article><article><span className="team-portrait"><img className="portrait-image" src="/images/clenat-bw.png" alt="Clénat — Founder, CAAFRAL LLC" width="3344" height="1882" loading="lazy" /></span><div><h3>Clénat Desirelle BK (Daisy)</h3><p>International business development, multicultural experience, fluency in four languages and knowledge of business and startup ecosystems.</p></div></article></div>
      <p className="team-summary">Two complementary perspectives connecting markets and developing opportunities.</p><a className="btn btn--dark-outline" href="/en/about-us">Meet the Team</a>
    </div></section>
    <GlobalNetwork english />
    <section className="home-contact" id="contact"><div className="wrap">
      <p className="eyebrow">Relevant contacts · Focused research · Direct coordination</p><h2>Which market are you ready to develop?</h2>
      <p>Tell us what you need: a business introduction, partner discovery, market research, commercial representation or a complete market-entry project.</p>
      <p><strong>Start with the right service and move forward with a clearly defined scope.</strong></p>
      <div className="actions"><a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener">Contact Jorge on WhatsApp</a><a className="btn" href="/en/pricing">View Services &amp; Pricing</a><a className="btn btn--dark-outline" href="mailto:business@caafral.com">Contact CAAFRAL LLC</a></div>
    </div></section>
  </main>
    </>
  );
}
