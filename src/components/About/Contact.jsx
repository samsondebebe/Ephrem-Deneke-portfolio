import { useState } from 'react';
import './Contact.css';

const EMAIL = 'ephremedeneke047@gmail.com';

const channels = [
  { label: 'Telegram', value: '@ephremdeneke', href: 'https://t.me/ephremdeneke', external: true },
  { label: 'Phone', value: '+251 992 238 736', href: 'tel:+251992238736' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Start a project</h2>
          <p className="section-intro">
            Tell me what the video is for, where it will run and when you need it. Raw footage,
            references and rough ideas are all welcome.
          </p>
        </div>

        <div className="contact__email">
          <a className="contact__email-link" href={`mailto:${EMAIL}?subject=Project%20inquiry`}>
            {EMAIL}
          </a>
          <div className="contact__email-actions">
            <a className="btn btn--solid" href={`mailto:${EMAIL}?subject=Project%20inquiry`}>
              Email me
            </a>
            <button type="button" className="btn btn--line" onClick={copyEmail}>
              {copied ? 'Email copied' : 'Copy email'}
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </div>

        <ul className="contact__channels">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                className="contact__channel"
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
              >
                <span className="contact__label">{c.label}</span>
                <span className="contact__value">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} Ephrem Creative. Addis Ababa, Ethiopia.</p>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}
