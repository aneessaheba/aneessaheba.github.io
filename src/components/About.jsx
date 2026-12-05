import { profile, projects } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const facts = [
  { value: String(projects.length), label: 'projects on this page' },
  { value: 'May 2027', label: 'graduating from SJSU' },
  { value: '1 year', label: 'as an SDE at HP' },
  { value: '3.6 / 4.0', label: 'graduate GPA' },
];

export default function About() {
  return (
    <Section id="about" number="01" eyebrow="About" title="Models, and the systems around them.">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed">
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-ink' : 'text-muted'}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={100}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {facts.map((f) => (
              <div key={f.label} className="bg-surface p-5">
                <dd className="font-display text-3xl font-medium tracking-tight">{f.value}</dd>
                <dt className="mt-1 text-sm text-muted">{f.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
