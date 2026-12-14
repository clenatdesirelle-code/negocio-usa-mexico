import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>USA → Mexico | THE CORRIDOR BUILDER</title><meta name="description" content={"Your gateway to the Mexican market. Connect with manufacturers, distributors, media and business networks in Mexico with Jorge."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Gateway to the Mexican market"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">PATHWAY 04 · UNITED STATES → MEXICO</p>
        <h1>Your gateway to the Mexican market.</h1>
        <p className="lead">For manufacturers, brands, technology and entertainment businesses, TV and film producers, advertising agencies and companies seeking suppliers or distributors in Mexico.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">CONTACT JORGE ON WHATSAPP</a>
          <a className="btn btn--outline" href="#jorge">Meet Jorge</a>
        </div>
      </div>
    </section>

    <section>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">What you can explore</p>
          <h2>Relationships and opportunities in Mexico</h2>
        </div>
        <ul className="check-list" style={{"marginBottom": "40px"}}>
          <li>Mexican manufacturers</li>
          <li>Industrial partners</li>
          <li>Local distributors</li>
          <li>Import and export relationships</li>
          <li>Product sourcing</li>
          <li>Commercial partners</li>
          <li>Technology networks</li>
          <li>Television and media contacts</li>
          <li>Production and casting relationships</li>
          <li>Advertising agencies</li>
          <li>Brand and entertainment opportunities</li>
        </ul>

        <div className="service-grid">
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Introduction</p>
            <h3>Qualified Business Introduction</h3>
            <p>A relevant, mutually agreed introduction based on your business objective and target profile.</p>
            <div className="service-card__price">$350</div>
            <a className="btn btn--dark-outline" href="https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02" target="_blank" rel="noopener">Pay securely</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Research</p>
            <h3>Research & Market Access</h3>
            <p>Focused research on the Mexican market, relevant players and practical entry considerations.</p>
            <div className="service-card__price">From $1,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Research%20and%20Market%20Access%20-%20quotation%20request">Request a quotation</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Project</p>
            <h3>Market Entry Project</h3>
            <p>A tailored project for partner outreach, market access and commercial development.</p>
            <div className="service-card__price">From $4,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Market%20Entry%20Project%20-%20quotation%20request">Request a quotation</a>
          </article>
        </div>
      </div>
    </section>

    <section id="jorge" className="portal-profile-section">
      <div className="wrap">
        <p className="eyebrow">MEXICO BUSINESS LEAD</p>
        <h2>Jorge — a practical connection to Mexico’s business ecosystem</h2>
        <div className="profile">
          <div className="profile__identity">
            <div>
              <div className="profile__photo"><img className="portrait-image" src="/images/jorge-bw.jpg" alt="Jorge — Mexico Business Operations & Commercial Network" width="864" height="1152" loading="lazy" /></div>
              <h3>Jorge</h3>
              <p>Mexico Business & Industry Network</p>
            </div>
            <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" style={{"width": "100%"}}>CONTACT JORGE ON WHATSAPP</a>
          </div>
          <div className="profile__bio">
            <p>Jorge brings practical experience in international import and export operations involving the United States and China. He has worked on imports and exports of electric scooters and related products, international sourcing and commercial operations. He has professional experience with Honey Whale and relationships across Mexican industry and business networks, including media, television, entertainment and commercial contacts.</p>
            <p>His experience is presented accurately without implying unverified titles, ownership, years of experience or formal partnerships with major brands.</p>
            <a className="btn btn--dark-outline" href="https://honeywhale.com.mx/" target="_blank" rel="noopener" style={{"marginTop": "8px"}}>Discover Honey Whale ↗</a>
            <div className="sector-row">
              <span className="sector-chip">Manufacturing and industry</span>
              <span className="sector-chip">Technology</span>
              <span className="sector-chip">Trade and sourcing</span>
              <span className="sector-chip">Media and television</span>
              <span className="sector-chip">Film and production</span>
              <span className="sector-chip">Brands and advertising</span>
            </div>
          </div>
        </div>
        <p className="note" style={{"marginTop": "28px"}}>Introductions are coordinated only when relevant and mutually agreed. Professional relationships do not imply formal endorsements or partnerships; no supplier, contract, sale or market entry outcome is guaranteed.</p>
      </div>
    </section>

    <section className="portal-contact">
      <div className="wrap" style={{"textAlign": "center"}}>
        <h2>Want to enter the Mexican market?</h2>
        <p className="muted" style={{"maxWidth": "520px", "margin": "0 auto 20px"}}>Talk directly with Jorge on WhatsApp.</p>
        <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener">CONTACT JORGE ON WHATSAPP</a>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explore opportunities in Mexico</h2><div className="market-experience__items"><details><summary>Looking for manufacturers or distributors?</summary><p>Talk to Jorge about your objective and the profiles you need to identify.</p></details><details><summary>How do introductions work?</summary><p>They are coordinated when relevant and mutually agreed; no outcome is guaranteed.</p></details></div></div></section>
  </main>
    </>
  );
}
