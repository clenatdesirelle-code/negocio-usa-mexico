import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Middle East · Mouj Solutions | THE CORRIDOR BUILDER</title><meta name="description" content={"Explore Middle East opportunities and our network contact Mouj Solutions."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Middle East — Dubai, UAE, Saudi Arabia"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">PATHWAY 03 · MIDDLE EAST / MENA</p>
        <h1>Expand your business into the Middle East.</h1>
        <p className="lead">Explore market strategy and digital growth expertise for the Middle East, including our network contact Mouj Solutions.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Discuss Middle East opportunities</a>
          <a className="btn btn--outline" href="#partner">View network contact</a>
        </div>
      </div>
    </section>

    <section id="partner" className="pathway--dark mono-section">
      <div className="wrap">
        <p className="eyebrow">NETWORK CONTACT / AFFILIATION</p>
        <div className="partner-card">
          <img className="partner-card__portrait" src="/images/farzana.jpg" alt="Farzana" width="1400" height="349" />
          <div>
            <h3>Mouj Solutions</h3>
            <p className="partner-card__tagline">Your gateway to business growth in the Middle East.</p>
            <details className="partner-details"><summary>Capabilities and scope</summary><div className="partner-details__body">
            <p>Mouj Solutions offers market and digital growth capabilities. It is a network contact; this affiliation does not imply a formal partnership.</p>
            <ul className="check-list">
              <li>Go-to-market and market entry strategy</li>
              <li>Market, buyer and lead research</li>
              <li>AI visibility / GEO and SEO</li>
              <li>Google and Meta advertising</li>
              <li>Lead generation</li>
              <li>Digital growth strategy</li>
            </ul>
            <div className="region-tags">
              <span>Dubai</span>
              <span>United Arab Emirates</span>
              <span>Abu Dhabi</span>
              <span>Saudi Arabia</span>
              <span>Wider MENA</span>
            </div>
            <p style={{"fontSize": "13px", "marginBottom": "20px"}}>Mouj Solutions operates independently. Scope, delivery and commercial terms are confirmed with the relevant provider before work begins.</p>
            </div></details>
            <div className="actions" style={{"marginTop": "0"}}>
              <a className="btn btn--gold" href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Official Mouj Solutions website ↗</a>
              <a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Discuss a Middle East project</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explore Mouj Solutions</h2><div className="market-experience__items"><details><summary>What does Mouj Solutions offer?</summary><p>Mouj Solutions offers market strategy and specialist digital growth services.</p></details><details><summary>How is a project agreed?</summary><p>Scope, delivery and terms are confirmed with the relevant provider before work begins.</p></details></div></div></section>
  </main>
    </>
  );
}
