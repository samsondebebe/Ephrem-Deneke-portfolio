import { useEffect, useState } from 'react';
import CircularCarousel from '../CircularCarousel/CircularCarousel';
import projectsData from '../../data/projects';
import './ShowreelModal.css';

export default function ShowreelModal({ isOpen, onClose }) {
  // Intro animation stage: 'intro-center' (popping up from bottom to center) -> 'intro-docked' (slid to top-left corner)
  const [introPhase, setIntroPhase] = useState('intro-center'); // 'intro-center' | 'intro-docked'
  const [unmutedIndex, setUnmutedIndex] = useState(null);

  // Pure collection of all videos
  const videoItems = projectsData.map(p => ({
    ...p,
    src: p.thumbnail,
    title: p.title,
    subtitle: `${p.categoryLabel || 'Selected Cut'} · ${p.duration}`
  }));

  // Trigger popup animation sequence when opened
  useEffect(() => {
    if (!isOpen) return;

    // Phase 1 is already default 'intro-center'.
    // Phase 2: After 1.6s, smoothly glide to top-left corner and reveal the circular video ring
    const timer = setTimeout(() => {
      setIntroPhase('intro-docked');
    }, 1600);

    return () => {
      clearTimeout(timer);
      setIntroPhase('intro-center');
      setUnmutedIndex(null);
    };
  }, [isOpen]);

  // Lock body scroll and handle keyboard ESC
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Toggle audio on card click directly in the circular ring (no separate modal below!)
  const handleCardClick = (_item, index) => {
    setUnmutedIndex(prev => (prev === index ? null : index));
  };

  const activeVideoTitle = unmutedIndex !== null ? videoItems[unmutedIndex]?.title : null;

  return (
    <div className="showreel-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="showreel-modal" onClick={e => e.stopPropagation()}>
        {/* Top Header Bar */}
        <div className="showreel-modal-header">
          <div className="showreel-header-badge">
            <span className="badge-live-pulse" />
            <span className="badge-title">2026 SHOWREEL · CIRCULAR VIDEO RING</span>
          </div>

          <div className="showreel-header-controls">
            {unmutedIndex !== null && (
              <button
                className="sound-indicator-btn"
                onClick={() => setUnmutedIndex(null)}
                title="Mute all"
              >
                <span className="sound-wave-icon">🔊</span>
                <span>Playing Sound: {activeVideoTitle}</span>
                <span className="sound-close-cross">✕</span>
              </button>
            )}

            <button className="showreel-close-btn" onClick={onClose} aria-label="Close Showreel">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        {/* Stage Container */}
        <div className="showreel-carousel-stage">
          {/* Dynamic Profile Badge: Pops up from bottom to center, then docks to top-left (PRO badge removed) */}
          <div className={`creator-profile-badge ${introPhase}`}>
            <div className="creator-avatar-wrap">
              <img src="/profile.jpg" alt="Samson Debebe" />
              <span className="creator-online-dot" />
            </div>
            <div className="creator-text">
              <span className="creator-name">Samson Debebe</span>
              <span className="creator-role">Director & Motion Designer · Samson Creative</span>
            </div>
          </div>

          {/* Top Bar with interaction tip */}
          <div className={`stage-top-bar ${introPhase === 'intro-docked' ? 'is-visible' : ''}`}>
            <span className="carousel-instruction-pill">
              <span className="instruction-icon">✦</span>
              <span>
                {unmutedIndex !== null
                  ? 'Click card again to mute · Drag or spin ring'
                  : 'All videos playing in 3D circular ring · Click any card to unmute audio'}
              </span>
            </span>
          </div>

          {/* 3D Circular Carousel playing all videos inside the model */}
          <div className={`showreel-ring-container ${introPhase === 'intro-docked' ? 'is-active' : ''}`}>
            <CircularCarousel
              items={videoItems}
              preset="cylinder"
              intro="rise"
              cardWidth={240}
              aspectRatio={1.2}
              curve={0}
              speed={10}
              gap={24}
              captions={true}
              unmutedIndex={unmutedIndex}
              onItemClick={handleCardClick}
            />
          </div>

          {/* Bottom Video Quick Audio Switch Shelf */}
          <div className={`showreel-cuts-shelf ${introPhase === 'intro-docked' ? 'is-visible' : ''}`}>
            <span className="shelf-label">ALL PORTFOLIO CUTS (CLICK TO UNMUTE AUDIO):</span>
            <div className="shelf-chips">
              {videoItems.map((item, idx) => (
                <button
                  key={item.id}
                  className={`shelf-chip-btn ${unmutedIndex === idx ? 'has-audio-chip' : ''}`}
                  onClick={() => handleCardClick(item, idx)}
                >
                  <span className="chip-badge">0{idx + 1}</span>
                  <span className="chip-name">{item.title}</span>
                  {unmutedIndex === idx && <span className="chip-speaker">🔊</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
