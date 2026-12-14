import Head from "next/head";

export default function Page() {
  return (
    <>
      <Head><title>EE.UU. → México | THE CORRIDOR BUILDER</title><meta name="description" content={"Tu puerta de entrada al mercado mexicano. Conecta con fabricantes, distribuidores, medios y redes de negocio en México con Jorge."} /></Head>
      <main>
    <section className="portal-hero">
      <div className="portal-hero__image" role="img" aria-label="Puerta de entrada al mercado mexicano"></div>
      <div className="wrap">
        <p className="eyebrow eyebrow-light">RUTA 04 · ESTADOS UNIDOS → MÉXICO</p>
        <h1>Tu puerta de entrada al mercado mexicano.</h1>
        <p className="lead">Para fabricantes, marcas, empresas de tecnología, medios y entretenimiento, productoras de TV y cine, agencias de publicidad y compañías que buscan proveedores o distribuidores en México.</p>
        <div className="actions">
          <a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">CONTACTA A JORGE POR WHATSAPP</a>
          <a className="btn btn--outline" href="#jorge">Conocer a Jorge</a>
        </div>
      </div>
    </section>

    <section>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Qué puedes acceder</p>
          <h2>Relaciones y oportunidades en México</h2>
        </div>
        <ul className="check-list" style={{"marginBottom": "40px"}}>
          <li>Fabricantes mexicanos</li>
          <li>Socios industriales</li>
          <li>Distribuidores locales</li>
          <li>Relaciones de importación/exportación</li>
          <li>Abastecimiento de productos</li>
          <li>Socios comerciales</li>
          <li>Redes de tecnología</li>
          <li>Contactos de televisión y medios</li>
          <li>Relaciones de producción y casting</li>
          <li>Agencias de publicidad</li>
          <li>Oportunidades de marca y entretenimiento</li>
        </ul>

        <div className="service-grid">
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Introducción</p>
            <h3>Presentación comercial calificada</h3>
            <p>Una introducción relevante y mutuamente acordada según tu objetivo de negocio y perfil objetivo.</p>
            <div className="service-card__price">$350</div>
            <a className="btn btn--dark-outline" href="https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02" target="_blank" rel="noopener">Paga seguro</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Investigación</p>
            <h3>Investigación y acceso al mercado</h3>
            <p>Investigación enfocada del contexto de mercado mexicano, actores relevantes y consideraciones prácticas de entrada.</p>
            <div className="service-card__price">Desde $1,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n">Solicitar cotización</a>
          </article>
          <article className="service-card notranslate" translate="no">
            <p className="eyebrow">Proyecto</p>
            <h3>Proyecto de entrada al mercado</h3>
            <p>Proyecto a medida para búsqueda de socios, acceso a mercado y desarrollo comercial.</p>
            <div className="service-card__price">Desde $4,500</div>
            <a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Proyecto%20de%20entrada%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n">Solicitar cotización</a>
          </article>
        </div>
      </div>
    </section>

    <section id="jorge" className="portal-profile-section">
      <div className="wrap">
        <p className="eyebrow">LÍDER DE NEGOCIOS EN MÉXICO</p>
        <h2>Jorge — conexión práctica al ecosistema de negocios de México</h2>
        <div className="profile">
          <div className="profile__identity">
            <div>
              <div className="profile__photo"><img className="portrait-image" src="/images/jorge-bw.jpg" alt="Jorge — Mexico Business Operations & Commercial Network" width="864" height="1152" loading="lazy" /></div>
              <h3>Jorge</h3>
              <p>Red empresarial e industrial de México</p>
            </div>
            <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" style={{"width": "100%"}}>CONTACTA A JORGE POR WHATSAPP</a>
          </div>
          <div className="profile__bio">
            <p>Jorge aporta experiencia práctica en operaciones de importación y exportación internacional, con experiencia que involucra Estados Unidos y China. Ha trabajado en importación y exportación de scooters eléctricos y productos relacionados, abastecimiento internacional y operaciones comerciales. Cuenta con experiencia profesional con Honey Whale y relaciones a través de la industria y redes de negocio mexicanas, incluyendo contactos de medios, televisión, entretenimiento y comerciales.</p>
            <p>Presentamos su experiencia de forma precisa. No inventamos cargos, propiedad, años de experiencia ni alianzas formales con grandes marcas.</p>
            <a className="btn btn--dark-outline" href="https://honeywhale.com.mx/" target="_blank" rel="noopener" style={{"marginTop": "8px"}}>Descubre Honey Whale ↗</a>
            <div className="sector-row">
              <span className="sector-chip">Manufactura e industria</span>
              <span className="sector-chip">Tecnología</span>
              <span className="sector-chip">Comercio y abastecimiento</span>
              <span className="sector-chip">Medios y televisión</span>
              <span className="sector-chip">Cine y producción</span>
              <span className="sector-chip">Marcas y publicidad</span>
            </div>
          </div>
        </div>
        <p className="note" style={{"marginTop": "28px"}}>Las introducciones se coordinan solo cuando son relevantes y mutuamente acordadas. Las relaciones profesionales no implican respaldos ni alianzas formales; no se garantiza ningún proveedor, contrato, venta o resultado de entrada a mercado.</p>
      </div>
    </section>

    <section className="portal-contact">
      <div className="wrap" style={{"textAlign": "center"}}>
        <h2>¿Quieres entrar al mercado mexicano?</h2>
        <p className="muted" style={{"maxWidth": "520px", "margin": "0 auto 20px"}}>Habla directamente con Jorge por WhatsApp.</p>
        <a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener">CONTACTA A JORGE POR WHATSAPP</a>
      </div>
    </section>
  <section className="market-experience"><div className="wrap"><h2>Explora oportunidades en México</h2><div className="market-experience__items"><details><summary>¿Buscas fabricantes o distribuidores?</summary><p>Habla con Jorge sobre tu objetivo y los perfiles que necesitas identificar.</p></details><details><summary>¿Cómo funcionan las presentaciones?</summary><p>Se coordinan cuando son relevantes y existe consentimiento mutuo; no se garantiza ningún resultado.</p></details></div></div></section>
  </main>
    </>
  );
}
