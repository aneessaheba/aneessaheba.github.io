import { FileText, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { profile } from '../data/profile.js';

const socials = [
  { icon: Github, href: profile.links.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
  { icon: Youtube, href: profile.links.youtube, label: 'YouTube' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero() {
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
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I'm an MS student in Applied Data Intelligence at {profile.school}, graduating {profile.graduating}. My recent work spans the LLM stack: making long-context inference cheaper through KV-cache compression, building tool-using agents that fix real GitHub issues, and training Transformers, Vision Transformers, LSTMs and GANs from scratch in PyTorch.
            </p>
            <p>
              I also build the systems around the models: RAG pipelines, Kafka and Spark streaming pipelines, data warehouses and microservices. Before grad school I spent a year as a Software Development Engineer at HP, building customer-support chatbots.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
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
