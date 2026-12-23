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

})();
