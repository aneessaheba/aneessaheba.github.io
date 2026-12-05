import { education, experience, publications } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

function Row({ period, title, place, children }) {
  return (
    <Reveal className="grid gap-2 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[13rem_1fr] md:gap-8">
      <p className="font-mono text-sm text-muted">{period}</p>
      <div>
        <h3 className="font-display text-2xl font-medium tracking-tight">{title}</h3>
        <p className="mt-0.5 text-muted">{place}</p>
        {children}
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience" number="03" eyebrow="Experience, papers & education" title="Where I've worked, published and studied.">
      <div>
        {experience.map((job) => (
          <Row key={job.company} period={job.period} title={job.role} place={`${job.company} · ${job.location}`}>
            <ul className="mt-4 space-y-2.5">
              {job.points.map((point) => (
                <li key={point} className="relative pl-5 text-muted before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                  {point}
                </li>
              ))}
            </ul>
          </Row>
        ))}
        {publications.map((p) => (
          <Row key={p.title} period={p.date} title={p.title} place={`${p.venue} · ${p.note}`}>
            <a href={p.code} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-medium underline decoration-line underline-offset-4 hover:decoration-accent">
              Code
            </a>
          </Row>
        ))}
        {education.map((e) => (
          <Row key={e.school} period={e.period} title={e.degree} place={`${e.school} · ${e.location} · GPA ${e.gpa}`}>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {e.courses.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </div>
    </Section>
  );
}
