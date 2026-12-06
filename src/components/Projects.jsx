import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectGroups, projects } from '../data/profile.js';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => (id === 'featured' ? p.featured : p.group === id)).length);

function Cover({ project }) {
  const { image } = project;
  if (!image) return null;
  return (
    <div className="aspect-[16/10] overflow-hidden border-b border-line bg-sunken">
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
    </div>
  );
}

function Credits() {
  const credited = projects.filter((p) => p.image && p.image.credit);
  if (!credited.length) return null;
  return (
    <details className="mt-8 text-xs text-muted">
      <summary className="cursor-pointer font-mono uppercase tracking-[0.14em] hover:text-ink">Photo credits</summary>
      <ul className="mt-3 grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {credited.map((p) => (
          <li key={p.name}>
            {p.name}:{' '}
            <a href={p.image.source} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-2 hover:text-ink">
              {p.image.credit}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const long = project.description.length > 230;
  const tech = open ? project.tech : project.tech.slice(0, 6);
  const hidden = project.tech.length - tech.length;

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <Cover project={project} />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{project.category}</p>
        <h3 className="mt-2 font-display text-[1.45rem] font-medium leading-tight tracking-tight">{project.name}</h3>
        {project.highlight && <p className="mt-3 border-l-2 border-accent pl-3 text-sm font-medium text-accent">{project.highlight}</p>}
        <p className={`mt-3 text-[0.95rem] leading-relaxed text-muted ${open ? '' : 'line-clamp-4'}`}>{project.description}</p>
        {long && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-1.5 self-start text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            {open ? 'Show less' : 'Read more'}
          </button>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
          {hidden > 0 && <li className="chip">+{hidden}</li>}
        </ul>
        {(project.github || project.live || project.dataset) && (
          <div className="mt-auto flex gap-5 pt-5 text-sm font-medium">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                <Github className="h-4 w-4" />
                Code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                Live demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.dataset && (
              <a href={project.dataset} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                Dataset
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [group, setGroup] = useState('featured');
  const shown = projects.filter((p) => group === 'all' || (group === 'featured' ? p.featured : p.group === group));

  return (
    <Section
      id="projects"
      number="01"
      eyebrow="Projects"
      title="Things I've built and measured."
      intro="Research benchmarks, agents, models trained from scratch, and the data pipelines that feed them."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {projectGroups.map((g) => {
            const active = g.id === group;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={active}
                onClick={() => setGroup(g.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${active ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-muted hover:border-ink/40 hover:text-ink'}`}
              >
                {g.label}
                <span className={`ml-2 font-mono text-xs ${active ? 'opacity-70' : 'opacity-60'}`}>{count(g.id)}</span>
              </button>
            );
          })}
        </div>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
      <Credits />
    </Section>
  );
}
