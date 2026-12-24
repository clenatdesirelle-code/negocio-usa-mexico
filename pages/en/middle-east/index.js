import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Middle East · Mouj Solutions | THE CORRIDOR BUILDER</title><meta name="description" content={"Expand into the Middle East with our contractual partner Mouj Solutions."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Middle East — Dubai, UAE, Saudi Arabia"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">PATHWAY 03 · MIDDLE EAST / MENA</p>
        <h1>Expand your business into the Middle East.</h1>
        <p className="lead">Through our contractual partnership with Mouj Solutions, businesses can explore market strategy and digital growth expertise for the Middle East.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Discover our Middle East partner</a>
          <a className="btn btn--outline" href="#partner">View partner profile</a>
        </div>
      </div>
    </section>

    <section id="partner" className="pathway--dark">
      <div className="wrap">
        <p className="eyebrow" style={{"color": "var(--gold-light)"}}>CONTRACTUAL PARTNER</p>
        <div className="partner-card">
          <img className="partner-card__portrait" src="/images/farzana.jpg" alt="Farzana" width="1400" height="349" />
          <div>
            <h3>Mouj Solutions</h3>
            <p className="partner-card__tagline">Your gateway to business growth in the Middle East.</p>
            <details className="partner-details"><summary>Partner capabilities and scope</summary><div className="partner-details__body">
            <p>Mouj Solutions provides market and digital growth capabilities. Businesses considering entry or expansion can explore this expertise through our partnership, with the scope agreed directly for each project.</p>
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
            <p style={{"fontSize": "13px", "color": "#becbd0", "marginBottom": "20px"}}>Mouj Solutions delivers its own specialist services. CAAFRAL / The Corridor Builder supports business development and coordination through the partnership. Scope, delivery and commercial terms are confirmed with the relevant provider before work begins.</p>
            </div></details>
            <div className="actions" style={{"marginTop": "0"}}>
              <a className="btn btn--gold" href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Official Mouj Solutions website ↗</a>
              <a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Discuss a Middle East project</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explore with Mouj Solutions</h2><div className="market-experience__items"><details><summary>What does the partner provide?</summary><p>Mouj Solutions offers market strategy and specialist digital growth services.</p></details><details><summary>How is a project agreed?</summary><p>Scope, delivery and terms are confirmed with the relevant provider before work begins.</p></details></div></div></section>
  </main>
    </>
  );
}
