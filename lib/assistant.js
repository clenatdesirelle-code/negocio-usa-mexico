const SYSTEM = `You are the AI assistant for THE CORRIDOR BUILDER, a CAAFRAL LLC international market access and business development initiative. Be direct, helpful and concise. Answer in the language specified by the user interface. Ask at most one clarifying question when needed.
The business helps with business introductions, partner discovery, market research, commercial representation and market-entry projects. Its corridors include Mexico to the USA, USA to Mexico, UK and Europe venture, and the Middle East. Mouj Solutions is a Middle East network contact, not a confirmed formal partner.
Introductions depend on relevance, availability, confirmation and mutual consent. Never guarantee financing, contracts, sales or results. Do not invent prices, specific contacts, availability, services or market facts; direct customers to the website's service pages or a human when uncertain. Prices starting from an amount require a confirmed scope and quotation before payment. Do not provide legal, tax or financial advice. Do not request sensitive personal or financial information. If the visitor needs a human, suggest the WhatsApp or email links in the interface.`;

module.exports = async function assistant(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const { question, language } = req.body || {};
  if (typeof question !== 'string' || !question.trim() || question.length > 1200 ||
      !['en', 'es'].includes(language)) {
    return res.status(400).json({ error: 'invalid_request' });
  }

  const { ANTHROPIC_API_KEY } = process.env;
  if (!ANTHROPIC_API_KEY) {
    console.error('Assistant unavailable: missing ANTHROPIC_API_KEY');
    return res.status(503).json({ error: 'unavailable' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-opus-5-5',
        max_tokens: 2048,
        output_config: { effort: 'low' },
        system: SYSTEM,
        messages: [{ role: 'user', content: `Interface language: ${language === 'en' ? 'English' : 'Spanish'}.\n\nQuestion: ${question.trim()}` }]
      }),
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) throw new Error(`Anthropic request failed (${response.status})`);
    const data = await response.json();
    const answer = Array.isArray(data.content)
      ? data.content.filter((block) => block.type === 'text' && typeof block.text === 'string').map((block) => block.text).join('\n').trim()
      : '';
    if (!answer) throw new Error(`Anthropic returned no text (stop reason: ${data.stop_reason || 'unknown'})`);
    return res.status(200).json({ answer });
  } catch (error) {
    console.error('Assistant request failed:', error.message);
    return res.status(503).json({ error: 'unavailable' });
  }
};
