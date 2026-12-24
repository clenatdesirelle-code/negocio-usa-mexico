import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>Medio Oriente · Mouj Solutions | THE CORRIDOR BUILDER</title><meta name="description" content={"Explora oportunidades en Medio Oriente y conoce a Mouj Solutions, contacto de nuestra red."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Medio Oriente — Dubái, Emiratos Árabes Unidos y Arabia Saudita"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">RUTA 03 · MEDIO ORIENTE / MENA</p>
        <h1>Expande tu negocio hacia Medio Oriente.</h1>
        <p className="lead">Explora estrategia de mercado y experiencia de crecimiento digital para Medio Oriente, incluyendo a Mouj Solutions, contacto de nuestra red.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Conversa sobre oportunidades en Medio Oriente</a>
          <a className="btn btn--outline" href="#partner">Ver contacto de la red</a>
        </div>
      </div>
    </section>

    <section id="partner" className="pathway--dark mono-section">
      <div className="wrap">
        <p className="eyebrow">CONTACTO DE LA RED / AFILIACIÓN</p>
        <div className="partner-card">
          <img className="partner-card__portrait" src="/images/farzana.jpg" alt="Farzana" width="1400" height="349" />
          <div>
            <h3>Mouj Solutions</h3>
            <p className="partner-card__tagline">Tu puerta de entrada al crecimiento de negocios en Medio Oriente.</p>
            <details className="partner-details"><summary>Capacidades y alcance</summary><div className="partner-details__body">
            <p>Mouj Solutions ofrece capacidades de mercado y crecimiento digital. Es un contacto de la red; esta afiliación no implica una alianza formal.</p>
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
            <p style={{"fontSize": "13px", "marginBottom": "20px"}}>Mouj Solutions opera de forma independiente. El alcance, la entrega y los términos comerciales se confirman con el proveedor correspondiente antes de iniciar el trabajo.</p>
            </div></details>
            <div className="actions" style={{"marginTop": "0"}}>
              <a className="btn btn--gold" href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Sitio oficial Mouj Solutions ↗</a>
              <a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Hablar de un proyecto en Medio Oriente</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Conoce Mouj Solutions</h2><div className="market-experience__items"><details><summary>¿Qué ofrece Mouj Solutions?</summary><p>Mouj Solutions ofrece estrategia de mercado y servicios especializados de crecimiento digital.</p></details><details><summary>¿Cómo se acuerda un proyecto?</summary><p>El alcance, la entrega y los términos se confirman con el proveedor correspondiente antes de comenzar.</p></details></div></div></section>
  </main>
    </>
  );
}
