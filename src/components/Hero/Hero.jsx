import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Hero.css';

const HERO_PROJECT_ID = 'mg-1';
const FPS = 24;

const pad = (n) => String(n).padStart(2, '0');

function toTimecode(seconds) {
  const totalFrames = Math.floor(seconds * FPS);
  const ff = totalFrames % FPS;
  const totalSeconds = Math.floor(totalFrames / FPS);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

/* Scales a single line of text so it spans its container exactly. */
function useFitText() {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return undefined;

    const fit = () => {
      text.style.fontSize = '100px';
      const natural = text.getBoundingClientRect().width;
      const available = box.clientWidth;
      if (natural > 0) {
        // A hair under 100% so rounding never clips the last letter.
        text.style.fontSize = `${((100 * available) / natural) * 0.995}px`;
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return [boxRef, textRef];
}

export default function Hero({ onOpenProject }) {
  const [boxRef, textRef] = useFitText();
  const videoRef = useRef(null);
  const timecodeRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Autoplay unless the visitor prefers reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      video.play().catch(() => {});
    }
  }, []);

  // Live timecode, written straight to the DOM so React doesn't re-render every frame.
  useEffect(() => {
    let raf;
    const tick = () => {
      const video = videoRef.current;
      if (video && timecodeRef.current) {
        timecodeRef.current.textContent = toTimecode(video.currentTime || 0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <h1 className="hero__name" ref={boxRef}>
          <span className="hero__name-line" ref={textRef}>
            Ephrem Deneke
          </span>
        </h1>

        <div className="hero__intro">
          <p className="hero__lede">
            Video editor and motion designer in Addis Ababa. I cut short-form, commercial and brand
            work, and animate the logos and titles that go with it.
          </p>

          <div className="hero__side">
            <p className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              Available for new projects
            </p>
            <div className="hero__actions">
              <a href="#work" className="btn btn--solid">
                See the work
              </a>
              <a href="#contact" className="btn btn--line">
                Start a project
              </a>
            </div>
          </div>
        </div>

        <figure className="monitor">
          <div className="monitor__screen">
            <video
              ref={videoRef}
              src="/main.mp4"
              poster="/thumb_ae.jpg"
              muted
              loop
              playsInline
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              aria-label="Hello, dear client: kinetic title sequence"
            />
          </div>

          <figcaption className="monitor__bar">
            <button
              type="button"
              className="monitor__toggle"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
            >
              {isPlaying ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <rect x="2" y="1" width="3" height="10" fill="currentColor" />
                  <rect x="7" y="1" width="3" height="10" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 1v10l8-5z" fill="currentColor" />
                </svg>
              )}
            </button>

            <span className="monitor__title">Hello, dear client</span>

            <button
              type="button"
              className="monitor__open"
              onClick={() => onOpenProject?.(HERO_PROJECT_ID)}
            >
              Watch with sound
            </button>

            <span className="monitor__timecode tabular" ref={timecodeRef} aria-hidden="true">
              00:00:00:00
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
