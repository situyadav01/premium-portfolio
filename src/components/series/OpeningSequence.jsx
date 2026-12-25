import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { profile } from '../../data/seriesData';
import { EASE, useReducedMotionPref } from './SeriesFx';

const TIMELINE = [
  { at: 120, beat: 1 },  // studio eyebrow + name on top
  { at: 580, beat: 2 },  // GIANT "PORTFOLIO"
  { at: 960, beat: 3 },  // GIANT "SERIES"
  { at: 1380, beat: 4 }, // transparent cutout portrait rises RIGHT OVER the giant text
  { at: 1900, beat: 5 }, // tagline
  { at: 2250, beat: 6 }, // ▶ PLAY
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
        transition={{ duration: 1.05, ease: EASE }}
      />
      <motion.div
        className="letterbox bottom"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? '100%' : 0 }}
        transition={{ duration: 1.05, ease: EASE }}
      />

      {/* Ambient crimson cinema projector glow behind text & portrait */}
      <motion.div
        aria-hidden="true"
        className="opening-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.9, 0.65, 1] : 0 }}
        transition={{ duration: 1.3 }}
      />

      {/* Subtle cinema light streaks behind giant typography */}
      <div aria-hidden="true" className="opening-streaks">
        <span className="light-streak s1" />
        <span className="light-streak s2" />
      </div>

      {/* Studio flash */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="opening-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42 }}
          >
            <motion.p
              className="opening-studio-text"
              initial={{ letterSpacing: '0.18em', opacity: 0 }}
              animate={{ letterSpacing: '0.46em', opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {profile.originalLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 1 (TOP): Name pinned cleanly above the giant text */}
      <motion.div
        className="opening-top-name"
        initial={{ opacity: 0, y: -18 }}
        animate={beat >= 2 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: EASE }}
      >
        <span className="opening-top-eyebrow">A PORTFOLIO ORIGINAL</span>
        <p className="opening-top-display">{profile.displayName}</p>
      </motion.div>

      {/* LAYER 2 (BEHIND PHOTO): Giant full-width PORTFOLIO / SERIES typography */}
      <div className="opening-giant-layer" aria-hidden="true">
        <motion.span
          className="opening-giant-word is-top"
          initial={{ opacity: 0, y: 36, scale: 1.06 }}
          animate={beat >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.95, ease: EASE }}
        >
          PORTFOLIO
        </motion.span>
        <motion.span
          className="opening-giant-word is-bottom"
          initial={{ opacity: 0, y: 42, scale: 1.08 }}
          animate={beat >= 3 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.95, ease: EASE }}
        >
          SERIES
        </motion.span>
      </div>

      {/* LAYER 3 (OVER THE GIANT TEXT): Real transparent PNG cutout rising smoothly from bottom */}
      <motion.div
        className="opening-cutout-wrap"
        initial={{ opacity: 0, y: '28%' }}
        animate={beat >= 4 ? { opacity: 1, y: '0%' } : {}}
        transition={{ duration: 1.15, ease: EASE }}
      >
        <img
          src={profile.portraitCutout}
          alt={profile.displayName}
          className="opening-cutout-img"
          draggable="false"
        />
      </motion.div>

      {/* Bottom cinema fade so the suit melts smoothly behind the PLAY CTA */}
      <div aria-hidden="true" className="opening-bottom-fade" />

      {/* Role tagline + PLAY button */}
      <div className="opening-bottom">
        <motion.p
          className="opening-roles"
          initial={{ opacity: 0, y: 12 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.72, ease: EASE }}
        >
          {profile.tagline.join('  •  ')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <button
            type="button"
            onClick={onDone}
            tabIndex={beat >= 6 ? 0 : -1}
            className="opening-play-btn"
          >
            <Play size={17} fill="currentColor" strokeWidth={2} />
            <span>PLAY</span>
          </button>
        </motion.div>
      </div>

      <button type="button" onClick={onDone} className="opening-skip-btn">
        SKIP INTRO
      </button>
    </motion.div>
  );
}
