// Turns the profile data into plain text for the chat AI's instructions.
// Imported by the Cloudflare Worker in /worker.
import { profile, projects, experience, publications, skills, education, articles } from './profile.js';

export function buildProfileText() {
  const lines = [];
  lines.push(`NAME: ${profile.name} (goes by ${profile.firstName})`);
  lines.push(`HEADLINE: ${profile.headline}`);
  lines.push(`CURRENTLY: ${profile.program} at ${profile.school}, ${profile.location}. Graduating ${profile.graduating}.`);
  lines.push(`OPEN TO: ${profile.openTo}`);
  lines.push(`EMAIL: ${profile.email}`);
  lines.push(`LINKS: ${Object.entries(profile.links).map(([k, v]) => `${k}: ${v}`).join(' | ')}`);
  lines.push(`RESUME: https://aneessaheba.github.io${profile.resume}`);
  lines.push('', 'ABOUT:', ...profile.about);

  lines.push('', 'EXPERIENCE:');
  for (const job of experience) {
    lines.push(`- ${job.role}, ${job.company}, ${job.location} (${job.period})`);
    for (const p of job.points) lines.push(`  * ${p}`);
  }

  lines.push('', 'PUBLICATIONS:');
  for (const p of publications) lines.push(`- "${p.title}", ${p.venue}, ${p.date} (${p.note}). Code: ${p.code}`);

  lines.push('', 'EDUCATION:');
  for (const e of education) {
    lines.push(`- ${e.degree}, ${e.school}, ${e.location} (${e.period}). GPA ${e.gpa}. Coursework: ${e.courses.join(', ')}.`);
  }

  lines.push('', 'SKILLS:');
  for (const s of skills) lines.push(`- ${s.area}: ${s.items.join(', ')}`);

  lines.push('', `PROJECTS (${projects.length} total):`);
  for (const p of projects) {
    lines.push(`- ${p.name} [${p.category}]`);
    lines.push(`  Tech: ${p.tech.join(', ')}`);
    lines.push(`  ${p.description}`);
    if (p.github) lines.push(`  GitHub: ${p.github}`);
    if (p.live) lines.push(`  Live demo: ${p.live}`);
    if (p.dataset) lines.push(`  Dataset on Hugging Face: ${p.dataset}`);
  }

  lines.push('', 'ARTICLES ON MEDIUM:');
  for (const a of articles) lines.push(`- "${a.title}" (${a.date}): ${a.url}`);

  lines.push('', 'THIS WEBSITE: visitors can play chess against a bot on the chess page, https://aneessaheba.github.io/chess.html (the "Play chess" button at the top of the site).');
  return lines.join('\n');
}
