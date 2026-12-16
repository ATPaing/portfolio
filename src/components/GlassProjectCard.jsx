import { useRef, useState } from 'react';

export function GlassProjectCard({ project, onPreviewClick }) {
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--glow-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--glow-opacity', '0');
  };

  const isMint = project.accent === 'mint';
  const chipColorClass = isMint
    ? 'bg-mint/10 border-mint/25 text-mint'
    : 'bg-lavender/10 border-lavender/25 text-lavender';
  const ctaColorClass = isMint
    ? 'bg-mint text-on-mint'
    : 'bg-lavender text-on-lavender';
  const cardAccentStyle = {
    borderColor: isMint
      ? 'rgba(124, 227, 182, 0.24)'
      : 'rgba(196, 181, 253, 0.24)',
    backgroundImage: isMint
      ? 'radial-gradient(circle at 18% 82%, rgba(124, 227, 182, 0.14) 0%, transparent 58%)'
      : 'radial-gradient(circle at 82% 82%, rgba(196, 181, 253, 0.14) 0%, transparent 58%)',
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={cardAccentStyle}
      className="glass-surface glass-card-glow rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm md:gap-gutter-md h-full min-h-0"
    >
      <button
        type="button"
        onClick={() => onPreviewClick(project)}
        aria-label={`Inspect ${project.title} preview`}
        className="relative z-10 block w-full text-left rounded-md overflow-hidden aspect-[16/10] md:aspect-auto md:flex-1 md:min-h-16 bg-dark-surface border border-dark-outline-variant cursor-zoom-in"
      >
        {!imgError ? (
          <img
            src={project.screenshot}
            alt={project.screenshotAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="glass-card-preview-img absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            style={{
              background: isMint
                ? 'radial-gradient(circle at 30% 30%, rgba(124, 227, 182, 0.18), rgba(8, 15, 32, 0.95) 70%)'
                : 'radial-gradient(circle at 70% 30%, rgba(196, 181, 253, 0.18), rgba(8, 15, 32, 0.95) 70%)',
            }}
          >
            <span className="font-headline text-headline-md text-dark-on-surface">
              {project.title}
            </span>
            <span className="mt-2 font-label text-label-sm text-dark-on-surface-variant">
              {project.tags.join(' · ')}
            </span>
          </div>
        )}
      </button>

      <div className="relative z-10 shrink-0 flex flex-wrap items-center gap-gutter-sm">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm ${chipColorClass}`}
          >
            <span>{tag}</span>
          </span>
        ))}
      </div>

      <div className="relative z-10 shrink-0 flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-headline-md text-dark-on-surface">
          {project.title}
        </h3>
        <p className="font-body text-body-md text-dark-on-surface-variant text-pretty line-clamp-2">
          {project.description}
        </p>
      </div>

      <footer className="relative z-10 shrink-0 flex flex-wrap items-center gap-gutter-md">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 whitespace-nowrap shrink-0 ${ctaColorClass}`}
        >
          <span>Live app</span>
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            north_east
          </span>
        </a>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full text-dark-on-surface font-label text-label-lg hover:text-ice transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              north_east
            </span>
          </a>
        )}
      </footer>
    </article>
  );
}
