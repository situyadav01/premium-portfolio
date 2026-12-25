import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Braces, Cpu, Globe, MessageSquareCode, Server, Sparkles } from 'lucide-react';
import { seasons } from '../../data/seriesData';
import { EASE, SectionHeading } from './SeriesFx';

const EPISODE_ART = {
  'S01 · E01': { Icon: Cpu, color: '#60a5fa', label: 'ECE' },
  'S01 · E02': { Icon: Braces, color: '#c084fc', label: 'CORE' },
  'S01 · E03': { Icon: Globe, color: '#ff3d5a', label: 'WEB' },
  'S02 · E01': { Icon: Server, color: '#34d399', label: 'API' },
  'S02 · E02': { Icon: MessageSquareCode, color: '#38bdf8', label: 'MERN' },
  'S02 · E03': { Icon: Sparkles, color: '#ff3d5a', label: 'LIVE', live: true },
};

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
              {season.episodes.map((ep, idx) => {
                const art = EPISODE_ART[ep.code] || EPISODE_ART['S01 · E01'];
                const Icon = art.Icon;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <article
                    key={ep.code}
                    className="episode-row"
                    style={{ '--ep-accent': art.color }}
                  >
                    <div className="ep-thumb" aria-hidden="true">
                      <div className="ep-thumb-grid" />
                      <div className="ep-thumb-glow" />
                      <span className="ep-thumb-num">{num}</span>
                      <div className="ep-thumb-icon">
                        <Icon size={22} strokeWidth={1.75} />
                      </div>
                      <span className={`ep-thumb-chip ${art.live ? 'is-live' : ''}`}>
                        {art.live && <i className="ep-live-dot" />}
                        {art.label}
                      </span>
                      <div className="ep-thumb-bar" />
                    </div>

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
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
