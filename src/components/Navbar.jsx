import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#publications', label: 'Papers' },
  { href: '#education', label: 'Education' },
  { href: '#writing', label: 'Writing' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // private mode: the choice just won't be remembered
    }
    setDark(next);
  };
  return [dark, toggle];
}

export default function Navbar({ onChat }) {
  const [dark, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${scrolled || menuOpen ? 'border-line bg-bg/85' : 'border-transparent bg-bg/0'}`}>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-2xl font-medium tracking-tight" aria-label="Anees Saheba Guddi, back to top">
          Anees<span className="text-accent">.</span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-6 text-sm text-muted xl:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <a href="/chess.html" className="btn-ghost" aria-label="Play chess">
            <span aria-hidden="true" className="text-base leading-none">♞</span>
            <span className="hidden sm:inline">Play chess</span>
          </a>
          <button type="button" onClick={() => onChat()} className="btn-primary" aria-label="Chat with me">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Chat with me</span>
          </button>
          <button type="button" onClick={() => setMenuOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sunken xl:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Sections" className="container-page flex flex-col pb-4 xl:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="border-b border-line py-3 text-lg">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
