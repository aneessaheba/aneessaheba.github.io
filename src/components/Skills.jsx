import { useEffect, useState } from 'react';
import { BarChart3, Bot, BrainCircuit, Cloud, Code2, Database, Eye, Gamepad2, LineChart, Sparkles, Workflow, Wrench } from 'lucide-react';
import { skills } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const icons = {
  'LLMs & Generative AI': Sparkles,
  'Agentic AI & RAG': Bot,
  'Deep Learning': BrainCircuit,
  'Computer Vision': Eye,
  'Reinforcement Learning': Gamepad2,
  'Machine Learning': LineChart,
  'Data Engineering': Workflow,
  Databases: Database,
  'Cloud & DevOps': Cloud,
  'Analysis & Visualization': BarChart3,
  'Languages & Frameworks': Code2,
  Tools: Wrench,
};

// How many columns fit at the current screen width.
function useColumnCount() {
  const read = () => (window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 768px)').matches ? 2 : 1);
  const [count, setCount] = useState(read);
  useEffect(() => {
    const update = () => setCount(read());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return count;
}

// Rough card height in tag rows: a header plus the lines of tags that fit in a card `rowPx` wide.
const weight = (s, rowPx) => 3.6 + Math.ceil(s.items.reduce((n, item) => n + item.length * 7.2 + 34, 0) / rowPx);

// Share the cards out so the columns end level: biggest cards first, each into the
// shortest column so far, then back into their original order within each column.
function balance(list, count) {
  const rowPx = count === 3 ? 255 : 305;
  const columns = Array.from({ length: count }, () => ({ items: [], total: 0 }));
  const bySize = [...list].sort((a, b) => weight(b, rowPx) - weight(a, rowPx));
  for (const s of bySize) {
    const shortest = columns.reduce((a, b) => (b.total < a.total ? b : a));
    shortest.items.push(s);
    shortest.total += weight(s, rowPx);
  }
  return columns.map((c) => c.items.sort((a, b) => list.indexOf(a) - list.indexOf(b)));
}

export default function Skills() {
  const columns = balance(skills, useColumnCount());

  return (
    <Section id="skills" number="06" eyebrow="Skills" title="The toolkit.">
      <div className="flex items-stretch gap-6">
        {columns.map((column, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-6">
            {column.map((s) => {
              const Icon = icons[s.area] ?? Wrench;
              return (
                <Reveal key={s.area} delay={c * 60} className="grow">
                  <div className="card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-xl font-medium leading-tight tracking-tight">{s.area}</h3>
                      <span className="ml-auto font-mono text-xs text-muted">{String(s.items.length).padStart(2, '0')}</span>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <li key={item} className="rounded-full border border-line bg-bg px-3 py-1 text-sm text-ink/80 transition-colors hover:border-accent hover:text-accent">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ))}
      </div>
    </Section>
  );
}
