import './Services.css';

const services = [
  {
    name: 'Short-form editing',
    body: 'Reels, TikToks and Shorts cut to hold attention: a strong opening, tight pacing, speed ramps, sound design and captions in English or Amharic.',
  },
  {
    name: 'Commercial and long-form',
    body: 'Ads, presenter-led campaigns, documentaries and music videos, from multi-cam sync and dialogue cleanup through to the final export.',
  },
  {
    name: 'Motion design',
    body: 'Logo animations, title sequences and kinetic typography, plus tracking, rotoscoping and screen replacements when a shot needs them.',
  },
  {
    name: 'Color and sound',
    body: 'Shots matched and graded to a look that suits the brand, with layered effects and a final mix that holds up on phone speakers.',
  },
];

const tools = [
  { name: 'Premiere Pro', use: 'Editing' },
  { name: 'After Effects', use: 'Motion and compositing' },
  { name: 'DaVinci Resolve', use: 'Color and finishing' },
  { name: 'CapCut', use: 'Fast social cuts and captions' },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Services</h2>
          <p className="section-intro">
            Send raw footage and a goal. You get back a finished, platform-ready video, edited,
            animated, graded and mixed in one place.
          </p>
        </div>

        <ul className="services__list">
          {services.map((s) => (
            <li key={s.name} className="services__item">
              <h3 className="services__name">{s.name}</h3>
              <p className="services__body">{s.body}</p>
            </li>
          ))}
        </ul>

        <div className="services__tools">
          <h3 className="services__tools-title">Tools</h3>
          <dl className="services__tools-list">
            {tools.map((t) => (
              <div key={t.name} className="services__tool">
                <dt>{t.name}</dt>
                <dd>{t.use}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
