import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Reino Unido y Europa · Venture | THE CORRIDOR BUILDER</title><meta name="description" content={"Conecta con el ecosistema de venture capital del Reino Unido y Europa."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Ecosistema de capital de riesgo del Reino Unido y Europa"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">RUTA 02 · REINO UNIDO Y EUROPA</p>
        <h1>Conecta con el ecosistema de venture capital del Reino Unido y Europa.</h1>
        <p className="lead">Para fundadores mexicanos e internacionales, startups que buscan capital, empresas que buscan inversionistas, fundadores que buscan socios estratégicos de venture y gestores de fondos emergentes.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Explorar oportunidades de venture capital</a>
          <a className="btn btn--outline" href="/es/precios?corridor=uk-venture">Ver servicios y precios</a>
        </div>
      </div>
    </section>

    <section id="servicios" className="mono-section">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Servicios</p>
          <h2>Qué puedes explorar en el ecosistema venture</h2>
        </div>
        <ul className="check-list" style={{"marginBottom": "36px"}}>
          <li>Mapeo del ecosistema de inversionistas</li>
          <li>Investigación de VC y fondos</li>
          <li>Identificación de inversionistas relevantes</li>
          <li>Alianzas de venture</li>
          <li>Facilitación de introducciones cuando sea apropiado</li>
          <li>Acceso al ecosistema del Reino Unido y Europa</li>
        </ul>

        <a className="pricing-entry" href="/es/precios?corridor=uk-venture"><span className="pricing-entry__index">02 / 04</span><span className="pricing-entry__label">Ver precios de Reino Unido + Venture</span><span className="pricing-entry__arrow">↗</span></a>

        <div className="ecosystems" style={{"marginTop": "48px"}}>
          <p className="eyebrow eyebrow-light">ECOSISTEMA EUROPEO DE CAPITAL DE RIESGO</p>
          <h3>Venture.Community</h3>
          <p className="ecosystems__intro">Un ecosistema de venture europeo y red profesional que conecta fundadores, especialistas e inversionistas. Ayudamos a los clientes a entender oportunidades relevantes y podemos facilitar conexiones apropiadas, sujetas a disponibilidad y consentimiento.</p>
          <a className="btn btn--gold" href="https://venture.community/" target="_blank" rel="noopener">Explorar Venture.Community ↗</a>
          <p className="note" style={{"marginTop": "20px"}}>Apoyamos investigación de ecosistema e introducciones apropiadas. No garantizamos inversión, acceso a inversionistas ni resultados de financiamiento.</p>
        </div>
      </div>
    </section>

    <section className="portal-contact">
      <div className="wrap" style={{"textAlign": "center"}}>
        <h2>¿Quieres explorar el ecosistema venture del Reino Unido y Europa?</h2>
        <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" style={{"marginTop": "16px"}}>Explorar oportunidades de venture capital</a>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explora el ecosistema</h2><div className="market-experience__items"><details><summary>¿Necesitas un mapa del ecosistema?</summary><p>El mapeo identifica fondos, redes y posibles puntos de entrada relevantes.</p></details><details><summary>¿Quieres prepararte para conversaciones?</summary><p>Sesión informativa del ecosistema ofrece una sesión enfocada; no garantiza inversión ni acceso a inversionistas.</p></details></div></div></section>
  </main>
    </>
  );
}
