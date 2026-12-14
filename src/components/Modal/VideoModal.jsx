import { useEffect, useRef } from 'react';
import './VideoModal.css';

export default function VideoModal({ projects, projectId, onNavigate, onClose }) {
  const closeRef = useRef(null);
  const index = projects.findIndex((p) => p.id === projectId);
  const project = projects[index];
  const total = projects.length;

  const go = (delta) => {
    const next = projects[(index + delta + total) % total];
    onNavigate(next.id);
  };

  // Lock page scroll, move focus into the dialog and restore it on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') go(1);
      else if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!project) return null;
  const isVertical = project.formatType === 'vertical';

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-labelledby="viewer-title" onClick={onClose}>
      <div
        className={`viewer__panel ${isVertical ? 'viewer__panel--vertical' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="viewer__top">
          <span className="viewer__count tabular">
            {index + 1} of {total}
          </span>
          <button ref={closeRef} type="button" className="viewer__close" onClick={onClose}>
            Close
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>

        <div className="viewer__stage">
          {project.youtubeId ? (
            <iframe
              key={project.id}
              className="viewer__video"
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <video
              key={project.id}
              className="viewer__video"
              src={project.videoUrl}
              poster={project.thumbnail}
              controls
              autoPlay
              playsInline
            />
          )}
        </div>

        <div className="viewer__info">
          <div className="viewer__heading">
            <h2 id="viewer-title" className="viewer__title">
              {project.title}
            </h2>
            <p className="viewer__client">{project.client}</p>
          </div>

          <p className="viewer__desc">{project.description}</p>

          <dl className="viewer__facts">
            <div>
              <dt>Type</dt>
              <dd>{project.type}</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>{project.aspect}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd className="tabular">{project.duration}</dd>
            </div>
            <div>
              <dt>Made with</dt>
              <dd>{project.tools.join(', ')}</dd>
            </div>
          </dl>

          {project.youtubeId && (
            <p className="viewer__external">
              <a
                className="btn btn--line"
                href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path
                    d="M5 2h7v7M12 2 4 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </a>
            </p>
          )}

          <div className="viewer__nav">
            <button type="button" className="btn btn--line" onClick={() => go(-1)}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M9 2 4 7l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Previous
            </button>
            <button type="button" className="btn btn--line" onClick={() => go(1)}>
              Next
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="m5 2 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
