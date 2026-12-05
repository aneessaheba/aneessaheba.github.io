import { skills } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <Section id="skills" number="04" eyebrow="Skills" title="The toolkit.">
      <Reveal>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.area} className="bg-surface p-6">
              <dt className="font-display text-xl font-medium tracking-tight">{s.area}</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {s.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
