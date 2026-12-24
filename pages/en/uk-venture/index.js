import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>UK &amp; Europe · Venture | THE CORRIDOR BUILDER</title><meta name="description" content={"Connect with the venture capital ecosystem in the UK and Europe."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="UK and European venture ecosystem"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">PATHWAY 02 · UK &amp; EUROPE</p>
        <h1>Connect with the venture capital ecosystem in the UK and Europe.</h1>
        <p className="lead">For Mexican and international founders, startups seeking capital, businesses seeking investors, founders seeking strategic venture partners and emerging fund managers.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Explore venture capital opportunities</a>
          <a className="btn btn--outline" href="/en/pricing?corridor=uk-venture">View services &amp; pricing</a>
        </div>
      </div>
    </section>

    <section id="servicios" className="mono-section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>What you can explore in the venture ecosystem</h2>
        </div>
        <ul className="check-list" style={{"marginBottom": "36px"}}>
          <li>Investor ecosystem mapping</li>
          <li>Venture capital and fund research</li>
          <li>Identification of relevant investors</li>
          <li>Venture partnerships</li>
          <li>Facilitation of introductions when appropriate</li>
          <li>Access to the UK and European ecosystem</li>
        </ul>

        <a className="pricing-entry" href="/en/pricing?corridor=uk-venture"><span className="pricing-entry__index">02 / 04</span><span className="pricing-entry__label">View UK + Venture pricing</span><span className="pricing-entry__arrow">↗</span></a>

        <div className="ecosystems" style={{"marginTop": "48px"}}>
          <p className="eyebrow eyebrow-light">EUROPEAN VENTURE ECOSYSTEM</p>
          <h3>Venture.Community</h3>
          <p className="ecosystems__intro">A European venture ecosystem and professional network connecting founders, specialists and investors. We help clients understand relevant opportunities and may facilitate appropriate connections, subject to availability and consent.</p>
          <a className="btn btn--gold" href="https://venture.community/" target="_blank" rel="noopener">Explore Venture.Community ↗</a>
          <p className="note" style={{"marginTop": "20px"}}>We support ecosystem research and appropriate introductions. We do not guarantee investment, investor access or funding outcomes.</p>
        </div>
      </div>
    </section>

    <section className="portal-contact">
      <div className="wrap" style={{"textAlign": "center"}}>
        <h2>Want to explore the UK and European venture ecosystem?</h2>
        <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" style={{"marginTop": "16px"}}>Explore venture capital opportunities</a>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explore the ecosystem</h2><div className="market-experience__items"><details><summary>Need an ecosystem map?</summary><p>Mapping identifies relevant funds, networks and potential entry points.</p></details><details><summary>Preparing for conversations?</summary><p>Ecosystem Briefing offers a focused session; it does not guarantee investment or investor access.</p></details></div></div></section>
  </main>
    </>
  );
}
