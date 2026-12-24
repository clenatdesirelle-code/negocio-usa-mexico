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

    <section className="mono-section">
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

        <a className="pricing-entry" href="/es/precios?corridor=us-mexico"><span className="pricing-entry__index">04 / 04</span><span className="pricing-entry__label">Ver precios de EE.UU. ↔ México</span><span className="pricing-entry__arrow">↗</span></a>
      </div>
    </section>

    <section id="jorge" className="portal-profile-section">
      <div className="wrap">
        <p className="eyebrow">LÍDER DE NEGOCIOS EN MÉXICO</p>
        <h2>Jorge — conexión práctica al ecosistema de negocios de México</h2>
        <div className="profile">
          <div className="profile__identity">
            <div>
              <div className="profile__photo"><img className="portrait-image portrait-image--jorge" src="/images/jorge-corporate.jpg" alt="Jorge — Mexico Business Operations & Commercial Network" width="956" height="1276" loading="lazy" /></div>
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
