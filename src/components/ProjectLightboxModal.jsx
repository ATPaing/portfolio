import { useEffect, useState } from 'react';

export function ProjectLightboxModal({ project, onClose }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isMint = project.accent === 'mint';
  const ctaColorClass = isMint
    ? 'bg-mint text-on-mint'
    : 'bg-lavender text-on-lavender';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-gutter-md sm:p-gutter-xl bg-navy/85 backdrop-blur-[16px]"
      onClick={onClose}
    >
      <div
        className="glass-surface rounded-xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <h3
              id="lightbox-project-title"
              className="font-headline text-headline-md text-dark-on-surface"
            >
              {project.title}
            </h3>
            <p className="mt-1 font-label text-label-sm text-dark-on-surface-variant">
              {project.tags.join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="rounded-md overflow-hidden max-h-[42vh] bg-dark-surface border border-dark-outline-variant">
          {!imgError ? (
            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto max-h-[42vh] object-contain object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <span className="font-headline text-headline-md text-dark-on-surface">
                {project.title}
              </span>
              <span className="mt-2 font-body text-body-md text-dark-on-surface-variant">
                {project.description}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {project.description}
          </p>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0 ${ctaColorClass}`}
          >
            <span>Open live app</span>
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
