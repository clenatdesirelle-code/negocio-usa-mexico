(function () {
  document.querySelectorAll('.portrait-image').forEach((image) => {
    const hideBrokenImage = () => { image.hidden = true; };
    image.addEventListener('error', hideBrokenImage);
    if (image.loading !== 'lazy' && image.complete && !image.naturalWidth) hideBrokenImage();
  });

  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('navlinks');
  if (toggle && nav) {
    const isEnglish = document.documentElement.lang === 'en';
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
      if (path === '/es/nosotros' || path === '/es/nosotros/index.html' || path === '/en/about-us' || path === '/en/about-us/index.html') {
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

  const assistantScript = document.createElement('script');
  assistantScript.src = '/js/assistant.js';
  document.body.appendChild(assistantScript);
})();
