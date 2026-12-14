import { useState } from 'react';
import './About.css';

const approach = [
  {
    title: 'Rhythm',
    body: 'Cuts land on the beat of the music and the breath of the speaker. The first three seconds get the most attention, because that is where viewers decide to stay.',
  },
  {
    title: 'Color',
    body: 'Footage is matched shot to shot, then graded to a look chosen for the brand and the story rather than pulled from a preset.',
  },
  {
    title: 'Sound',
    body: 'Effects, risers and room tone are layered so every hit feels physical, then mixed to sound right on headphones and phone speakers alike.',
  },
];

export default function About() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <section id="about" className="section about">
      <div className="wrap about__grid">
        <div className="about__portrait">
          {hasPhoto ? (
            <img
              src="/profile.jpg"
              alt="Portrait of Ephrem Deneke"
              loading="lazy"
              decoding="async"
              onError={() => setHasPhoto(false)}
            />
          ) : (
            <span className="about__initials" aria-hidden="true">
              SD
            </span>
          )}
        </div>

        <div className="about__text">
          <h2 className="section-title">About</h2>

          <div className="about__bio">
            <p className="about__lead">
              I’m Ephrem Deneke, a freelance video editor and motion designer based in Addis Ababa,
              Ethiopia, working as Ephrem Creative.
            </p>
            <p>
              I work with brands, clinics, property companies and creators on everything from
              fifteen-second reels to longer narrative pieces. Every frame is treated like a
              photograph, and every cut is a decision about rhythm: when to hold, when to hit, and
              where the sound should land.
            </p>
          </div>

          <div className="about__approach">
            <h3 className="about__approach-title">How I work</h3>
            <div className="about__approach-list">
              {approach.map((a) => (
                <div key={a.title} className="about__point">
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
