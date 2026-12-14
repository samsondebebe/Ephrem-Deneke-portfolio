import { useRef, useState } from 'react';

const formatTime = (s) => {
  const t = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

const canHoverPreview = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
  A project tile: a black monitor frame with the poster, a muted preview that
  plays on hover (desktop only), and the credits set underneath the frame.
*/
export default function ProjectCard({ project, onOpen, className = '' }) {
  const videoRef = useRef(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  /* maxresdefault is missing on older uploads; fall back once to hqdefault. */
  const handlePosterError = (e) => {
    const img = e.currentTarget;
    if (!project.youtubeId || img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.src = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;
  };

  const startPreview = () => {
    const video = videoRef.current;
    if (!video || !canHoverPreview()) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPreviewing(false);
  };

  return (
    <button
      type="button"
      className={`card ${className}`}
      onClick={() => onOpen(project.id)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      aria-label={`${project.title}, ${project.type}, ${project.duration}. Play video`}
    >
      <span className={`card__frame card__frame--${project.formatType}`}>
        <img
          className="card__poster"
          src={project.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          onError={handlePosterError}
        />
        {/* YouTube-hosted pieces have no local file, so they show the poster only. */}
        {project.videoUrl && (
          <video
            ref={videoRef}
            className={`card__preview ${isPreviewing ? 'is-on' : ''}`}
            src={project.videoUrl}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setIsPreviewing(true)}
            onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
          />
        )}
        <span className="card__chip tabular" aria-hidden="true">
          {isPreviewing ? `${formatTime(elapsed)} / ${project.duration}` : project.duration}
        </span>
        <span className="card__play" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 12 12">
            <path d="M2.5 1v10l8-5z" fill="currentColor" />
          </svg>
          Play
        </span>
      </span>

      <span className="card__credits">
        <span className="card__title">{project.title}</span>
        <span className="card__meta">
          <span>{project.client}</span>
          <span>{project.type}</span>
        </span>
      </span>
    </button>
  );
}
