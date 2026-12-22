(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  if (reducedMotion) return;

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

  if ('IntersectionObserver' in window && revealTargets.length) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.classList.remove('is-pending');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -36px 0px' });

    document.documentElement.classList.add('motion-ready');
    revealTargets.forEach((element) => {
      const siblingIndex = Array.from(element.parentElement.children).indexOf(element);
      element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 5) * 65}ms`);
      element.classList.add('motion-reveal', 'is-pending');
      observer.observe(element);
    });
  }

  const cards = document.querySelectorAll('.service-card, .pricing-card, .cap-card');
  if (window.matchMedia('(pointer: fine)').matches) {
    cards.forEach((card) => {
      let pointerFrame = 0;
      let pointerX;
      let pointerY;
      card.addEventListener('pointermove', (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (pointerFrame) return;
        pointerFrame = window.requestAnimationFrame(() => {
          const bounds = card.getBoundingClientRect();
          card.style.setProperty('--pointer-x', `${pointerX - bounds.left}px`);
          card.style.setProperty('--pointer-y', `${pointerY - bounds.top}px`);
          pointerFrame = 0;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
        card.style.removeProperty('--pointer-x');
        card.style.removeProperty('--pointer-y');
      });
    });
  }

  const heroImages = document.querySelectorAll('.portal-hero__image');
  if (heroImages.length) {
    let frame = 0;
    const activeImages = new Set();
    const updateHeroDrift = () => {
      frame = 0;
      activeImages.forEach((image) => {
        const bounds = image.parentElement.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
        const offset = Math.max(-18, Math.min(18, (progress - 0.5) * 36));
        image.style.setProperty('--hero-drift', `${offset.toFixed(2)}px`);
      });
    };
    const requestHeroUpdate = () => {
      if (!activeImages.size || frame) return;
      frame = window.requestAnimationFrame(updateHeroDrift);
    };
    window.addEventListener('scroll', requestHeroUpdate, { passive: true });
    window.addEventListener('resize', requestHeroUpdate, { passive: true });
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeImages.add(entry.target);
          else activeImages.delete(entry.target);
        });
        if (!activeImages.size && frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        requestHeroUpdate();
      }, { rootMargin: '100px 0px' });
      heroImages.forEach((image) => heroObserver.observe(image));
    } else {
      heroImages.forEach((image) => activeImages.add(image));
      requestHeroUpdate();
    }
  }
})();
