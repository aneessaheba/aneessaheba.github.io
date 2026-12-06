import { ArrowUpRight, ChevronDown, FileText, GraduationCap } from 'lucide-react';
import { education, experience, publications } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

function Job({ job }) {
  return (
    <article className="card p-6 sm:px-8 sm:py-6">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{job.period}</p>
          <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight">{job.role}</h3>
          <p className="mt-1 text-muted">
            {job.company} · {job.location}
          </p>
          <p className="mt-3 leading-relaxed">{job.summary}</p>
        </div>
        <dl className="grid grid-cols-2 content-start gap-3">
          {job.highlights.map((h) => (
            <div key={h.label} className="rounded-xl bg-sunken px-4 py-3">
              <dd className="font-display text-2xl font-medium leading-tight tracking-tight">{h.value}</dd>
              <dt className="mt-0.5 text-sm leading-snug text-muted">{h.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <details className="group mt-4">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-accent [&::-webkit-details-marker]:hidden">
          What I did, in detail
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-4 max-w-4xl space-y-2.5">
          {job.points.map((point) => (
            <li key={point} className="relative pl-5 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
              {point}
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

function IconTile({ icon: Icon }) {
  return (
    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
      <Icon className="h-6 w-6" />
    </span>
  );
}

export default function Experience() {
  return (
    <>
      <Section id="experience" number="02" eyebrow="Experience" title="Where I've worked." className="!py-14 sm:!py-16" compact>
        <div className="space-y-5">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <Job job={job} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="publications" number="03" eyebrow="Publications" title="What I've published.">
        <div className="grid gap-8 lg:grid-cols-2">
          {publications.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article className="card flex h-full flex-col p-7 sm:p-9">
                <IconTile icon={FileText} />
                <p className="mt-6 font-mono text-sm uppercase tracking-[0.14em] text-accent">
                  {p.date} · {p.note}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight">{p.title}</h3>
                <p className="mt-3 text-lg text-muted">{p.venue}</p>
                <a href={p.code} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1 pt-6 font-medium text-accent hover:underline">
                  View the code
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" number="04" eyebrow="Education" title="Where I've studied.">
        <div className="grid gap-8 lg:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 80}>
              <article className="card flex h-full flex-col p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <IconTile icon={GraduationCap} />
                  <p className="rounded-full bg-sunken px-4 py-1.5 font-mono text-sm text-muted">GPA {e.gpa}</p>
                </div>
                <p className="mt-6 font-mono text-sm uppercase tracking-[0.14em] text-accent">{e.period}</p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight">{e.degree}</h3>
                <p className="mt-2 text-lg text-muted">
                  {e.school} · {e.location}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {e.courses.map((c) => (
                    <li key={c} className="rounded-full border border-line bg-bg px-3 py-1 text-sm text-ink/80">
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
