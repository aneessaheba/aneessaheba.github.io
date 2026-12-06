import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { articles, profile } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const FIRST = 6;

export default function Writing() {
  const [all, setAll] = useState(false);
  const shown = all ? articles : articles.slice(0, FIRST);

  return (
    <Section id="writing" number="05" eyebrow="Writing" title="What I've written.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a, i) => (
          <Reveal key={a.url} delay={(i % 3) * 60}>
            <a href={a.url} target="_blank" rel="noreferrer" className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
              <div className="aspect-[16/9] overflow-hidden border-b border-line bg-sunken">
                <img src={a.image} alt="" width="800" height="450" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{a.date}</p>
                <h3 className="mt-2 font-display text-xl font-medium leading-snug tracking-tight">{a.title}</h3>
                <p className="mt-auto flex items-center gap-1 pt-4 text-sm text-accent">
                  Read on Medium
                  <ArrowUpRight className="h-4 w-4" />
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {!all && articles.length > FIRST && (
          <button type="button" onClick={() => setAll(true)} className="btn-ghost">
            Show all {articles.length} articles
          </button>
        )}
        <a href={profile.links.medium} target="_blank" rel="noreferrer" className="btn-ghost">
          My Medium profile
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}
