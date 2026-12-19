import Head from "next/head";
import CorridorMarquee from "../components/CorridorMarquee";

export default function Page() {
  return (
    <>
      <Head><title>THE CORRIDOR BUILDER | Desarrollo de Negocios Internacionales</title><meta name="description" content={"Conéctate con las personas adecuadas para impulsar tu negocio. Acceso a mercados internacionales: México, Estados Unidos, Reino Unido, Europa y Medio Oriente."} /></Head>
      <main>
    <section className="hero" id="home"><div className="wrap home-hero">
      <p className="eyebrow eyebrow-light">Desarrollo de negocios internacionales</p>
      <h1>Conecta con los mercados y las personas que pueden impulsar tu negocio.</h1>
      <p className="hero__copy">Accede a nuevos mercados, identifica socios comerciales y desarrolla oportunidades internacionales con apoyo sobre el terreno y una red profesional transfronteriza.</p>
      <p className="hero__statement">Menos tiempo buscando contactos. Más tiempo desarrollando oportunidades.</p>
      <div className="actions"><a className="btn btn--gold" href="#servicios">Ver servicios y precios</a><a className="btn btn--outline" href="https://wa.me/525531384528" target="_blank" rel="noopener">Hablar con Jorge por WhatsApp</a></div>
      <p className="home-geography">México · Estados Unidos · Reino Unido · Europa · Medio Oriente</p>
    </div></section>
    <CorridorMarquee english={false} />
    <section className="home-services" id="servicios"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Servicios profesionales · Precios en USD</p><h2>De una introducción comercial a un proyecto de entrada al mercado.</h2><p>Servicios para empresas que necesitan contactos relevantes, investigación, acceso a mercados y desarrollo comercial internacional.</p><p className="price-range">Servicios desde $250 hasta proyectos de $4,500 o más.</p></div>
      <div className="service-grid">
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Representación</p><h3>Representación comercial</h3><p>Desarrollo comercial continuo, representación y coordinación de socios bajo un mandato definido.</p><div className="service-card__price">Desde $1,500<small> / mes</small></div><a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Representaci%C3%B3n%20comercial%20-%20solicitud%20de%20cotizaci%C3%B3n">Contratar representación</a><small className="quote-note">Solicitar alcance y cotización</small></article>
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Entrada al mercado</p><h3>Proyecto de entrada al mercado</h3><p>Proyecto estructurado para identificar socios, desarrollar oportunidades y coordinar actividades de entrada.</p><div className="service-card__price">Desde $4,500</div><a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Proyecto%20de%20entrada%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n">Iniciar un proyecto</a><small className="quote-note">Solicitar alcance y cotización</small></article>
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Introducción</p><h3>Presentación comercial calificada</h3><p>Una introducción relevante, calificada y mutuamente acordada según tu objetivo y perfil deseado.</p><div className="service-card__price">$350</div><a className="btn btn--dark-outline" href="https://buy.stripe.com/3cIfZa220e3y2OZfKTg7e02" target="_blank" rel="noopener">Solicitar una introducción</a></article>
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Investigación</p><h3>Investigación y acceso al mercado</h3><p>Investigación enfocada, identificación de actores relevantes, consideraciones de entrada y recomendaciones prácticas.</p><div className="service-card__price">Desde $1,500</div><a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=Investigaci%C3%B3n%20y%20acceso%20al%20mercado%20-%20solicitud%20de%20cotizaci%C3%B3n">Solicitar investigación</a><small className="quote-note">Solicitar alcance y cotización</small></article>
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Búsqueda de socios</p><h3>Búsqueda de socios</h3><p>Identifica fabricantes, distribuidores, proveedores y socios comerciales potenciales según tus criterios.</p><div className="service-card__price">Desde $1,250</div><a className="btn btn--dark-outline" href="mailto:business@caafral.com?subject=B%C3%BAsqueda%20de%20socios%20-%20solicitud%20de%20cotizaci%C3%B3n">Encontrar socios</a><small className="quote-note">Solicitar alcance y cotización</small></article>
        <article className="service-card notranslate" translate="no"><p className="eyebrow">Ecosistemas</p><h3>Sesión informativa del ecosistema</h3><p>Comprende un ecosistema empresarial, de startups o venture, identifica actores y prepara conversaciones relevantes.</p><div className="service-card__price">$250 <small>· 45 minutos</small></div><a className="btn btn--dark-outline" href="https://buy.stripe.com/9B6dR2dKIaRm3T3fKTg7e08" target="_blank" rel="noopener">Reservar sesión</a></article>
      </div>
      <div className="payment-note"><strong>Precios transparentes. Alcance definido. Pago seguro en línea.</strong><p>Los servicios con precio «desde» requieren confirmación del alcance y presupuesto final antes del pago. Las introducciones dependen de pertinencia, disponibilidad y consentimiento mutuo; no se garantizan resultados.</p><span>Pagos seguros en línea procesados por Stripe.</span></div>
    </div></section>
    <section className="home-corridors" id="pathways"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Cuatro mercados · Una plataforma</p><h2>Explora dónde puedes desarrollar tu negocio.</h2></div>
      <div className="corridor-grid">
        <article className="corridor-card"><img src="/images/mexico.jpeg" width="1536" height="1024" alt="" loading="lazy" /><div><p className="eyebrow">01 · México → Estados Unidos</p><h3>Expande tu negocio mexicano al mercado estadounidense.</h3><p>Encuentra compradores, distribuidores, proveedores y socios comerciales para desarrollar tu presencia en Estados Unidos.</p><a href="/es/mexico-to-usa">Explorar mercado →</a></div></article>
        <article className="corridor-card"><img src="/images/uk-europe.jpeg" width="2048" height="945" alt="" loading="lazy" /><div><p className="eyebrow">02 · Reino Unido y Europa</p><h3>Conecta con el ecosistema venture del Reino Unido y Europa.</h3><p>Explora fondos, inversionistas, redes profesionales y oportunidades de colaboración.</p><a href="/es/uk-venture">Explorar ecosistema →</a></div></article>
        <article className="corridor-card"><img src="/images/usa-mexico.jpeg" width="1000" height="667" alt="" loading="lazy" /><div><p className="eyebrow">03 · Estados Unidos → México</p><h3>Tu puerta de entrada al mercado mexicano.</h3><p>Identifica fabricantes, proveedores, distribuidores y oportunidades comerciales con apoyo local.</p><a href="/es/usa-to-mexico">Descubrir México →</a></div></article>
        <article className="corridor-card"><img src="/images/middle-east.jpeg" width="1920" height="1080" alt="" loading="lazy" /><div><p className="eyebrow">04 · Medio Oriente / MENA</p><h3>Explora oportunidades de expansión hacia Medio Oriente.</h3><p>Conoce las capacidades de nuestro socio contractual Mouj Solutions en estrategia de mercado, investigación y crecimiento digital.</p><a href="/es/middle-east">Explorar Medio Oriente →</a></div></article>
      </div>
    </div></section>
    <section className="demo-section" id="demo"><div className="wrap">
      <div className="section-head"><p className="eyebrow eyebrow-light">Una ruta coordinada</p><h2>Menos tiempo coordinando. Más tiempo creciendo.</h2><p>Compara una gestión fragmentada con un punto de contacto coordinado y un alcance definido.</p></div>
      <p className="demo-disclaimer">Comparación ilustrativa: los tiempos, costos y resultados dependen del proyecto y no están garantizados.</p>
      <div className="demo-shell"><aside className="demo-nav" id="demo-nav"></aside><div className="demo-panel" id="demo-panel" aria-live="polite"></div></div>
      <div className="actions"><a className="btn btn--gold" href="https://wa.me/525531384528" target="_blank" rel="noopener">Hablar con Jorge</a></div>
    </div></section>
    <section className="home-team" id="about"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Las personas detrás de la plataforma</p><h2>Experiencia en México. Perspectiva internacional.</h2></div>
      <div className="team-preview"><article><span className="team-portrait"><img className="portrait-image" src="/images/jorge-bw.jpg" alt="Jorge — Mexico Business Operations & Commercial Network" width="864" height="1152" loading="lazy" /></span><div><h3>Jorge</h3><p>Alrededor de 30 años de experiencia comercial práctica en México, importación, exportación, retail y relaciones profesionales locales.</p></div></article><article><span className="team-portrait"><img className="portrait-image" src="/images/clenat-bw.png" alt="Clénat — Founder, CAAFRAL LLC" width="3344" height="1882" loading="lazy" /></span><div><h3>Clénat Desirelle BK (Daisy)</h3><p>Desarrollo de negocios internacionales, experiencia multicultural, cuatro idiomas y conocimiento de ecosistemas empresariales y de startups.</p></div></article></div>
      <p className="team-summary">Dos perspectivas complementarias para conectar mercados y desarrollar oportunidades.</p><a className="btn btn--dark-outline" href="/es/nosotros">Conoce al equipo</a>
    </div></section>
    <section className="home-contact" id="contact"><div className="wrap">
      <p className="eyebrow">Contactos relevantes · Investigación enfocada · Coordinación directa</p><h2>¿Qué mercado quieres desarrollar?</h2>
      <p>Cuéntanos qué necesitas: una introducción comercial, búsqueda de socios, investigación de mercado, representación o un proyecto completo de entrada al mercado.</p>
      <p><strong>Empieza con el servicio adecuado y avanza con un alcance claro.</strong></p>
      <div className="actions"><a className="btn btn--whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener">Hablar con Jorge por WhatsApp</a><a className="btn" href="#servicios">Ver servicios y precios</a><a className="btn btn--dark-outline" href="mailto:business@caafral.com">Escribir a CAAFRAL LLC</a></div>
    </div></section>
  </main>
    </>
  );
}
