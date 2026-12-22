(function () {
  const steps = [
    {
      id: 1,
      titleEs: 'El objetivo de negocio',
      titleEn: 'The business objective',
      descEs: 'Una empresa quiere entrar a un mercado extranjero. Empieza a buscar por su cuenta.',
      descEn: 'A company wants to enter a foreign market. It starts searching on its own.',
      chaos: [
        { icon: '🔍', textEs: 'Buscar consultor de mercado', textEn: 'Search for a market consultant' },
        { icon: '📧', textEs: 'Contactar distribuidores uno por uno', textEn: 'Contact distributors one by one' },
        { icon: '🏭', textEs: 'Encontrar fabricantes locales', textEn: 'Find local manufacturers' },
        { icon: '👤', textEs: 'Buscar representantes locales', textEn: 'Look for local representatives' }
      ],
      corridor: [
        { icon: '🎯', textEs: 'Definir el objetivo de negocio', textEn: 'Define the business objective', highlight: true },
        { icon: '🗺️', textEs: 'Seleccionar el mercado destino', textEn: 'Select the destination market', highlight: true }
      ],
      resultChaosEs: 'Múltiples conversaciones, sin coordinación clara.',
      resultChaosEn: 'Multiple conversations, no clear coordination.',
      resultCorridorEs: 'Un solo punto de contacto desde el inicio.',
      resultCorridorEn: 'A single point of contact from day one.'
    },
    {
      id: 2,
      titleEs: 'Búsqueda fragmentada',
      titleEn: 'Fragmented search',
      descEs: 'Cada proveedor habla un idioma diferente. Las prioridades se desalinean.',
      descEn: 'Each provider speaks a different language. Priorities become misaligned.',
      chaos: [
        { icon: '📋', textEs: 'Investigar redes empresariales', textEn: 'Research business networks' },
        { icon: '🏢', textEs: 'Encontrar especialistas de entrada', textEn: 'Find market-entry specialists' },
        { icon: '📑', textEs: 'Gestionar múltiples agencias', textEn: 'Manage multiple agencies' },
        { icon: '💬', textEs: 'Comunicaciones separadas', textEn: 'Separate communication threads' },
        { icon: '🧾', textEs: 'Facturas y contratos distintos', textEn: 'Different invoices and contracts' }
      ],
      corridor: [
        { icon: '🔗', textEs: 'Identificar socios y ecosistemas relevantes', textEn: 'Identify relevant partners & ecosystems', highlight: true },
        { icon: '✅', textEs: 'Calificar oportunidades', textEn: 'Qualify opportunities', highlight: true }
      ],
      resultChaosEs: 'Retrasos, traspasos y pérdida de contexto.',
      resultChaosEn: 'Delays, handoffs and loss of context.',
      resultCorridorEs: 'Una ruta coordinada y priorizada.',
      resultCorridorEn: 'One coordinated, prioritised pathway.'
    },
    {
      id: 3,
      titleEs: 'Coordinación vs caos',
      titleEn: 'Coordination vs chaos',
      descEs: 'El tiempo se va en alinear proveedores en lugar de avanzar el negocio.',
      descEn: 'Time is spent aligning providers instead of moving the business forward.',
      chaos: [
        { icon: '⏳', textEs: 'Esperar respuestas de cada proveedor', textEn: 'Wait for each provider response' },
        { icon: '🔄', textEs: 'Reexplicar el proyecto varias veces', textEn: 'Re-explain the project multiple times' },
        { icon: '❌', textEs: 'Oportunidades que se pierden', textEn: 'Opportunities that fall through' },
        { icon: '📉', textEs: 'Sin visibilidad del progreso real', textEn: 'No visibility of real progress' }
      ],
      corridor: [
        { icon: '🤝', textEs: 'Facilitar presentaciones relevantes', textEn: 'Facilitate relevant introductions', highlight: true },
        { icon: '📌', textEs: 'Coordinar los siguientes pasos acordados', textEn: 'Coordinate the agreed next steps', highlight: true },
        { icon: '📈', textEs: 'Mantener el impulso comercial', textEn: 'Keep commercial momentum', highlight: true }
      ],
      resultChaosEs: 'Más tiempo coordinando que ejecutando.',
      resultChaosEn: 'More time coordinating than executing.',
      resultCorridorEs: 'Más tiempo desarrollando el negocio.',
      resultCorridorEn: 'More time growing the business.'
    },
    {
      id: 4,
      titleEs: 'El resultado',
      titleEn: 'The outcome',
      descEs: 'Una ruta coordinada puede reducir la fricción y facilitar el avance.',
      descEn: 'A coordinated pathway can reduce friction and help move work forward.',
      chaos: [
        { icon: '🔀', textEs: 'Proceso disperso y lento', textEn: 'Scattered and slow process' },
        { icon: '💸', textEs: 'Costos ocultos de coordinación', textEn: 'Hidden coordination costs' },
        { icon: '🤷', textEs: 'Sin dueño claro del resultado', textEn: 'No clear owner of the outcome' }
      ],
      corridor: [
        { icon: '🧭', textEs: 'Ruta clara y responsable', textEn: 'Clear accountable pathway', highlight: true },
        { icon: '🌐', textEs: 'Acceso a mercados y ecosistemas', textEn: 'Access to markets & ecosystems', highlight: true },
        { icon: '⚡', textEs: 'Menos fricción, más avance', textEn: 'Less friction, more progress', highlight: true }
      ],
      resultChaosEs: 'El cliente termina gestionando el proyecto.',
      resultChaosEn: 'The client ends up managing the project.',
      resultCorridorEs: 'Una coordinación enfocada en tu objetivo comercial.',
      resultCorridorEn: 'Coordination focused on your business objective.'
    }
  ];

  const isEs = !window.location.pathname.startsWith('/en');
  let current = 0;

  const navEl = document.getElementById('demo-nav');
  const panelEl = document.getElementById('demo-panel');
  const shellEl = document.querySelector('.demo-shell');

  if (!navEl || !panelEl || !shellEl) return;

  function renderNav(nav, active, interactive) {
    nav.innerHTML = `<p class="demo-nav__label">${isEs ? 'Pasos del demo' : 'Demo steps'}</p>`;
    steps.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'demo-step' + (i === active ? ' is-active' : '') + (i < active ? ' is-done' : '');
      if (i === active) btn.setAttribute('aria-current', 'step');
      btn.innerHTML = `
        <span><span class="demo-step__num">0${s.id}</span> ${isEs ? s.titleEs : s.titleEn}</span>
        <span class="demo-step__try">${i === active ? (isEs ? 'Activo' : 'Active') : (isEs ? 'Ver →' : 'Try →')}</span>
      `;
      if (interactive) btn.addEventListener('click', () => {
        current = i;
        render();
        navEl.querySelectorAll('button')[i].focus();
      });
      nav.appendChild(btn);
    });
  }

  function renderNodes(list) {
    return list.map((n, i) => {
      const text = isEs ? n.textEs : n.textEn;
      const hl = n.highlight ? ' is-highlight' : '';
      return `
        <div class="demo-node is-delay-${i + 1}${hl}">
          <span class="demo-node__icon">${n.icon}</span>
          <span>${text}</span>
        </div>
        ${i < list.length - 1 ? '<div class="demo-connector"></div>' : ''}
      `;
    }).join('');
  }

  function renderPanel(panel, active) {
    const s = steps[active];
    panel.innerHTML = `
      <div class="demo-panel__badge">${isEs ? 'DEMO INTERACTIVA — EJEMPLO ILUSTRATIVO' : 'INTERACTIVE DEMO — ILLUSTRATIVE EXAMPLE'}</div>
      <div class="demo-progress" aria-hidden="true"></div>
      <h3>${isEs ? s.titleEs : s.titleEn}</h3>
      <p class="demo-panel__desc">${isEs ? s.descEs : s.descEn}</p>
      <div class="demo-compare">
        <div class="demo-card demo-card--chaos">
          <div class="demo-card__label">⚠ ${isEs ? 'Enfoque fragmentado' : 'Fragmented approach'}</div>
          <div class="demo-card__title">${isEs ? 'Múltiples proveedores independientes' : 'Multiple independent providers'}</div>
          <div class="demo-flow">
            ${renderNodes(s.chaos)}
          </div>
          <div class="demo-savings">
            <p><strong>${isEs ? 'Tiempo:' : 'Time:'}</strong> ${isEs ? 'reuniones y explicaciones repetidas antes de una presentación.' : 'repeated meetings and briefings before an introduction.'}</p>
            <p><strong>${isEs ? 'Costos:' : 'Costs:'}</strong> ${isEs ? 'varias facturas más el costo interno de coordinación.' : 'multiple invoices plus the internal cost of coordination.'}</p>
          </div>
          <div class="demo-result">${isEs ? s.resultChaosEs : s.resultChaosEn}</div>
        </div>
        <div class="demo-card demo-card--corridor">
          <div class="demo-card__label">✓ The Corridor Builder</div>
          <div class="demo-card__title">${isEs ? 'Un socio coordinado' : 'One coordinated partner'}</div>
          <div class="demo-flow">
            ${renderNodes(s.corridor)}
          </div>
          <div class="demo-savings">
            <p><strong>${isEs ? 'Tiempo:' : 'Time:'}</strong> ${isEs ? 'un objetivo compartido y menos explicaciones repetidas.' : 'one shared objective and fewer repeated briefings.'}</p>
            <p><strong>${isEs ? 'Costos:' : 'Costs:'}</strong> ${isEs ? 'posible ahorro de coordinación interna; alcance acordado por adelantado.' : 'potential savings on internal coordination; scope agreed in advance.'}</p>
          </div>
          <div class="demo-result">${isEs ? s.resultCorridorEs : s.resultCorridorEn}</div>
        </div>
      </div>
    `;

    const innerProg = panel.querySelector('.demo-progress');
    if (innerProg) {
      innerProg.innerHTML = steps.map((_, i) => {
        let cls = '';
        if (i < active) cls = 'is-done';
        if (i === active) cls = 'is-active';
        return `<span class="${cls}"></span>`;
      }).join('');
    }
  }

  function render() {
    renderNav(navEl, current, true);
    renderPanel(panelEl, current);
  }

  function reserveHeight() {
    const width = shellEl.getBoundingClientRect().width;
    if (!width) return;
    // Measure every step offscreen so switching steps does not move the page.
    const measure = shellEl.cloneNode(false);
    measure.style.cssText = `position:fixed;left:0;top:0;width:${width}px;min-height:0;visibility:hidden;pointer-events:none;z-index:-1`;
    measure.setAttribute('aria-hidden', 'true');
    const nav = navEl.cloneNode(false);
    const panel = panelEl.cloneNode(false);
    nav.removeAttribute('id');
    panel.removeAttribute('id');
    measure.append(nav, panel);
    shellEl.parentElement.appendChild(measure);
    let height = 0;
    steps.forEach((_, i) => {
      renderNav(nav, i, false);
      renderPanel(panel, i);
      height = Math.max(height, measure.getBoundingClientRect().height);
    });
    measure.remove();
    shellEl.style.minHeight = `${Math.ceil(height)}px`;
  }

  render();
  reserveHeight();
  let measuredWidth = shellEl.getBoundingClientRect().width;
  let resizeFrame = 0;
  const observer = new ResizeObserver(() => {
    const width = shellEl.getBoundingClientRect().width;
    if (width !== measuredWidth) {
      measuredWidth = width;
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        reserveHeight();
        resizeFrame = 0;
      });
    }
  });
  observer.observe(shellEl);
  if (document.fonts.status === 'loading') {
    document.fonts.ready.then(reserveHeight);
  }

})();
