import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Database,
  FileCode2,
  Gamepad2,
  GitBranch,
  Home,
  MessageSquareCode,
  Server,
  Sparkles,
} from 'lucide-react';
import { topPicks } from '../../data/seriesData';
import { EASE, PosterBackdrop, SectionHeading } from './SeriesFx';

const PICK_ICONS = {
  StayFinder: Home,
  'React.js': Atom,
  'Node & Express': Server,
  'Tic-Tac-Toe': Gamepad2,
  'MongoDB & SQL': Database,
  JavaScript: FileCode2,
  'C++ & Java': Braces,
  'Python & AI': Sparkles,
  'MERN Chat App': MessageSquareCode,
  'Git & GitHub': GitBranch,
};

export default function TopPicks() {
  return (
    <section id="picks" className="series-section">
      <SectionHeading kicker="Top 10 · Situ's Highlights" title="Top Picks" />

      <div className="rail toppicks-rail">
        {topPicks.map((pick, i) => {
          const Icon = PICK_ICONS[pick.title] || Sparkles;
          const accent = pick.palette?.accent || '#ff3d5a';
          const rank = String(i + 1).padStart(2, '0');
          return (
            <motion.div
              key={pick.title}
              className="toppick-item"
              style={{ '--tp-accent': accent }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px -5% 0px 0px' }}
              transition={{ duration: 0.6, delay: Math.min(i, 5) * 0.05, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className={`toppick-num ${i === 9 ? 'is-ten' : ''}`}
              >
                {i + 1}
              </span>
              <div className="toppick-card">
                <PosterBackdrop palette={pick.palette} />
                <div className="toppick-grid" aria-hidden="true" />
                <div className="toppick-sheen" aria-hidden="true" />
                <div className="toppick-accent-bar" aria-hidden="true" />

                <div className="toppick-copy">
                  <div className="toppick-head">
                    <span className="toppick-label">{pick.label}</span>
                    <span className="toppick-rank">#{rank}</span>
                  </div>

                  <div className="toppick-icon-wrap" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <div className="toppick-text">
                    <p className="toppick-title">{pick.title}</p>
                    <p className="toppick-detail">{pick.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
