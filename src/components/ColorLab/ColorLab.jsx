import { useCallback, useRef, useState } from 'react';
import './ColorLab.css';

const IMAGE = '/colorlab-client2.jpg';
const FLAT = 'grayscale(0.62) contrast(0.62) brightness(1.2) saturate(0.45)';

const looks = [
  {
    id: 'warm',
    name: 'Warm film',
    note: 'Soft highlight roll-off, warm skin and deep, rich shadows.',
    filter: 'contrast(1.18) brightness(0.96) saturate(1.28) sepia(0.08)',
  },
  {
    id: 'cool',
    name: 'Cool contrast',
    note: 'Punchier contrast with cooler mids for a modern commercial feel.',
    filter: 'contrast(1.25) brightness(1.02) saturate(1.45) hue-rotate(-8deg)',
  },
  {
    id: 'mono',
    name: 'Black and white',
    note: 'A high-contrast monochrome look with dense blacks.',
    filter: 'grayscale(1) contrast(1.4) brightness(0.92)',
  },
];

const clamp = (v) => Math.max(0, Math.min(100, v));

export default function ColorLab() {
  const [position, setPosition] = useState(50);
  const [lookId, setLookId] = useState('warm');
  const stageRef = useRef(null);
  const dragging = useRef(false);

  const look = looks.find((l) => l.id === lookId) ?? looks[0];

  const moveTo = useCallback((clientX) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    moveTo(e.clientX);
  };

  const onPointerMove = (e) => {
    if (dragging.current) moveTo(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') setPosition((p) => clamp(p - step));
    else if (e.key === 'ArrowRight') setPosition((p) => clamp(p + step));
    else if (e.key === 'Home') setPosition(0);
    else if (e.key === 'End') setPosition(100);
    else return;
    e.preventDefault();
  };

  return (
    <section id="color" className="section color">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Color</h2>
          <p className="section-intro">
            Every project gets a finishing pass in DaVinci Resolve. Drag across the frame to compare
            the flat image with the graded one, then try each look.
          </p>
        </div>

        <div className="color__layout">
          <div
            ref={stageRef}
            className="color__stage"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div
              className="color__layer"
              style={{ backgroundImage: `url("${IMAGE}")`, filter: look.filter }}
              role="img"
              aria-label={`Graded with the ${look.name} look`}
            />
            <div
              className="color__layer"
              style={{
                backgroundImage: `url("${IMAGE}")`,
                filter: FLAT,
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
              aria-hidden="true"
            />

            <span className="color__tag color__tag--left">Flat</span>
            <span className="color__tag color__tag--right">Graded</span>

            <div className="color__divider" style={{ left: `${position}%` }}>
              <div
                className="color__handle"
                role="slider"
                tabIndex={0}
                aria-label="Compare flat and graded image"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                aria-valuetext={`${Math.round(position)}% flat`}
                onKeyDown={onKeyDown}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M8 5 3 10l5 5M12 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="color__looks" role="group" aria-label="Choose a look">
            {looks.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`color__look ${l.id === lookId ? 'is-active' : ''}`}
                aria-pressed={l.id === lookId}
                onClick={() => setLookId(l.id)}
              >
                <span
                  className="color__swatch"
                  style={{ backgroundImage: `url("${IMAGE}")`, filter: l.filter }}
                  aria-hidden="true"
                />
                <span className="color__look-text">
                  <span className="color__look-name">{l.name}</span>
                  <span className="color__look-note">{l.note}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
