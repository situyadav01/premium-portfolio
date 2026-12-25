import { motion } from 'framer-motion';
import { topPicks } from '../../data/seriesData';
import { EASE, PosterBackdrop, SectionHeading } from './SeriesFx';

export default function TopPicks() {
  return (
    <section id="picks" className="series-section">
      <SectionHeading kicker="Top 10 · Situ's Highlights" title="Top Picks" />

      <div className="rail gutter toppicks-rail">
        {topPicks.map((pick, i) => (
          <motion.div
            key={pick.title}
            className="toppick-item"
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
              <div className="toppick-copy">
                <span className="toppick-label">{pick.label}</span>
                <div>
                  <p className="toppick-title">{pick.title}</p>
                  <p className="toppick-detail">{pick.detail}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
