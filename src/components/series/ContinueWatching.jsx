import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { sectionMeta } from '../../data/seriesData';
import { EASE, PosterBackdrop, RevealText, useFinePointer } from './SeriesFx';

export default function ContinueWatching({ order, watchedMap, onGoTo }) {
  const fine = useFinePointer();
  const [hovered, setHovered] = useState(null);
  const railRef = useRef(null);

  return (
    <section className="continue-section" aria-label="Continue exploring">
      <div className="gutter continue-head">
        <RevealText as="h2" text="Continue Exploring" className="continue-title" />
        <span className="continue-hint">Progress tracks what you&apos;ve watched</span>
      </div>

      <div ref={railRef} className="rail gutter continue-rail">
        {order.map((id, i) => {
          const meta = sectionMeta[id];
          const p = watchedMap[id] ? 1 : i === 0 ? 0.25 : 0.08;
          const shift = fine && hovered !== null && hovered !== i ? (i < hovered ? -10 : 10) : 0;

          return (
            <motion.button
              key={id}
              type="button"
              data-cursor="play"
              onClick={() => onGoTo(id)}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="continue-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              animate={{ x: shift, scale: fine && hovered === i ? 1.06 : 1, zIndex: hovered === i ? 10 : 1 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className="continue-thumb">
                <PosterBackdrop palette={meta.palette}>
                  <span className="continue-glyph">{meta.glyph}</span>
                </PosterBackdrop>
                <div className="continue-overlay">
                  <span className="continue-ep">Episode {String(i + 1).padStart(2, '0')}</span>
                  <span className="continue-card-name">{meta.card}</span>
                  <span className="continue-card-meta">{meta.meta}</span>
                </div>
                <span className="continue-play-badge">▶</span>
              </div>
              <div className="continue-bar">
                <motion.div
                  className="continue-bar-fill"
                  animate={{ scaleX: p }}
                  transition={{ duration: 0.55 }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
