// Built-in answers used when the AI backend isn't configured or is down.
// Keyword matching over the same profile data the site renders.
import { profile, projects, experience, publications, skills, education } from '../data/profile.js';

const STOP = new Set(
  'a an and are as at be been but by can could did do does for from had has have her hers how i in is it its me my of on or she so tell that the their them they this to us was we were what when where which who whom why will with would you your about any anything some more much many use uses used using built build made make work works worked working project projects experience know knows knowledge skill skills good done ever something anees'.split(' ')
);

const tokenize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9+#.]+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean);

const firstSentence = (s) => {
  const m = s.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : s;
};

const projectLine = (p) => {
  const link = p.github || p.live;
  const title = link ? `[${p.name}](${link})` : p.name;
  return `- **${title}**: ${firstSentence(p.description)}`;
};

const index = projects.map((p) => ({
  p,
  text: ` ${tokenize([p.name, p.category, p.tech.join(' '), p.description].join(' ')).join(' ')} `,
  name: new Set(tokenize(p.name)),
  tech: new Set(tokenize(p.tech.join(' '))),
  category: new Set(tokenize(p.category)),
  body: new Set(tokenize(p.description)),
}));

function searchProjects(tokens) {
  const scored = index
    .map((e) => {
      let score = 0;
      for (const t of tokens) {
        if (e.name.has(t)) score += 3;
        if (e.tech.has(t)) score += 3;
        if (e.category.has(t)) score += 2;
        if (e.body.has(t)) score += 1;
      }
      // Reward whole phrases ("reinforcement learning") over scattered single words.
      for (let i = 0; i + 1 < tokens.length; i++) {
        if (e.text.includes(` ${tokens[i]} ${tokens[i + 1]} `)) score += 6;
      }
      return { p: e.p, score };
    })
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return [];
  const top = scored[0].score;
  return scored.filter((x) => x.score >= top * 0.5).map((x) => x.p);
}

function searchSkills(tokens) {
  const found = [];
  for (const area of skills) {
    for (const item of area.items) {
      const words = new Set(tokenize(item));
      if (tokens.some((t) => words.has(t))) found.push({ item, area: area.area });
    }
  }
  return found;
}

