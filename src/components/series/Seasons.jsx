import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { seasons } from '../../data/seriesData';
import { EASE, SectionHeading } from './SeriesFx';

export default function Seasons() {
  const [seasonIdx, setSeasonIdx] = useState(0);
  const season = seasons[seasonIdx];

  return (
    <section id="journey" className="series-section">
      <SectionHeading
        kicker="My Journey"
        title="Seasons & Episodes"
        aside={
          <div className="season-tabs" role="tablist" aria-label="Select season">
            {seasons.map((s, i) => (
              <button
                key={s.number}
                type="button"
                role="tab"
                aria-selected={i === seasonIdx}
                onClick={() => setSeasonIdx(i)}
                className={`season-tab ${i === seasonIdx ? 'is-active' : ''}`}
              >
                Season {s.number}
              </button>
            ))}
          </div>
        }
      />

      <div className="gutter">
        <AnimatePresence mode="wait">
          <motion.div
            key={season.number}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <p className="season-summary">
              <strong>
                S0{season.number}: {season.title}
              </strong>{' '}
              ({season.year}) — {season.summary}
            </p>

            <div className="episodes-list">
              {season.episodes.map((ep, idx) => (
                <article key={ep.code} className="episode-row">
                  <div className="ep-num">{String(idx + 1).padStart(2, '0')}</div>
                  <div className="ep-body">
                    <div className="ep-meta">
                      <span className="ep-code">{ep.code}</span>
                      <span className="ep-dur">{ep.duration}</span>
                    </div>
                    <h3>{ep.title}</h3>
                    <p>{ep.desc}</p>
                    <div className="ep-tags">
                      {ep.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
