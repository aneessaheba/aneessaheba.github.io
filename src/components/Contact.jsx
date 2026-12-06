import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';

const links = [
  ['GitHub', profile.links.github],
  ['LinkedIn', profile.links.linkedin],
  ['YouTube', profile.links.youtube],
  ['Medium', profile.links.medium],
  ['Hugging Face', profile.links.huggingface],
  ['Kaggle', profile.links.kaggle],
  ['LeetCode', profile.links.leetcode],
  ['Tableau', profile.links.tableau],
];

export default function Contact({ onChat }) {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="container-page py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow">
            <span className="text-muted">07</span> <span className="mx-1 text-line">/</span> Contact
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
            Let's build something<span className="text-accent">.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            I'm open to {profile.openTo}. Email is the fastest way to reach me. For quick questions about my work, the chat on this site answers any time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary px-6 py-3 text-base">
              <Mail className="h-[18px] w-[18px]" />
              {profile.email}
            </a>
            <button type="button" onClick={() => onChat()} className="btn-ghost px-6 py-3 text-base">
              <MessageCircle className="h-[18px] w-[18px]" />
              Chat with my AI
            </button>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-ink">
                  {label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-wrap justify-between gap-2 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
