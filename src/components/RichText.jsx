// Renders the small subset of markdown the chat uses: **bold**, [links](url),
// bare URLs and "- " bullet lists. Builds React elements, never raw HTML.

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|mailto:|\/)[^)\s]+\)|https?:\/\/[^\s)]+[^\s).,!?])/g;

function inline(text, keyBase) {
  return text.split(INLINE).map((part, i) => {
    const key = `${keyBase}-${i}`;
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={key}>{inline(part.slice(2, -2), key)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    const href = link ? link[2] : /^https?:\/\//.test(part) ? part : null;
    if (href) {
      const external = /^https?:\/\//.test(href);
      return (
        <a key={key} href={href} {...(external || href.endsWith('.pdf') ? { target: '_blank', rel: 'noreferrer' } : {})} className="break-words font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
          {link ? link[1] : part.replace(/^https?:\/\//, '')}
        </a>
      );
    }
    return part;
  });
}

export default function RichText({ text }) {
  const blocks = [];
  let list = null;
  text.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    if (bullet) {
      if (!list) {
        list = [];
        blocks.push({ type: 'list', items: list, key: i });
      }
      list.push(bullet[1]);
      return;
    }
    list = null;
    if (line) blocks.push({ type: 'p', text: line, key: i });
  });

  return (
    <div className="space-y-2">
      {blocks.map((b) =>
        b.type === 'list' ? (
          <ul key={b.key} className="list-disc space-y-1.5 pl-4 marker:text-muted">
            {b.items.map((item, j) => (
              <li key={j}>{inline(item, `${b.key}-${j}`)}</li>
            ))}
          </ul>
        ) : (
          <p key={b.key}>{inline(b.text, b.key)}</p>
        )
      )}
    </div>
  );
}
