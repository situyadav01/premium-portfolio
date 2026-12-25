import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../../data/seriesData';
import { EASE, useReducedMotionPref } from './SeriesFx';

const TIMELINE = [
  { at: 150, beat: 1 },  // studio card
  { at: 720, beat: 2 },  // SITU
  { at: 1080, beat: 3 }, // THE SERIES
  { at: 1450, beat: 4 }, // portrait reveal
  { at: 1850, beat: 5 }, // tagline
  { at: 2200, beat: 6 }, // ▶ PLAY (recruiter-friendly ~2.2s!)
];

export default function OpeningSequence({ onDone }) {
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 6 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) => window.setTimeout(() => setBeat(b), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <motion.div
      className="opening-overlay"
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: EASE }}
      role="dialog"
      aria-label="Opening titles"
    >
      {/* Letterbox bars */}
      <motion.div
        className="letterbox top"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? '-100%' : 0 }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <motion.div
        className="letterbox bottom"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? '100%' : 0 }}
        transition={{ duration: 1.1, ease: EASE }}
      />

      {/* Crimson projector glow */}
      <motion.div
        aria-hidden="true"
        className="opening-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.9, 0.55, 1] : 0 }}
        transition={{ duration: 1.3 }}
      />

      {/* Studio card */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="opening-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <motion.p
              className="opening-studio-text"
              initial={{ letterSpacing: '0.18em', opacity: 0 }}
              animate={{ letterSpacing: '0.52em', opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE }}
            >
              {profile.originalLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full 3:4 portrait rises cleanly from bottom and stops centered between title & PLAY */}
      <motion.div
        className="opening-portrait-wrap"
        initial={{ opacity: 0, y: 160 }}
        animate={beat >= 4 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.05, ease: EASE }}
      >
        <img src={profile.portrait} alt={profile.displayName} className="opening-portrait-img" />
      </motion.div>

      {/* Big Title */}
      <div className="opening-title-layer">
        <motion.h1
          className="opening-name"
          initial={{ opacity: 0, scale: 1.18, letterSpacing: '0.24em' }}
          animate={
            beat >= 2
              ? {
                  opacity: 1,
                  scale: 1,
                  letterSpacing: '0.04em',
                  y: beat >= 4 ? '-31vh' : 0,
                }
              : {}
          }
          transition={{ duration: 0.95, ease: EASE }}
        >
          {profile.firstName}
        </motion.h1>
        <motion.p
          className="opening-tag"
          initial={{ opacity: 0, letterSpacing: '0.58em' }}
          animate={
            beat >= 3
              ? {
                  opacity: 1,
                  letterSpacing: '0.34em',
                  y: beat >= 4 ? '-31vh' : 0,
                }
              : {}
          }
          transition={{ duration: 1.0, ease: EASE }}
        >
          {profile.seriesTag}
        </motion.p>
      </div>

      {/* Role + Play button */}
      <div className="opening-bottom">
        <motion.p
          className="opening-roles"
          initial={{ opacity: 0, y: 12 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {profile.tagline.join('  •  ')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <button
            type="button"
            onClick={onDone}
            tabIndex={beat >= 6 ? 0 : -1}
            className="opening-play-btn"
          >
            <span>▶</span> PLAY
          </button>
        </motion.div>
      </div>

      <button type="button" onClick={onDone} className="opening-skip-btn">
        SKIP INTRO
      </button>
    </motion.div>
  );
}
