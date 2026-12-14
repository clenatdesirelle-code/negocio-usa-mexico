import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Mexico → United States | THE CORRIDOR BUILDER</title><meta name="description" content={"Expand your Mexican business into the United States. Explore market access, partners, distributors and business ecosystems."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Mexico to United States market"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">PATHWAY 01 · MEXICO → UNITED STATES</p>
        <h1>Expand your Mexican business into the United States.</h1>
        <p className="lead">For Mexican companies, exporters, manufacturers, technology businesses and entrepreneurs ready to explore customers, distributors and commercial partners in the United States.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Connect with opportunities in the United States</a>
          <a className="btn btn--outline" href="#servicios">Explore services</a>
        </div>
      </div>
    </section>

    <section id="servicios">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>What you can explore in the US market</h2>
        </div>
        <ul className="check-list" style={{"marginBottom": "36px"}}>
          <li>US market access</li>
          <li>Export development</li>
          <li>US partner discovery</li>
          <li>Distributor and buyer identification</li>
          <li>Business introductions</li>
          <li>Commercial partnerships</li>
          <li>Connections to the US business ecosystem</li>
          <li>International business development</li>
        </ul>

        <div className="service-grid">
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Discovery</p>
            <h3>Partner Discovery</h3>
            <p>Define target profiles, research relevant US companies and receive a findings report.</p>
            <div className="service-card__price">From $1,250</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Partner%20Discovery%20-%20quotation%20request">Request a quotation</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Research</p>
            <h3>Research & Market Access</h3>
            <p>Assess market context, relevant players, entry considerations and practical next steps.</p>
            <div className="service-card__price">From $1,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Research%20and%20Market%20Access%20-%20quotation%20request">Request a quotation</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Representation</p>
            <h3>Commercial Representation</h3>
            <p>Ongoing commercial development and partner coordination under a defined mandate.</p>
            <div className="service-card__price">From $1,500<small> / month</small></div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Commercial%20Representation%20-%20quotation%20request">Request a quotation</a>
          </article>
        </div>

        <div className="ecosystems">
          <p className="eyebrow eyebrow-light">NETWORK EXPERIENCE</p>
          <h3>US business and venture ecosystems</h3>
          <p className="ecosystems__intro">Experience across technology, innovation, founder communities, startup development, venture capital education and leadership networks helps us understand where relevant opportunities may exist. These independent ecosystems are not presented as commercial partners or endorsers.</p>
          <div className="ecosystems__grid">
            <a className="ecosystem-link" href="https://actonline.org/" target="_blank" rel="noopener"><strong>ACT — The App Association</strong><span>Technology, innovation and small business advocacy</span></a>
            <a className="ecosystem-link" href="https://fi.co/" target="_blank" rel="noopener"><strong>Founder Institute</strong><span>Founder community and startup development</span></a>
            <a className="ecosystem-link" href="https://decilegroup.com/" target="_blank" rel="noopener"><strong>Decile Group / VC Lab</strong><span>Venture capital education and fund formation</span></a>
            <a className="ecosystem-link" href="https://www.joinopenroom.com/" target="_blank" rel="noopener"><strong>Open Room</strong><span>Founder and operator community</span></a>
            <a className="ecosystem-link" href="https://lvlup.vc/" target="_blank" rel="noopener"><strong>LvlUp Ventures</strong><span>Startup development and go-to-market ecosystem</span></a>
            <a className="ecosystem-link" href="https://aspireleaders.org/" target="_blank" rel="noopener"><strong>Aspire</strong><span>Entrepreneurship and leadership community</span></a>
          </div>
        </div>
        <p className="note">Introductions depend on relevance, availability and mutual consent. Access and commercial outcomes are not guaranteed.</p>
      </div>
    </section>

    <section className="portal-contact">
      <div className="wrap" style={{"textAlign": "center"}}>
        <h2>Ready to explore the US market?</h2>
        <p className="muted" style={{"maxWidth": "560px", "margin": "0 auto 24px"}}>Tell us your objective and we will help you explore the right path.</p>
        <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener">Connect with opportunities in the United States</a>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explore your pathway</h2><div className="market-experience__items"><details><summary>Looking for buyers or distributors?</summary><p>Partner Discovery helps identify profiles and companies relevant to your objective.</p></details><details><summary>Need to understand the market?</summary><p>Research &amp; Market Access covers the context, relevant players and entry considerations.</p></details></div></div></section>
  </main>
    </>
  );
}
