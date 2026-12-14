import { useEffect, useState } from 'react';
import { useTheme } from '../../context/useTheme';
import './Nav.css';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#color', label: 'Color' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className={`nav ${isScrolled || isMenuOpen ? 'nav--solid' : ''}`}>
      <div className="nav__bar wrap">
        <a href="#top" className="nav__brand" onClick={closeMenu}>
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__name">Ephrem Creative</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
            </svg>
          </button>

          <a href="#contact" className="nav__cta btn btn--line">
            Start a project
          </a>

          <button
            type="button"
            className={`nav__menu-btn ${isMenuOpen ? 'is-open' : ''}`}
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`nav__drawer ${isMenuOpen ? 'is-open' : ''}`} hidden={!isMenuOpen}>
        <nav className="wrap" aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={closeMenu}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
