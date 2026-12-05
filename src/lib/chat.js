import { CHAT_API_URL } from '../config.js';
import { localAnswer } from './localAnswer.js';

export const aiEnabled = Boolean(CHAT_API_URL);

// Returns { text, source } where source is 'ai' or 'local'.
// Falls back to the built-in answers if the AI backend is missing or fails.
export async function askBot(history) {
  const question = history[history.length - 1].content;

  if (aiEnabled) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.reply) return { text: data.reply, source: 'ai' };
      if (res.status === 429 && data.error) return { text: data.error, source: 'local' };
    } catch {
      // network error or timeout: fall through to the built-in answers
    } finally {
      clearTimeout(timer);
    }
  }

  return { text: localAnswer(question), source: 'local' };
}
