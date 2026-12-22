(function () {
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

})();
