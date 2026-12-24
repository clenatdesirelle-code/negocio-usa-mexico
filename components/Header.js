const corridors = [
  ['mexico-to-usa', 'MÉXICO ↓ EE.UU.', 'MEXICO ↓ USA'],
  ['uk-venture', 'REINO UNIDO ↓ VENTURE', 'UK ↓ VENTURE'],
  ['middle-east', 'MEDIO ORIENTE', 'MIDDLE EAST'],
  ['usa-to-mexico', 'EE.UU. ↓ MÉXICO', 'USA ↓ MEXICO']
];

export default function Header({ english, pathname }) {
  const home = english ? '/en/' : '/';
  const root = english ? '/en' : '/es';
  const about = english ? '/en/about-us' : '/es/nosotros';
  const search = english ? 'Search the site' : 'Buscar en el sitio';
  const options = [
    ['all', 'Todo el contenido', 'All content'],
    ['commercial', 'Representación comercial', 'Commercial Representation'],
    ['market-entry', 'Entrada al mercado', 'Market Entry'],
    ['introductions', 'Introducciones de negocio', 'Business Introductions'],
    ['research', 'Investigación y acceso al mercado', 'Research & Market Access'],
    ['partners', 'Búsqueda de socios', 'Partner Discovery'],
    ['ecosystem', 'Sesión informativa del ecosistema', 'Ecosystem Briefing'],
    ['corridors', 'Corredores', 'Corridors'],
    ['pages', 'Nosotros, demo y contacto', 'About, demo & contact']
  ];
  return (
    <header className="site-header">
      <div className="header-primary"><div className="wrap header-primary__inner">
        <a className="brand notranslate" translate="no" href={home}>
          <span className="brand__mark" aria-hidden="true">C</span>
          <span><span className="brand__name">THE CORRIDOR BUILDER</span><small className="brand__sub">BY CAAFRAL LLC</small></span>
        </a>
        <form className="site-search" id="site-search" role="search" aria-label={search}>
          <label className="visually-hidden" htmlFor="site-search-category">{search}</label>
          <select id="site-search-category" aria-label={search}>
            {options.map(([value, es, en]) => <option value={value} key={value}>{english ? en : es}</option>)}
          </select>
          <label className="visually-hidden" htmlFor="site-search-input">{search}</label>
          <input id="site-search-input" type="search" placeholder={english ? 'Search markets, services, corridors or opportunities…' : 'Busca mercados, servicios, corredores u oportunidades…'} autoComplete="off" aria-controls="site-search-results" aria-expanded="false" />
          <button className="site-search__submit" type="submit" aria-label={english ? 'Search' : 'Buscar'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          </button>
          <div className="site-search__results" id="site-search-results" hidden />
        </form>
        <div className="navtools">
          <div className="language notranslate" translate="no" role="group" aria-label={english ? 'Choose language' : 'Elegir idioma'}>
            <button type="button" data-language="es" aria-label="Español" aria-pressed={!english}><span aria-hidden="true">🇲🇽</span></button>
            <button type="button" data-language="en" aria-label="English" aria-pressed={english}><span aria-hidden="true">🇺🇸</span></button>
          </div>
          <a className="header-contact" href={`${home}#contact`}>{english ? 'Contact' : 'Contacto'}</a>
          <a className="header-whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" aria-label={english ? 'Contact Jorge on WhatsApp' : 'Contacta a Jorge por WhatsApp'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 22a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26 9.887 9.887 0 1 1 9.88 9.892M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893C23.943 5.335 18.607 0 12.05 0Z" /></svg>
            <span>WhatsApp</span>
          </a>
          <button className="menu-toggle" id="menu-toggle" type="button" aria-label={english ? 'Open menu' : 'Abrir menú'} aria-controls="navlinks" aria-expanded="false">☰</button>
        </div>
      </div></div>
      <div className="header-secondary"><div className="wrap">
        <nav className="navlinks notranslate" translate="no" id="navlinks" aria-label={english ? 'Main navigation' : 'Navegación principal'}>
          <a href={home} aria-current={pathname === '/' || pathname === '/en' ? 'page' : undefined}>{english ? 'Home' : 'Inicio'}</a>
          {corridors.map(([slug, es, en]) => <a className="nav-corridor" href={`${root}/${slug}`} aria-current={pathname === `${root}/${slug}` ? 'page' : undefined} key={slug}>{english ? en : es}</a>)}
          <a href={about} aria-current={pathname === about ? 'page' : undefined}>{english ? 'About Us' : 'Nosotros'}</a>
          <a href={english ? '/en/global-network' : '/es/global-network'} aria-current={pathname === (english ? '/en/global-network' : '/es/global-network') ? 'page' : undefined}>{english ? 'Global Network' : 'Red global'}</a>
          <a href={english ? '/en/demo' : '/demo'} aria-current={pathname === (english ? '/en/demo' : '/demo') ? 'page' : undefined}>Demo</a>
          <a href={english ? '/en/pricing' : '/es/precios'} aria-current={pathname === (english ? '/en/pricing' : '/es/precios') ? 'page' : undefined}>{english ? 'Pricing' : 'Precios'}</a>
          <a href={`${home}#contact`}>{english ? 'Contact' : 'Contacto'}</a>
        </nav>
      </div></div>
    </header>
  );
}
