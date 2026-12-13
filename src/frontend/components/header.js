const translations = require('../i18n/navigation');

const corridors = ['mexico-to-usa', 'uk-venture', 'middle-east', 'usa-to-mexico'];

function renderHeader(language, page) {
  const text = translations[language];
  if (!text || !['home', 'about', ...corridors].includes(page)) {
    throw new Error(`Unknown header route: ${language}/${page}`);
  }
  const home = language === 'es' ? '/' : '/en/';
  const about = language === 'es' ? '/es/nosotros' : '/en/about-us';
  const current = (name) => page === name ? ' aria-current="page"' : '';
  const links = corridors.map((slug, index) => {
    const [first, second, label] = text.corridors[index];
    return `        <a class="nav-corridor" href="/${language}/${slug}" aria-label="${label}"${current(slug)}><span>${first}</span><span class="nav-corridor__arrow" aria-hidden="true">↓</span><span>${second}</span></a>`;
  }).join('\n');

  return `  <header class="site-header">
    <div class="wrap nav">
      <a class="brand notranslate" translate="no" href="${home}">
        <span class="brand__mark" aria-hidden="true">C</span>
        <span><span class="brand__name">THE CORRIDOR BUILDER</span><small class="brand__sub">BY CAAFRAL LLC</small></span>
      </a>
      <nav class="navlinks notranslate" translate="no" id="navlinks" aria-label="${text.navigation}">
        <a href="${home}"${current('home')}>${text.home}</a>
${links}
        <a href="${about}"${current('about')}>${text.about}</a>
        <a href="${home}#demo">Demo</a>
        <a href="${home}#contact">${text.contact}</a>
      </nav>
      <div class="navtools">
        <div class="language notranslate" translate="no" role="group" aria-label="${text.language}">
          <button type="button" data-language="es" aria-pressed="${language === 'es'}">🇲🇽 ES</button>
          <button type="button" data-language="en" aria-pressed="${language === 'en'}">🇺🇸 EN</button>
        </div>
        <a class="btn btn--whatsapp navtools__contact" href="https://wa.me/525531384528" target="_blank" rel="noopener">${text.whatsapp}</a>
        <button class="menu-toggle" id="menu-toggle" type="button" aria-label="${text.menu}" aria-controls="navlinks" aria-expanded="false">☰</button>
      </div>
    </div>
  </header>`;
}

module.exports = { renderHeader };
