import { useState } from 'react';
import { ArrowUp, FileText, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { profile } from '../data/profile.js';

const starters = ['What are you working on right now?', 'Which projects use RAG?', 'What did you do at HP?'];

const socials = [
  { icon: Github, href: profile.links.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
  { icon: Youtube, href: profile.links.youtube, label: 'YouTube' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero({ onChat }) {
  const [question, setQuestion] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onChat(question.trim() || undefined);
    setQuestion('');
  };

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-3 pr-4 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            Open to {profile.openTo}
          </p>

          <h1 className="mt-6 font-display text-[3.4rem] font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.4rem]">
            Hi, I'm Anees<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 max-w-xl font-display text-2xl italic leading-snug text-muted sm:text-3xl">
            I work on large language models, agentic AI and deep learning.
          </p>
          <p className="mt-5 max-w-xl text-lg text-muted">
            {profile.program} student at {profile.school}. I make long-context inference cheaper, build agents that fix real GitHub issues, and train Transformers from scratch. Before that, a year at HP building support chatbots.
          </p>

          <form onSubmit={submit} className="mt-8 max-w-xl">
            <label htmlFor="hero-ask" className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Ask me anything
            </label>
            <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-5 shadow-card transition-colors focus-within:border-accent">
              <input
                id="hero-ask"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. Have you fine-tuned LLMs?"
                maxLength={500}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted/70"
              />
              <button type="submit" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition hover:brightness-110" aria-label="Ask">
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {starters.map((s) => (
                <button key={s} type="button" onClick={() => onChat(s)} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent">
                  {s}
                </button>
              ))}
            </div>
          </form>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#chess" className="btn-ghost">
              <span aria-hidden="true" className="text-base leading-none">♞</span>
              Play me at chess
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              <FileText className="h-4 w-4" />
              Résumé
            </a>
            <div className="ml-1 flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="checker absolute -right-5 -top-5 h-40 w-40 rounded-3xl sm:-right-8 sm:-top-8 sm:h-56 sm:w-56" aria-hidden="true" />
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-3xl bg-accent-soft sm:-bottom-7 sm:-left-7 sm:h-44 sm:w-44" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift">
            <img src={profile.photo} alt="Portrait of Anees Saheba Guddi" width="847" height="847" className="aspect-[5/6] w-full object-cover object-top" />
          </div>
          <div className="absolute -bottom-4 right-4 rounded-2xl border border-line bg-surface px-4 py-3 shadow-card sm:right-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">Based in</p>
            <p className="font-medium">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
