(function () {
  const english = document.documentElement.lang === 'en';
  const text = english ? {
    open: 'Ask our AI', title: 'The Corridor Assistant', close: 'Close assistant',
    intro: 'Ask about our services and international business corridors.',
    notice: 'AI guidance may be inaccurate. Please do not share sensitive information. Questions are sent to Anthropic.',
    placeholder: 'How can you help me enter a new market?', label: 'Your question',
    initial: 'Your answer will appear here.', send: 'Send', sending: 'Sending…',
    limit: 'Too many requests. Please try again later or contact a person.',
    error: 'The assistant is unavailable right now. Please contact a person.',
    human: 'Talk to a person on WhatsApp', email: 'Email us'
  } : {
    open: 'Pregunta a la IA', title: 'Asistente de The Corridor', close: 'Cerrar asistente',
    intro: 'Pregunta sobre nuestros servicios y corredores de negocios internacionales.',
    notice: 'La orientación de IA puede ser incorrecta. No compartas información confidencial. Las preguntas se envían a Anthropic.',
    placeholder: '¿Cómo pueden ayudarme a entrar en un nuevo mercado?', label: 'Tu pregunta',
    initial: 'Tu respuesta aparecerá aquí.', send: 'Enviar', sending: 'Enviando…',
    limit: 'Demasiadas consultas. Inténtalo más tarde o contacta a una persona.',
    error: 'El asistente no está disponible ahora. Contacta a una persona.',
    human: 'Hablar con una persona por WhatsApp', email: 'Escríbenos'
  };

  const container = document.createElement('div');
  container.className = 'assistant';
  container.innerHTML = `
    <section class="assistant__panel" id="assistant-panel" aria-labelledby="assistant-title" hidden>
      <div class="assistant__header"><h2 id="assistant-title"></h2><button class="assistant__close" type="button">×</button></div>
      <div class="assistant__body">
        <p class="assistant__intro"></p>
        <div class="assistant__answer" role="status" aria-live="polite"></div>
        <form class="assistant__form">
          <label for="assistant-question"></label>
          <textarea id="assistant-question" maxlength="1200" required></textarea>
          <div class="assistant__actions"><span class="assistant__count">0/1,200</span><button type="submit"></button></div>
        </form>
        <p class="assistant__notice"></p>
        <div class="assistant__contact"><a href="https://wa.me/525531384528" target="_blank" rel="noopener"></a><a href="mailto:business@caafral.com"></a></div>
      </div>
    </section>
    <button class="assistant__toggle" type="button" aria-controls="assistant-panel" aria-expanded="false"></button>`;
  const dock = document.querySelector('.action-dock__actions') || document.querySelector('.action-dock');
  (dock || document.body).prepend(container);
  const find = (selector) => container.querySelector(selector);
  const panel = find('.assistant__panel');
  const toggle = find('.assistant__toggle');
  const close = find('.assistant__close');
  const question = find('textarea');
  const answer = find('.assistant__answer');
  const send = find('[type="submit"]');
  find('#assistant-title').textContent = text.title;
  close.setAttribute('aria-label', text.close);
  find('.assistant__intro').textContent = text.intro;
  find('label').textContent = text.label;
  question.placeholder = text.placeholder;
  answer.textContent = text.initial;
  send.textContent = text.send;
  toggle.textContent = text.open;
  find('.assistant__notice').textContent = text.notice;
  find('.assistant__contact a:first-child').textContent = text.human;
  find('.assistant__contact a:last-child').textContent = text.email;

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) question.focus();
    else toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  container.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  question.addEventListener('input', () => {
    find('.assistant__count').textContent = `${question.value.length}/1,200`;
  });
  find('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const value = question.value.trim();
    if (!value) {
      question.focus();
      return;
    }
    send.disabled = true;
    send.textContent = text.sending;
    answer.textContent = text.sending;
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: value, language: english ? 'en' : 'es' })
      });
      if (response.status === 429) {
        answer.textContent = text.limit;
      } else {
        if (!response.ok) throw new Error('Assistant unavailable');
        const data = await response.json();
        if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty answer');
        answer.textContent = data.answer;
      }
    } catch (error) {
      answer.textContent = text.error;
    } finally {
      send.disabled = false;
      send.textContent = text.send;
    }
  });
})();
