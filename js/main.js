(function () {
  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('navlinks');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Language switcher — preserves current page path
  document.querySelectorAll('[data-language]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-language');
      const path = window.location.pathname.replace(/\/$/, '') || '/';

      let newPath;
      if (target === 'es') {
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
