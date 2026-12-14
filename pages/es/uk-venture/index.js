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
          <a className="btn btn--outline" href="#servicios">Ver servicios</a>
        </div>
      </div>
    </section>

    <section id="servicios">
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

        <div className="service-grid">
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Mapeo</p>
            <h3>Búsqueda de socios</h3>
            <p>Un mapa enfocado de fondos, inversionistas, redes y puntos de entrada relevantes al ecosistema.</p>
            <div className="service-card__price">Desde $1,250</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=B%C3%BAsqueda%20de%20socios%20-%20solicitud%20de%20cotizaci%C3%B3n">Solicitar cotización</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Sesión informativa</p>
            <h3>Sesión informativa del ecosistema</h3>
            <p>Sesión enfocada para entender el ecosistema y prepararte para conversaciones relevantes.</p>
            <div className="service-card__price">$250 <small>· 45 min</small></div>
            <a className="btn btn--dark-outline" href="https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08" target="_blank" rel="noopener">Paga seguro</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Evaluación</p>
            <h3>Investigación y acceso al mercado</h3>
            <p>Revisión de posicionamiento, compatibilidad con el ecosistema y posibles siguientes pasos. La inversión nunca está garantizada.</p>
            <div className="service-card__price">Desde $1,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n">Solicitar cotización</a>
          </article>
        </div>

        <div className="ecosystems" style={{"marginTop": "48px"}}>
          <p className="eyebrow eyebrow-light">ECOSISTEMA EUROPEO DE CAPITAL DE RIESGO</p>
          <h3>Venture.Community</h3>
          <p className="ecosystems__intro">Un ecosistema de venture europeo y red profesional que conecta fundadores, especialistas e inversionistas. Ayudamos a los clientes a entender oportunidades relevantes y podemos facilitar conexiones apropiadas, sujetas a disponibilidad y consentimiento.</p>
          <a className="btn btn--gold" href="https://venture.community/" target="_blank" rel="noopener">Explorar Venture.Community ↗</a>
          <p className="note" style={{"color": "#a9bac2", "marginTop": "20px"}}>Apoyamos investigación de ecosistema e introducciones apropiadas. No garantizamos inversión, acceso a inversionistas ni resultados de financiamiento.</p>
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
