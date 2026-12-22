(function () {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dock = document.querySelector('.action-dock');
  const dockToggle = dock?.querySelector('.action-dock__toggle');
  const dockActions = dock?.querySelector('.action-dock__actions');

  if (dockToggle && dockActions) {
    dockToggle.addEventListener('click', () => {
      const expanded = dockToggle.getAttribute('aria-expanded') === 'true';
      dockToggle.setAttribute('aria-expanded', String(!expanded));
      dockActions.hidden = expanded;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && dockToggle.getAttribute('aria-expanded') === 'true') {
        dockToggle.setAttribute('aria-expanded', 'false');
        dockActions.hidden = true;
        dockToggle.focus();
      }
    });
  }

  if (reducedMotionQuery.matches) return;

  let revealObserver;
  let heroObserver;
  let heroFrame = 0;
  let activeHeroImages = new Set();
  const heroMedia = window.matchMedia('(pointer: fine)');

  const setupReveal = () => {
    const revealTargets = document.querySelectorAll([
      '.home-hero > *',
      '.portal-hero .wrap > *',
      '.about-hero .wrap > *',
      '.pricing-hero .wrap > *',
      '.demo-page .section-head > *',
      '.service-card',
      '.corridor-card',
      '.home-team .section-head',
      '.team-preview article',
      '.jorge-card',
      '.daisy-card',
      '.profile',
      '.pricing-card',
      '.cap-card',
      '.partner-card',
      '.compare details'
    ].join(','));

    revealObserver?.disconnect();
    if (!('IntersectionObserver' in window) || !revealTargets.length) return;

    revealObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.classList.remove('is-pending');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    document.documentElement.classList.add('motion-ready');
    revealTargets.forEach((element) => {
      if (element.classList.contains('motion-reveal')) return;
      const siblingIndex = element.parentElement
        ? Array.from(element.parentElement.children).indexOf(element)
        : 0;
      element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 5) * 65}ms`);
      element.classList.add('motion-reveal', 'is-pending');
      revealObserver.observe(element);
    });
  };

  if (heroMedia.matches) {
    const cards = document.querySelectorAll('.service-card, .pricing-card, .cap-card');
    cards.forEach((card) => {
      let pointerFrame = 0;
      card.addEventListener('pointermove', (event) => {
        if (pointerFrame) return;
        pointerFrame = window.requestAnimationFrame(() => {
          card.style.setProperty('--pointer-x', `${event.offsetX}px`);
          card.style.setProperty('--pointer-y', `${event.offsetY}px`);
          pointerFrame = 0;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        if (pointerFrame) {
          window.cancelAnimationFrame(pointerFrame);
          pointerFrame = 0;
        }
        card.style.removeProperty('--pointer-x');
        card.style.removeProperty('--pointer-y');
      }, { passive: true });
    });
  }

  const setupHeroDrift = () => {
    heroObserver?.disconnect();
    if (heroFrame) {
      window.cancelAnimationFrame(heroFrame);
      heroFrame = 0;
    }
    activeHeroImages = new Set();

    const heroImages = document.querySelectorAll('.portal-hero__image');
    if (!heroImages.length || !('IntersectionObserver' in window)) return;

    heroObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeHeroImages.add(entry.target);
        else activeHeroImages.delete(entry.target);
      });
      requestHeroUpdate();
    }, { threshold: 0.01, rootMargin: '100px 0px' });
    heroImages.forEach((image) => heroObserver.observe(image));
  };

  const updateHeroDrift = () => {
    activeHeroImages.forEach((image) => {
      const bounds = image.parentElement.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      const offset = Math.max(-12, Math.min(12, (progress - 0.5) * 24));
      image.style.setProperty('--hero-drift', `${offset.toFixed(2)}px`);
    });
    heroFrame = 0;
  };

  function requestHeroUpdate() {
    if (heroFrame) return;
    heroFrame = window.requestAnimationFrame(updateHeroDrift);
  }

  const onRouteChange = () => {
    window.requestAnimationFrame(() => {
      setupReveal();
      setupHeroDrift();
    });
  };

  window.addEventListener('scroll', requestHeroUpdate, { passive: true });
  window.addEventListener('resize', requestHeroUpdate, { passive: true });
  window.addEventListener('corridor:route-change', onRouteChange);

  setupReveal();
  setupHeroDrift();
})();