export function localAnswer(query) {
  const q = query.toLowerCase();
  const has = (...words) => words.some((w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(q));
  const tokens = tokenize(query).filter((t) => !STOP.has(t) && t.length > 1);
  const { links } = profile;

  // Small talk first, so the chat feels like a conversation.
  const short = tokens.length <= 3;
  if (/how('s| is| are)? (it going|you|u|things|everything|life)|what'?s up|how do you do|\bsup\b/.test(q)) {
    return "Going well, thanks! Busy with grad school and a few LLM projects. How about you?";
  }
  if (has('hi', 'hello', 'hey', 'hola', 'yo', 'hii', 'heya') && short) {
    return "Hey! Good to see you here. How's it going?";
  }
  if (has('thanks', 'thank', 'thx', 'appreciate') && short) return "Anytime! Glad you stopped by.";
  if (has('bye', 'goodbye', 'cya', 'later') && short) return "Bye! Thanks for stopping by.";
  if (has('good', 'great', 'fine', 'well', 'okay', 'ok', 'nice', 'cool', 'awesome', 'same') && tokens.length <= 4 && (!q.includes('?') || /\b(you|u|urself|yourself)\s*\?/.test(q))) {
    return /\b(you|u|urself|yourself)\s*\?/.test(q) ? "Doing well, thanks for asking! So what brings you to my page?" : "Nice, glad to hear it. So what brings you to my page?";
  }

  if (has('email', 'contact', 'reach', 'hire', 'hiring', 'message')) {
    return `The best way to reach me is email: [${profile.email}](mailto:${profile.email}). I'm also on [LinkedIn](${links.linkedin}).`;
  }
  for (const [key, url] of Object.entries(links)) {
    if (q.includes(key)) return `Here's my ${key[0].toUpperCase() + key.slice(1)}: [${url}](${url})`;
  }
  if (has('resume', 'cv')) return `You can open my résumé here: [resume.pdf](${profile.resume}).`;

  if (has('education', 'degree', 'gpa', 'university', 'college', 'sjsu', 'masters', 'study', 'studying', 'studied', 'graduate', 'graduating', 'graduation', 'school', 'courses', 'coursework')) {
    return education
      .map((e) => `- **${e.degree}**, ${e.school} (${e.period}), GPA ${e.gpa}. Coursework: ${e.courses.join(', ')}.`)
      .join('\n');
  }

  if (has('hp', 'hewlett', 'pheuna', 'intern', 'internship', 'job', 'jobs', 'career', 'employer', 'company', 'companies') || q.includes('work experience') || q.includes('worked at')) {
    return experience
      .map((j) => `**${j.role}, ${j.company}** (${j.period})\n${j.points.map((p) => `- ${p}`).join('\n')}`)
      .join('\n\n');
  }

  if (has('available', 'availability', 'looking', 'roles', 'role', 'opportunities', 'open') && !has('source', 'opencv', 'openai')) {
    return `I'm open to **${profile.openTo}**. I graduate from ${profile.school} in ${profile.graduating}. Reach me at [${profile.email}](mailto:${profile.email}).`;
  }

  if (has('located', 'location', 'based', 'lives', 'city')) {
    return `I'm based in ${profile.location}, studying at ${profile.school}.`;
  }

  if (has('paper', 'papers', 'publication', 'publications', 'published', 'publish', 'ieee')) {
    return `I have ${publications.length} first-author papers to appear at IEEE Big Data (Dec 2026):\n${publications.map((p) => `- **${p.title}** ([code](${p.code}))`).join('\n')}`;
  }

  if (has('chess')) return 'Scroll to the **Chess** section of this page to play a game against my chess bot. Pick a side and a difficulty and make your move.';

  const matches = searchProjects(tokens);
  const skillHits = searchSkills(tokens);
  if (matches.length) {
    const shown = matches.slice(0, 4);
    const more = matches.length > shown.length ? `\n\nPlus ${matches.length - shown.length} more in the Projects section.` : '';
    return `Here's what matches in my work:\n${shown.map(projectLine).join('\n')}${more}`;
  }
  if (skillHits.length) {
    const s = skillHits.slice(0, 5);
    return `Yes, that's in my toolkit: ${s.map((x) => `**${x.item}** (${x.area})`).join(', ')}.`;
  }

  if (has('working', 'currently', 'recent', 'recently', 'latest', 'now')) {
    return `My recent work spans the LLM stack: making long-context inference cheaper through KV-cache compression, building tool-using agents that fix real GitHub issues, and training Transformers, Vision Transformers, LSTMs and GANs from scratch in PyTorch. I'm in the ${profile.program} program at ${profile.school}.`;
  }

  if (has('skills', 'skill', 'stack', 'technologies', 'tools', 'languages')) {
    return `I work across:\n${skills.slice(0, 7).map((s) => `- **${s.area}**: ${s.items.slice(0, 5).join(', ')}`).join('\n')}\n\nThe full list is in the Skills section.`;
  }

  if (has('projects', 'project', 'portfolio', 'built', 'work')) {
    const featured = projects.filter((p) => p.featured);
    return `I have ${projects.length} projects on this site. A few highlights:\n${featured.slice(0, 4).map(projectLine).join('\n')}`;
  }

  if (has('who', 'about', 'yourself', 'background', 'introduce', 'summary')) {
    return `I'm an ${profile.program} student at ${profile.school} (graduating ${profile.graduating}), focused on large language models, agentic AI and deep learning. Before grad school I spent a year as a Software Development Engineer at HP, building customer-support chatbots. I'm open to ${profile.openTo}.`;
  }

  return `Hmm, I'm not sure about that one. Happy to talk about my projects, work or studies, or you can email me at [${profile.email}](mailto:${profile.email}).`;
}
