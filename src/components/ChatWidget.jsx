import { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, X } from 'lucide-react';
import { profile } from '../data/profile.js';
import { aiEnabled, askBot } from '../lib/chat.js';
import RichText from './RichText.jsx';

const GREETING = {
  role: 'assistant',
  content: "Hey, I'm Anees! How's it going?",
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ChatWidget({ open, pending, onClose }) {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const messagesRef = useRef(messages);
  const busyRef = useRef(false);
  const handledNonce = useRef(0);
  messagesRef.current = messages;

  const send = async (text) => {
    const question = text.trim().slice(0, 1000);
    if (!question || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    const startedAt = Date.now();
    const history = [...messagesRef.current, { role: 'user', content: question }];
    setMessages(history);
    let reply;
    try {
      reply = await askBot(history);
    } catch {
      reply = { text: `Something went wrong on my side. You can email me at [${profile.email}](mailto:${profile.email}).`, source: 'local' };
    }
    // Keep the typing dots up for a moment that fits the reply's length, then show it all at once.
    if (!reducedMotion()) {
      const typingTime = Math.min(2600, 900 + reply.text.length * 9);
      const remaining = typingTime - (Date.now() - startedAt);
      if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));
    }
    setMessages((m) => [...m, { role: 'assistant', content: reply.text, source: reply.source }]);
    busyRef.current = false;
    setBusy(false);
  };

  // A question passed in from elsewhere on the page (hero box, suggestion chips).
  useEffect(() => {
    if (pending.open && pending.question && pending.nonce !== handledNonce.current) {
      handledNonce.current = pending.nonce;
      send(pending.question);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    // On phones the chat fills the screen, so stop the page scrolling behind it.
    const lock = window.matchMedia('(max-width: 639px)').matches;
    if (lock) document.body.style.overflow = 'hidden';
    return () => {
      if (lock) document.body.style.overflow = '';
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, busy, open]);

  const submit = (e) => {
    e.preventDefault();
    send(input);
    setInput('');
  };

  // Closed: nothing on screen. The chat opens from the navbar, the hero box and the contact section.
  if (!open) return null;

  return (
    <div role="dialog" aria-label="Chat with Anees" className="pop-in fixed inset-0 z-50 flex flex-col bg-surface sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[min(640px,calc(100dvh-2.5rem))] sm:w-[400px] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-line sm:shadow-lift">
      <header className="flex items-center gap-3 border-b border-line px-4 py-3">
        <img src={profile.photo} alt="" className="h-10 w-10 rounded-full object-cover object-top" />
        <div className="min-w-0 flex-1">
          <p className="font-medium leading-tight">Anees</p>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            {aiEnabled ? 'AI version of me' : 'Quick answers'}
          </p>
        </div>
        {messages.length > 1 && (
          <button type="button" onClick={() => setMessages([GREETING])} disabled={busy} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink disabled:opacity-40" aria-label="Start a new chat" title="Start a new chat">
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
        <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink" aria-label="Close chat">
          <X className="h-5 w-5" />
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-[0.95rem] leading-snug text-on-accent">{m.content}</p>
            </div>
          ) : (
            <div key={i} className={`flex flex-col items-start ${i > 0 ? 'pop-in' : ''}`}>
              <div className="max-w-[90%] rounded-2xl rounded-bl-md bg-sunken px-3.5 py-2.5 text-[0.95rem] leading-snug">
                <RichText text={m.content} />
              </div>
              {m.source === 'local' && aiEnabled && <p className="mt-1 pl-1 text-xs text-muted">The AI is unavailable right now, so this is a quick built-in answer.</p>}
            </div>
          )
        )}
        {busy && (
          <div className="flex justify-start">
            <div className="typing flex items-center gap-1 rounded-2xl rounded-bl-md bg-sunken px-4 py-3.5" role="status" aria-label="Typing">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="border-t border-line p-3">
        <div className="flex items-center gap-2 rounded-full border border-line bg-bg p-1 pl-4 focus-within:border-accent">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            maxLength={1000}
            autoComplete="off"
            aria-label="Your message"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-base outline-none placeholder:text-muted/70"
          />
          <button type="submit" disabled={busy || !input.trim()} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition hover:brightness-110 disabled:opacity-40" aria-label="Send">
            <ArrowUp className="h-[18px] w-[18px]" />
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-muted">
          {aiEnabled ? 'These replies are written by an AI in my voice, so they can be wrong. For anything important,' : 'Quick automatic answers from my portfolio. For anything else,'}{' '}
          <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-ink">
            email me
          </a>
          .
        </p>
      </form>
    </div>
  );
}
