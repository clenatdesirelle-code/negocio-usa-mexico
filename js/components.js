(() => {
  const isEnglish = document.documentElement.lang === 'en';
  const home = isEnglish ? '/en/' : '/';
  const currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
  const routes = isEnglish
    ? [
        { key: 'mexico-to-usa', label: ['MEXICO', 'USA'], aria: 'Mexico to USA' },
        { key: 'uk-venture', label: ['UK', 'VENTURE'], aria: 'UK and venture' },
        { key: 'middle-east', label: ['MIDDLE', 'EAST'], aria: 'Middle East' },
        { key: 'usa-to-mexico', label: ['USA', 'MEXICO'], aria: 'USA to Mexico' },
      ]
    : [
        { key: 'mexico-to-usa', label: ['MÉXICO', 'EE.UU.'], aria: 'México a Estados Unidos' },
        { key: 'uk-venture', label: ['REINO UNIDO', 'VENTURE'], aria: 'Reino Unido y venture' },
        { key: 'middle-east', label: ['MEDIO', 'ORIENTE'], aria: 'Medio Oriente' },
        { key: 'usa-to-mexico', label: ['EE.UU.', 'MÉXICO'], aria: 'Estados Unidos a México' },
      ];

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const aboutPath = isEnglish ? '/en/about-us' : '/es/nosotros';
      const isHome = currentPath === '/' || currentPath === '/en';
      const aboutCurrent = currentPath === aboutPath;
      const currentCorridor = currentPath.split('/').pop();
      const links = routes.map(({ key, label, aria }) => {
        const href = `/${isEnglish ? 'en' : 'es'}/${key}`;
        const active = currentCorridor === key && currentPath.startsWith(`/${isEnglish ? 'en' : 'es'}/`);
        return `<a class="nav-corridor" href="${href}" aria-label="${aria}"${active ? ' aria-current="page"' : ''}><span>${label[0]}</span><span class="nav-corridor__arrow" aria-hidden="true">↓</span><span>${label[1]}</span></a>`;
      }).join('');
      const text = isEnglish
        ? {
            topline: 'International business development',
            regions: 'Mexico · USA · UK · Europe · Middle East',
            nav: 'Main navigation', home: 'Home', about: 'About', demo: 'Demo', contact: 'Contact',
            language: 'Choose language', wa: 'Contact Jorge on WhatsApp', menu: 'Open menu',
          }
        : {
            topline: 'Desarrollo de negocios internacionales',
            regions: 'México · EE. UU. · Reino Unido · Europa · Medio Oriente',
            nav: 'Navegación principal', home: 'Inicio', about: 'Nosotros', demo: 'Demo', contact: 'Contacto',
            language: 'Elegir idioma', wa: 'Contacta a Jorge por WhatsApp', menu: 'Abrir menú',
          };

      this.innerHTML = `
        <div class="topline"><div class="wrap"><span>${text.topline}</span><span class="topline__accent">${text.regions}</span></div></div>
        <header class="site-header">
          <div class="wrap nav">
            <a class="brand notranslate" translate="no" href="${home}">
              <span class="brand__mark" aria-hidden="true">C</span>
              <span><span class="brand__name">THE CORRIDOR BUILDER</span><small class="brand__sub">BY CAAFRAL LLC</small></span>
            </a>
            <nav class="navlinks notranslate" translate="no" id="navlinks" aria-label="${text.nav}">
              <a href="${home}"${isHome ? ' aria-current="page"' : ''}>${text.home}</a>
              ${links}
              <a href="${aboutPath}"${aboutCurrent ? ' aria-current="page"' : ''}>${text.about}</a>
              <a href="${isHome ? '#demo' : `${home}#demo`}">${text.demo}</a>
              <a href="${isHome ? '#contact' : `${home}#contact`}">${text.contact}</a>
            </nav>
            <div class="navtools">
              <div class="language notranslate" translate="no" role="group" aria-label="${text.language}">
                <button type="button" data-language="es" aria-pressed="${isEnglish ? 'false' : 'true'}">🇲🇽 ES</button>
                <button type="button" data-language="en" aria-pressed="${isEnglish ? 'true' : 'false'}">🇺🇸 EN</button>
              </div>
              <a class="btn btn--whatsapp nav-contact" href="https://wa.me/525531384528" target="_blank" rel="noopener">${text.wa}</a>
              <button class="menu-toggle" id="menu-toggle" type="button" aria-label="${text.menu}" aria-controls="navlinks" aria-expanded="false">☰</button>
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
