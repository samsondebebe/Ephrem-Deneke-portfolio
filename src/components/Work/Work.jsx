import { useState } from 'react';
import projects from '../../data/projects';
import ProjectCard from './ProjectCard';
import './Work.css';

const filters = [
  { id: 'all', label: 'All work' },
  { id: 'short-form', label: 'Short-form' },
  { id: 'motion', label: 'Motion design' },
];

const groups = [
  {
    id: 'short-form',
    title: 'Short-form',
    note: 'Vertical edits for Reels, TikTok and Shorts',
  },
  {
    id: 'motion',
    title: 'Motion design',
    note: 'Logo animation, title sequences and kinetic type',
  },
];

export default function Work({ onOpenProject }) {
  const [active, setActive] = useState('all');
  const visibleGroups = groups.filter((g) => active === 'all' || active === g.id);

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Selected work</h2>
          <p className="section-intro">
            Reels built to hold attention, and motion pieces built to be remembered. Hover a frame
            to preview it, select it to watch with sound.
          </p>
        </div>

        <div className="work__filters" role="group" aria-label="Filter projects">
          {filters.map((f) => {
            const count =
              f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                className={`work__filter ${active === f.id ? 'is-active' : ''}`}
                aria-pressed={active === f.id}
                onClick={() => setActive(f.id)}
              >
                {f.label}
                <span className="work__count tabular">{count}</span>
              </button>
            );
          })}
        </div>

        {visibleGroups.map((group) => {
          const items = projects.filter((p) => p.category === group.id);
          return (
            <div key={group.id} className="work__group">
              <div className="work__group-head">
                <h3 className="work__group-title">{group.title}</h3>
                <p className="work__group-note">{group.note}</p>
              </div>

              <div className={`work__grid work__grid--${group.id}`}>
                {items.map((p) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    onOpen={onOpenProject}
                    className={p.bento ? `card--${p.bento}` : ''}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
