import Reveal from './Reveal.jsx';

export default function Section({ id, number, eyebrow, title, intro, children, className = '', compact = false }) {
  return (
    <section id={id} className={`border-t border-line py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <Reveal className={`max-w-2xl ${compact ? 'mb-7' : 'mb-10 sm:mb-14'}`}>
          <p className="eyebrow">
            {number && (
              <>
                <span className="text-muted">{number}</span> <span className="mx-1 text-line">/</span>{' '}
              </>
            )}
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
