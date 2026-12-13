(() => {
  const isEnglish = document.documentElement.lang === 'en';
  const home = isEnglish ? '/en/' : '/';
  const languageRoot = isEnglish ? '/en' : '/es';
  const currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
  const routes = isEnglish
    ? [
        { key: 'mexico-to-usa', label: 'MEXICO ↓ USA', aria: 'Mexico to USA' },
        { key: 'uk-venture', label: 'UK ↓ VENTURE', aria: 'UK and venture' },
        { key: 'middle-east', label: 'MIDDLE EAST', aria: 'Middle East' },
        { key: 'usa-to-mexico', label: 'USA ↓ MEXICO', aria: 'USA to Mexico' },
      ]
    : [
        { key: 'mexico-to-usa', label: 'MÉXICO ↓ EE.UU.', aria: 'México a Estados Unidos' },
        { key: 'uk-venture', label: 'REINO UNIDO ↓ VENTURE', aria: 'Reino Unido y venture' },
        { key: 'middle-east', label: 'MEDIO ORIENTE', aria: 'Medio Oriente' },
        { key: 'usa-to-mexico', label: 'EE.UU. ↓ MÉXICO', aria: 'Estados Unidos a México' },
      ];

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const aboutPath = isEnglish ? '/en/about-us' : '/es/nosotros';
      const isHome = currentPath === '/' || currentPath === '/en';
      const aboutCurrent = currentPath === aboutPath;
      const currentCorridor = currentPath.split('/').pop();
      const links = routes.map(({ key, label, aria }) => {
        const href = `${languageRoot}/${key}`;
        const active = currentCorridor === key && currentPath.startsWith(`${languageRoot}/`);
        return `<a class="nav-corridor" href="${href}" aria-label="${aria}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
      }).join('');
      const text = isEnglish
        ? {
            nav: 'Main navigation', home: 'Home', about: 'About Us', demo: 'Demo', contact: 'Contact',
            language: 'Choose language', wa: 'WhatsApp', menu: 'Open corridor menu',
            searchLabel: 'Search the site', searchPlaceholder: 'Search markets, services, corridors or opportunities…',
            all: 'All content', commercial: 'Commercial Representation', marketEntry: 'Market Entry',
            introductions: 'Business Introductions', research: 'Research & Market Access',
            partners: 'Partner Discovery', ecosystem: 'Ecosystem Briefing', corridors: 'Corridors',
            pages: 'About, demo & contact',
          }
        : {
            nav: 'Navegación principal', home: 'Inicio', about: 'Nosotros', demo: 'Demo', contact: 'Contacto',
            language: 'Elegir idioma', wa: 'WhatsApp', menu: 'Abrir menú de corredores',
            searchLabel: 'Buscar en el sitio', searchPlaceholder: 'Busca mercados, servicios, corredores u oportunidades…',
            all: 'Todo el contenido', commercial: 'Representación comercial', marketEntry: 'Entrada al mercado',
            introductions: 'Introducciones de negocio', research: 'Investigación y acceso al mercado',
            partners: 'Búsqueda de socios', ecosystem: 'Sesión informativa del ecosistema', corridors: 'Corredores',
            pages: 'Nosotros, demo y contacto',
          };

      this.innerHTML = `
        <header class="site-header">
          <div class="header-primary">
            <div class="wrap header-primary__inner">
            <a class="brand notranslate" translate="no" href="${home}">
              <span class="brand__mark" aria-hidden="true">C</span>
              <span><span class="brand__name">THE CORRIDOR BUILDER</span><small class="brand__sub">BY CAAFRAL LLC</small></span>
            </a>
            <form class="site-search" id="site-search" role="search" aria-label="${text.searchLabel}">
              <label class="visually-hidden" for="site-search-category">${text.searchLabel}</label>
              <select id="site-search-category" aria-label="${text.searchLabel}">
                <option value="all">${text.all}</option>
                <option value="commercial">${text.commercial}</option>
                <option value="market-entry">${text.marketEntry}</option>
                <option value="introductions">${text.introductions}</option>
                <option value="research">${text.research}</option>
                <option value="partners">${text.partners}</option>
                <option value="ecosystem">${text.ecosystem}</option>
                <option value="corridors">${text.corridors}</option>
                <option value="pages">${text.pages}</option>
              </select>
              <label class="visually-hidden" for="site-search-input">${text.searchLabel}</label>
              <input id="site-search-input" type="search" placeholder="${text.searchPlaceholder}" autocomplete="off" aria-controls="site-search-results" aria-expanded="false">
              <button class="site-search__submit" type="submit" aria-label="${isEnglish ? 'Search' : 'Buscar'}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
              </button>
              <div class="site-search__results" id="site-search-results" hidden></div>
            </form>
            <div class="navtools">
              <div class="language notranslate" translate="no" role="group" aria-label="${text.language}">
                <button type="button" data-language="es" aria-pressed="${isEnglish ? 'false' : 'true'}">🇲🇽 ES</button>
                <button type="button" data-language="en" aria-pressed="${isEnglish ? 'true' : 'false'}">🇺🇸 EN</button>
              </div>
              <a class="header-contact" href="${home}#contact">${text.contact}</a>
              <a class="header-whatsapp" href="https://wa.me/525531384528" target="_blank" rel="noopener" aria-label="${isEnglish ? 'Contact Jorge on WhatsApp' : 'Contacta a Jorge por WhatsApp'}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.5h.1c6.5 0 11.8-5.3 11.8-11.9a11.8 11.8 0 0 0-3.5-8.4ZM12.1 21.8h-.1a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.7-.3-.4a9.9 9.9 0 0 1-1.5-5.2c0-5.5 4.5-9.9 9.9-9.9a9.8 9.8 0 0 1 7 2.9 9.8 9.8 0 0 1 2.9 7c0 5.4-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.1-.2-.2-.5-.4Z"></path></svg>
                <span>${text.wa}</span>
              </a>
              <button class="menu-toggle" id="menu-toggle" type="button" aria-label="${text.menu}" aria-controls="navlinks" aria-expanded="false">☰</button>
            </div>
            </div>
          </div>
          <div class="header-secondary">
            <div class="wrap">
              <nav class="navlinks notranslate" translate="no" id="navlinks" aria-label="${text.nav}">
                <a href="${home}"${isHome ? ' aria-current="page"' : ''}>${text.home}</a>
                ${links}
                <a href="${aboutPath}"${aboutCurrent ? ' aria-current="page"' : ''}>${text.about}</a>
                <a href="${home}#demo">${text.demo}</a>
                <a href="${home}#contact">${text.contact}</a>
              </nav>
            </div>
          </div>
        </header>`;
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const text = isEnglish
        ? {
            attribution: 'A business initiative by',
            tagline: 'Connecting markets. Building partnerships. Moving business forward.',
            legal: 'We facilitate access and introductions through professional relationships and partners. Introductions are subject to confirmation, relevance, availability and mutual consent. We do not guarantee financing, contracts, sales or commercial outcomes.',
          }
        : {
            attribution: 'Una iniciativa empresarial de',
            tagline: 'Conectando mercados. Construyendo alianzas. Impulsando negocios.',
            legal: 'Facilitamos acceso e introducciones a través de relaciones profesionales y socios. Las introducciones están sujetas a confirmación, relevancia, disponibilidad y consentimiento mutuo. No garantizamos financiamiento, contratos, ventas ni resultados comerciales.',
          };
      this.innerHTML = `
        <footer>
          <div class="wrap">
            <div class="footer__main">
              <span>THE CORRIDOR BUILDER · ${text.attribution} <a href="https://www.caafral.com/" target="_blank" rel="noopener">CAAFRAL LLC</a></span>
              <span><a href="https://www.moujsolutions.com/" target="_blank" rel="noopener">Mouj Solutions</a> · <a href="https://wa.me/525531384528" target="_blank" rel="noopener">WhatsApp · +52 55 3138 4528</a></span>
            </div>
            <p>${text.tagline}</p>
            <a href="mailto:business@caafral.com">business@caafral.com</a> ·
            <a href="https://www.linkedin.com/in/clenat-desirelle" target="_blank" rel="noopener">LinkedIn</a> ·
            <a href="https://www.instagram.com/clenatcaafral/" target="_blank" rel="noopener">Instagram</a>
            <p class="footer__legal">${text.legal}</p>
          </div>
        </footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
