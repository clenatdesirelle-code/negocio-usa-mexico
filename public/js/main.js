(function () {
  document.querySelectorAll('.portrait-image').forEach((image) => {
    const hideBrokenImage = () => { image.hidden = true; };
    image.addEventListener('error', hideBrokenImage);
    if (image.loading !== 'lazy' && image.complete && !image.naturalWidth) hideBrokenImage();
  });

  // Bilingual search index built only from existing services and routes.
  const isEnglish = document.documentElement.lang === 'en';
  const languageRoot = isEnglish ? '/en' : '/es';
  const home = isEnglish ? '/en/' : '/';
  const searchItems = [
    {
      category: 'commercial',
      title: ['Representación comercial', 'Commercial Representation'],
      summary: ['Desarrollo comercial continuo y coordinación de socios bajo un mandato definido.', 'Ongoing business development and partner coordination under a defined mandate.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'representacion comercial commercial representation mandate desarrollo business development ventas sales',
    },
    {
      category: 'market-entry',
      title: ['Proyecto de entrada al mercado', 'Market Entry Project'],
      summary: ['Identificación de socios y coordinación de actividades para entrar a un mercado.', 'Partner identification and coordinated activities to enter a market.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'entrada al mercado market entry expansion expansion project proyecto acceso market access go to market',
    },
    {
      category: 'introductions',
      title: ['Presentación comercial calificada', 'Qualified Business Introduction'],
      summary: ['Una introducción de negocio relevante, calificada y acordada mutuamente.', 'A relevant, qualified and mutually agreed business introduction.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'introduccion introducciones introductions business introduction contacto connection presentación comercial qualified referral',
    },
    {
      category: 'research',
      title: ['Investigación y acceso al mercado', 'Research & Market Access'],
      summary: ['Investigación enfocada, actores relevantes y recomendaciones prácticas.', 'Focused research, relevant market actors and practical recommendations.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'investigacion investigación research market access acceso al mercado mercado market análisis analysis',
    },
    {
      category: 'partners',
      title: ['Búsqueda de socios', 'Partner Discovery'],
      summary: ['Identificación de fabricantes, distribuidores, proveedores y socios comerciales.', 'Identify manufacturers, distributors, suppliers and commercial partners.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'socio socios partners partner discovery búsqueda busqueda fabricantes manufacturers distributors distribuidores proveedores suppliers',
    },
    {
      category: 'ecosystem',
      title: ['Sesión informativa del ecosistema', 'Ecosystem Briefing'],
      summary: ['Comprende un ecosistema de negocios, startups o venture y sus actores.', 'Understand a business, startup or venture ecosystem and its key actors.'],
      href: isEnglish ? '/en/pricing' : '/es/precios',
      terms: 'ecosistema ecosystem briefing sesión informativa startups venture capital inversión investors fondos',
    },
    {
      category: 'corridors',
      title: ['México → Estados Unidos', 'Mexico → United States'],
      summary: ['Expande tu negocio mexicano al mercado estadounidense.', 'Take your Mexican business into the United States.'],
      href: `${languageRoot}/mexico-to-usa`,
      terms: 'mexico méxico estados unidos united states usa eeuu ee.uu. exportación export exportar',
    },
    {
      category: 'corridors',
      title: ['Reino Unido y Europa · Venture', 'UK & Europe · Venture'],
      summary: ['Conecta con el ecosistema venture del Reino Unido y Europa.', 'Connect with the UK and European venture ecosystem.'],
      href: `${languageRoot}/uk-venture`,
      terms: 'reino unido uk europa europe venture startups startup fondos investors inversionistas',
    },
    {
      category: 'corridors',
      title: ['Medio Oriente · MENA', 'Middle East · MENA'],
      summary: ['Explora oportunidades de expansión y crecimiento digital en Medio Oriente.', 'Explore expansion and digital growth opportunities in the Middle East.'],
      href: `${languageRoot}/middle-east`,
      terms: 'medio oriente middle east mena dubai arabia saudita saudi arabia mouj solutions digital growth',
    },
    {
      category: 'corridors',
      title: ['Estados Unidos → México', 'United States → Mexico'],
      summary: ['Tu puerta de entrada al mercado mexicano, con apoyo local.', 'Your gateway to the Mexican market with local support.'],
      href: `${languageRoot}/usa-to-mexico`,
      terms: 'estados unidos united states usa eeuu ee.uu. mexico méxico fabricantes manufacturers proveedores suppliers importación import',
    },
    {
      category: 'pages',
      title: ['Nosotros', 'About Us'],
      summary: ['Conoce al equipo y la experiencia detrás de The Corridor Builder.', 'Meet the team and learn about the experience behind The Corridor Builder.'],
      href: isEnglish ? '/en/about-us' : '/es/nosotros',
      terms: 'equipo team experiencia about us nosotros caafral founder liderazgo leadership',
    },
    {
      category: 'pages',
      title: ['Demo: compara rutas de negocio', 'Demo: compare business pathways'],
      summary: ['Explora una comparación ilustrativa de coordinación de negocios.', 'Explore an illustrative comparison of business coordination.'],
      href: isEnglish ? '/en/demo' : '/demo',
      terms: 'demo demostración comparison comparación coordinación coordination tiempo time costos costs',
    },
    {
      category: 'pages',
      title: ['Contacto', 'Contact'],
      summary: ['Habla con el equipo sobre tu mercado, proyecto u oportunidad.', 'Contact the team about your market, project or opportunity.'],
      href: `${home}#contact`,
      terms: 'contacto contact whatsapp hablar speak email negocio business opportunity oportunidad',
    },
  ];

  const searchForm = document.getElementById('site-search');
  const searchInput = document.getElementById('site-search-input');
  const searchCategory = document.getElementById('site-search-category');
  const searchResults = document.getElementById('site-search-results');
  if (searchForm && searchInput && searchCategory && searchResults) {
    const stopWords = new Set(['a', 'al', 'and', 'de', 'del', 'el', 'en', 'for', 'la', 'las', 'los', 'of', 'the', 'to', 'y']);
    const normalize = (value) => value.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .trim()
      .replace(/\s+/g, ' ');
    const getMatches = () => {
      const query = normalize(searchInput.value);
      if (!query) return [];
      const words = query.split(' ').filter((word) => word && !stopWords.has(word));
      if (!words.length) return [];
      return searchItems
        .filter((item) => searchCategory.value === 'all' || item.category === searchCategory.value)
        .map((item, index) => {
          const title = item.title[isEnglish ? 1 : 0];
          const summary = item.summary[isEnglish ? 1 : 0];
          const searchable = normalize(`${item.title.join(' ')} ${item.summary.join(' ')} ${item.terms}`);
          if (!words.every((word) => searchable.includes(word))) return null;
          const score = (normalize(title).includes(query) ? 10 : 0)
            + (searchable.includes(query) ? 3 : 0)
            + words.length;
          return { ...item, title, summary, score, index };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .slice(0, 7);
    };
    const closeResults = () => {
      searchResults.hidden = true;
      searchInput.setAttribute('aria-expanded', 'false');
    };
    const renderResults = () => {
      const query = searchInput.value.trim();
      if (!query) {
        searchResults.replaceChildren();
        closeResults();
        return [];
      }

      const matches = getMatches();
      if (matches.length) {
        searchResults.innerHTML = matches.map(({ title, summary, href }) =>
          `<a class="site-search__result" href="${href}"><strong>${title}</strong><span>${summary}</span></a>`
        ).join('');
      } else {
        searchResults.innerHTML = `<p class="site-search__empty">${isEnglish ? 'No matching results. Try another term or category.' : 'No encontramos resultados. Prueba con otro término o categoría.'}</p>`;
      }
      searchResults.hidden = false;
      searchInput.setAttribute('aria-expanded', 'true');
      return matches;
    };

    searchInput.addEventListener('input', renderResults);
    searchCategory.addEventListener('change', renderResults);
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeResults();
    });
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const matches = renderResults();
      if (matches.length) window.location.href = matches[0].href;
    });
    document.addEventListener('click', (event) => {
      if (!searchForm.contains(event.target)) closeResults();
    });
  }

  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('navlinks');
  if (toggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', isEnglish
        ? (open ? 'Close menu' : 'Open menu')
        : (open ? 'Cerrar menú' : 'Abrir menú'));
    };
    toggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // Language switcher — preserves current page path
  document.querySelectorAll('[data-language]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-language');
      const path = window.location.pathname.replace(/\/$/, '') || '/';

      let newPath;
      if (path === '/demo' || path === '/demo/index.html' || path === '/en/demo' || path === '/en/demo/index.html') {
        newPath = target === 'es' ? '/demo' : '/en/demo';
      } else if (path === '/es/precios' || path === '/es/precios/index.html' || path === '/en/pricing' || path === '/en/pricing/index.html') {
        newPath = target === 'es' ? '/es/precios' : '/en/pricing';
      } else if (path === '/es/nosotros' || path === '/es/nosotros/index.html' || path === '/en/about-us' || path === '/en/about-us/index.html') {
        newPath = target === 'es' ? '/es/nosotros' : '/en/about-us';
      } else if (target === 'es') {
        if (path === '/en' || path === '/en/index.html') {
          newPath = '/';
        } else if (path.startsWith('/en/')) {
          newPath = path.replace('/en/', '/es/');
        } else {
          newPath = path; // already Spanish or root
        }
      } else {
        // to English
        if (path === '/' || path === '/index.html' || path === '/es' || path === '/es/index.html') {
          newPath = '/en/';
        } else if (path.startsWith('/es/')) {
          newPath = path.replace('/es/', '/en/');
        } else if (!path.startsWith('/en')) {
          newPath = '/en' + (path === '/' ? '/' : path);
        } else {
          newPath = path;
        }
      }

      if (newPath !== path) {
        window.location.href = newPath + window.location.search + window.location.hash;
      }
    });
  });

  // Mark current language button
  const isEn = window.location.pathname.startsWith('/en');
  document.querySelectorAll('[data-language]').forEach((btn) => {
    const lang = btn.getAttribute('data-language');
    btn.setAttribute('aria-pressed', (lang === 'en' && isEn) || (lang === 'es' && !isEn) ? 'true' : 'false');
  });
})();
