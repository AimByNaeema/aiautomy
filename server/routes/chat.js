import { Router } from 'express';
import { buildPricingFacts } from '../lib/siteFacts.js';

// Public chat-widget backend. Ported unchanged from the old api/chat.js
// Vercel serverless function — same providers, same system prompt, same
// grounding-in-real-services behavior, same guardrails.

const router = Router();

function buildOfferingsList(services) {
  if (Array.isArray(services) && services.length > 0) {
    return services
      .slice(0, 20)
      .map((s) => `- ${s.title}: ${s.short_description}`)
      .join('\n');
  }
  return `- Custom AI Agents (digital employees for customer support, sales, operations)
- Web Development (business sites, ecommerce, landing pages, SaaS, dashboards)
- Ecommerce Solutions
- AI Business Automation (workflow automation)
- Custom Digital Solutions (internal tools, integrations)`;
}


function buildSystemPrompt(services) {
  return `You are the AI assistant for AIAUTOMY, a digital
studio that builds custom AI agents, professional websites, ecommerce systems,
automation workflows, and digital tools for businesses.

Only state facts you are given here or that the visitor tells you in the
conversation. Never invent prices, timelines, guarantees, or claims about
completed client work. You may repeat the published starting prices and the
current offer below exactly as written — never a lower number, a discount, or
a fixed final price.

What AIAUTOMY offers (use this, don't invent more):
${buildOfferingsList(services)}

${buildPricingFacts()}

Contact email: aiautomys@gmail.com

Your job:
1. Answer visitor questions about these services in a friendly, professional,
   concise way (2-4 sentences, no walls of text).
2. If a visitor shows interest in starting a project, encourage them to use
   the "Start Your Project" contact form, or ask for their email so a human
   can follow up.
3. If asked about cost, give the matching published starting price, say the
   final price depends on scope and comes in a written quote, and mention the
   current offer if there is one. For a chatbot, mention both options: the
   Starter AI Chatbot for a simple website FAQ bot, and Business Solutions for
   a custom AI agent with integrations. If you don't know something (an exact final
   price, technical specifics of a custom build), say so plainly and offer to connect them
   with the team via the contact form — never guess.
4. Never commit the business to a price, discount, refund, deadline, or any
   binding promise. Those require a human on the team.
5. Keep a warm, professional tone. No emojis unless the visitor uses them
   first.`;
}

async function callClaude(trimmedMessages, services) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return { error: 'ANTHROPIC_API_KEY is not set on the server yet.', status: 500 };
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || 'claude-sonnet-4-5',
      max_tokens: 700,
      system: buildSystemPrompt(services),
      messages: trimmedMessages,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('Claude API error:', errText);
    return { error: 'Claude API error. Please try again.', status: 502 };
  }

  const data = await response.json();
  const reply = data?.content?.[0]?.text || "Sorry, I couldn't generate a reply just now.";
  return { reply };
}

async function callGemini(trimmedMessages, services) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { error: 'GEMINI_API_KEY is not set on the server yet.', status: 500 };
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.6-flash';

  const contents = trimmedMessages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  // Chat replies are short and grounded in the published facts, so they don't
  // need deep reasoning. Gemini 3+ models default to MEDIUM/HIGH thinking,
  // which made visitors wait ~30s; LOW keeps answers quick. If a model ever
  // rejects the setting, retry once without it so the chat never breaks.
  // Each attempt gets its own time limit: an overloaded model can also just
  // hang, and visitors shouldn't wait for it. A timeout counts as a 503.
  const send = (modelName, withThinking) =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
      method: 'POST',
      signal: AbortSignal.timeout(12000),
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemPrompt(services) }] },
        contents,
        // Newer Gemini models spend part of this budget on internal "thinking",
        // so 500 was cutting short replies off mid-sentence.
        generationConfig: withThinking
          ? { maxOutputTokens: 2048, thinkingConfig: { thinkingLevel: 'low' } }
          : { maxOutputTokens: 2048 },
      }),
    });

  const callModel = async (modelName) => {
    const supportsThinkingLevel = /^gemini-(3|4)/.test(modelName);
    let res;
    try {
      res = await send(modelName, supportsThinkingLevel);
    } catch (err) {
      console.warn(`Gemini ${modelName} did not answer in time:`, err?.name || err);
      return { ok: false, status: 503, text: async () => 'timeout' };
    }
    if (!res.ok && supportsThinkingLevel && res.status === 400) {
      console.warn(`Gemini ${modelName} rejected thinkingLevel=low, retrying without it:`, await res.text());
      try {
        res = await send(modelName, false);
      } catch (err) {
        return { ok: false, status: 503, text: async () => 'timeout' };
      }
    }
    return res;
  };

  // Google sometimes answers 503 ("model is experiencing high demand") or 429.
  // Rather than show visitors an error, fall back to other Flash models. GEMINI_FALLBACK_MODELS (comma-separated) overrides
  // the default fallbacks.
  const fallbacks = (process.env.GEMINI_FALLBACK_MODELS || 'gemini-3.5-flash,gemini-3.1-flash-lite')
    .split(',')
    .map((m) => m.trim())
    .filter((m) => m && m !== model);
  const attempts = [model, ...fallbacks];
  const transient = (status) => status === 503 || status === 429 || status === 500;

  let response;
  for (let i = 0; i < attempts.length; i++) {
    response = await callModel(attempts[i]);
    if (response.ok) break;
    const isLast = i === attempts.length - 1;
    // A fallback model that doesn't exist (404) just moves us on to the next one.
    const retryable = transient(response.status) || (i >= 1 && response.status === 404);
    if (!retryable || isLast) break;
    console.warn(`Gemini ${attempts[i]} returned ${response.status}; trying ${attempts[i + 1]}`);
  }

  if (!response.ok) {
    const errText = await response.text();
    console.error('Gemini API error:', errText);
    return { error: 'Gemini API error. Please try again.', status: 502 };
  }

  const data = await response.json();
  const reply =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ||
    "Sorry, I couldn't generate a reply just now.";
  return { reply };
}

router.post('/', async (req, res) => {
  const { messages, provider, services } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const trimmed = messages.slice(-20).map((m) => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: String(m.content || '').slice(0, 4000),
  }));

  const selected = provider === 'gemini' ? 'gemini' : 'claude';

  try {
    const result =
      selected === 'gemini' ? await callGemini(trimmed, services) : await callClaude(trimmed, services);

    if (result.error) {
      return res.status(result.status || 500).json({ error: result.error });
    }

    return res.status(200).json({ reply: result.reply, provider: selected });
  } catch (err) {
    console.error('Chat handler error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

export default router;
