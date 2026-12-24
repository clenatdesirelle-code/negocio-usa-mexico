export default function Footer({ english }) {
  return (
    <>
      <footer className="site-footer"><div className="wrap">
        <div className="footer__wordmark" aria-label="The Corridor Builder"><span>The Corridor</span><span>Builder.</span></div>
        <div className="footer__main">
          <div className="footer__intro">
            <p>{english ? 'Connecting markets. Building partnerships. Moving business forward.' : 'Conectando mercados. Construyendo alianzas. Impulsando negocios.'}</p>
            <span>{english ? 'A business initiative by' : 'Una iniciativa empresarial de'} <a href="https://www.caafral.com/" target="_blank" rel="noopener">CAAFRAL LLC</a></span>
          </div>
          <div className="footer__links">
            <div><strong>{english ? 'Explore' : 'Explorar'}</strong><a href={english ? '/en/pricing' : '/es/precios'}>{english ? 'Services & pricing' : 'Servicios y precios'}</a><a href={english ? '/en/about-us' : '/es/nosotros'}>{english ? 'About us' : 'Nosotros'}</a><a href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Mouj Solutions</a></div>
            <div><strong>{english ? 'Connect' : 'Contacto'}</strong><a href="mailto:business@caafral.com">business@caafral.com</a><a href="https://wa.me/525531384528" target="_blank" rel="noopener">WhatsApp · +52 55 3138 4528</a><a href="https://www.linkedin.com/in/clenat-desirelle" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/clenatcaafral/" target="_blank" rel="noopener">Instagram</a></div>
          </div>
        </div>
        <p className="footer__legal">{english ? 'We facilitate access and introductions through professional relationships and partners. Introductions are subject to confirmation, relevance, availability and mutual consent. We do not guarantee financing, contracts, sales or commercial outcomes.' : 'Facilitamos acceso e introducciones a través de relaciones profesionales y socios. Las introducciones están sujetas a confirmación, relevancia, disponibilidad y consentimiento mutuo. No garantizamos financiamiento, contratos, ventas ni resultados comerciales.'}</p>
      </div></footer>
      <div className="action-dock">
        <button className="action-dock__toggle" type="button" aria-expanded="false" aria-controls="action-dock-actions" aria-label={english ? 'Open contact options' : 'Abrir opciones de contacto'}>
          <span aria-hidden="true">✦</span>
        </button>
        <div className="action-dock__actions" id="action-dock-actions" hidden>
        <a className="wa-float" href="https://wa.me/525531384528" target="_blank" rel="noopener" aria-label={english ? 'Contact Jorge on WhatsApp' : 'Contactar a Jorge por WhatsApp'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 22a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26 9.887 9.887 0 1 1 9.88 9.892M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893C23.943 5.335 18.607 0 12.05 0Z" /></svg>
        <span>{english ? 'Talk to Jorge' : 'Hablar con Jorge'}</span>
        </a>
        </div>
      </div>
    </>
  );
}
