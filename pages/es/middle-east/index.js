import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Medio Oriente · Mouj Solutions | THE CORRIDOR BUILDER</title><meta name="description" content={"Expande tu negocio hacia Medio Oriente con nuestro socio contractual Mouj Solutions."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Medio Oriente — Dubái, Emiratos Árabes Unidos y Arabia Saudita"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">RUTA 03 · MEDIO ORIENTE / MENA</p>
        <h1>Expande tu negocio hacia Medio Oriente.</h1>
        <p className="lead">A través de nuestra asociación contractual con Mouj Solutions, las empresas pueden explorar estrategia de mercado y experiencia de crecimiento digital para Medio Oriente.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Descubre nuestro socio en Medio Oriente</a>
          <a className="btn btn--outline" href="#partner">Ver perfil del socio</a>
        </div>
      </div>
    </section>

    <section id="partner" className="pathway--dark">
      <div className="wrap">
        <p className="eyebrow" style={{"color": "var(--gold-light)"}}>SOCIO CONTRACTUAL</p>
        <div className="partner-card">
          <img className="partner-card__portrait" src="/images/farzana.jpg" alt="Farzana" width="1400" height="349" />
          <div>
            <h3>Mouj Solutions</h3>
            <p className="partner-card__tagline">Tu puerta de entrada al crecimiento de negocios en Medio Oriente.</p>
            <details className="partner-details"><summary>Capacidades y alcance del socio</summary><div className="partner-details__body">
            <p>Mouj Solutions aporta capacidades de mercado y crecimiento digital entregadas por el socio. Las empresas que consideran entrada o expansión pueden explorar este experiencia a través de nuestra asociación, con el alcance del servicio acordado directamente para cada proyecto.</p>
            <ul className="check-list">
              <li>Estrategia comercial y de entrada al mercado</li>
              <li>Investigación de mercado, compradores y prospectos</li>
              <li>Visibilidad en IA / GEO y SEO</li>
              <li>Publicidad en Google y Meta</li>
              <li>Generación de prospectos</li>
              <li>Estrategia de crecimiento digital</li>
            </ul>
            <div className="region-tags">
              <span>Dubái</span>
              <span>Emiratos Árabes Unidos</span>
              <span>Abu Dhabi</span>
              <span>Arabia Saudita</span>
              <span>Resto de Medio Oriente y norte de África</span>
            </div>
            <p style={{"fontSize": "13px", "color": "#becbd0", "marginBottom": "20px"}}>Mouj Solutions entrega sus propios servicios especializados. CAAFRAL / The Corridor Builder apoya el desarrollo de negocios y la coordinación a través de la asociación. El alcance, la entrega y los términos comerciales se confirman con el proveedor relevante antes de iniciar el trabajo.</p>
            </div></details>
            <div className="actions" style={{"marginTop": "0"}}>
              <a className="btn btn--gold" href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Sitio oficial Mouj Solutions ↗</a>
              <a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Hablar de un proyecto en Medio Oriente</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explora con Mouj Solutions</h2><div className="market-experience__items"><details><summary>¿Qué aporta el socio?</summary><p>Mouj Solutions ofrece estrategia de mercado y servicios especializados de crecimiento digital.</p></details><details><summary>¿Cómo se acuerda un proyecto?</summary><p>El alcance, la entrega y los términos se confirman con el proveedor correspondiente antes de comenzar.</p></details></div></div></section>
  </main>
    </>
  );
}
