import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { profile } from '../../data/seriesData';
import { Particles, useFinePointer, useReducedMotionPref } from './SeriesFx';

const CINEMA = [0.22, 1, 0.36, 1];

const TIMELINE = [
  { at: 120, beat: 1 },  // spotlight + name glide + PORTFOLIO letter reveal
  { at: 560, beat: 2 },  // SERIES crimson reveal
  { at: 960, beat: 3 },  // lens flare + transparent cutout rises cleanly across PORTFOLIO
  { at: 1620, beat: 4 }, // tagline
  { at: 1920, beat: 5 }, // ▶ PLAY button
];

const WORD_TOP = 'PORTFOLIO'.split('');
const WORD_BOTTOM = 'SERIES'.split('');

export default function OpeningSequence({ onDone }) {
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const [beat, setBeat] = useState(reduced ? 5 : 0);
  const [launching, setLaunching] = useState(false);
  const launchTimer = useRef(null);

  // Smooth desktop 3D parallax depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 18 });
  const sy = useSpring(my, { stiffness: 45, damping: 18 });
  const textX = useTransform(sx, [-1, 1], [10, -10]);
  const textY = useTransform(sy, [-1, 1], [6, -6]);
  const photoX = useTransform(sx, [-1, 1], [-12, 12]);
  const photoY = useTransform(sy, [-1, 1], [-5, 5]);
  const glowX = useTransform(sx, [-1, 1], ['-3%', '3%']);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) => window.setTimeout(() => setBeat(b), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => () => {
    if (launchTimer.current) clearTimeout(launchTimer.current);
  }, []);

  const triggerPlay = () => {
    if (launching) return;
    if (reduced) {
      onDone();
      return;
    }
    setLaunching(true);
    launchTimer.current = window.setTimeout(onDone, 2050);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onDone();
      else if (e.key === 'Enter') triggerPlay();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <motion.div
      className="opening-overlay"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: CINEMA }}
      onPointerMove={(e) => {
        if (!fine || launching) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      role="dialog"
      aria-label="Opening titles"
    >
      {/* Letterbox bars slide open smoothly */}
      <motion.div
        className="letterbox top"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 || launching ? '-100%' : 0 }}
        transition={{ duration: 0.85, ease: CINEMA }}
      />
      <motion.div
        className="letterbox bottom"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 || launching ? '100%' : 0 }}
        transition={{ duration: 0.85, ease: CINEMA }}
      />

      {/* Ambient sweeping spotlight beam from top center */}
      <motion.div
        aria-hidden="true"
        className="opening-spotlight"
        initial={{ opacity: 0 }}
        animate={{ opacity: launching ? 0 : beat >= 1 ? 1 : 0 }}
        transition={{ duration: launching ? 0.35 : 1.3, ease: CINEMA }}
      />

      {/* Crimson projector glow */}
      <motion.div
        aria-hidden="true"
        className="opening-glow"
        style={{ x: glowX }}
        initial={{ opacity: 0 }}
        animate={{ opacity: launching ? 0 : beat >= 1 ? 1 : 0 }}
        transition={{ duration: launching ? 0.55 : 1.2, ease: CINEMA }}
      />

      {/* Living ambient dust particles in the cinema beam */}
      <motion.div
        aria-hidden="true"
        className="opening-particles"
        animate={{ opacity: launching ? 0 : beat >= 1 ? 0.78 : 0 }}
        transition={{ duration: launching ? 0.25 : 1.1 }}
      >
        <Particles count={24} />
      </motion.div>

      {/* Thin horizontal cinema light streaks */}
      <div aria-hidden="true" className="opening-streaks">
        <span className="light-streak s1" />
        <span className="light-streak s2" />
      </div>

      {/* Subtle rim aura ring behind shoulders */}
      <motion.div
        aria-hidden="true"
        className="opening-aura-ring"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={
          launching
            ? { opacity: 0, scale: 1.55 }
            : beat >= 3
              ? { opacity: 0.45, scale: 1 }
              : {}
        }
        transition={{ duration: launching ? 0.55 : 1.2, ease: CINEMA }}
      />

      {/* Clean horizontal lens flare once as portrait rises */}
      {beat >= 3 && !launching && (
        <motion.div
          aria-hidden="true"
          className="opening-lens-flare"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: [0, 0.85, 0], scaleX: [0.2, 1.1, 1.3] }}
          transition={{ duration: 1.1, ease: CINEMA }}
        />
      )}

      {/* Slow silky crimson cinema wash — swells while title & photo zoom cleanly */}
      <motion.div
        aria-hidden="true"
        className="opening-launch-wash"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          launching
            ? { opacity: [0, 0.34, 0.64, 0.08], scale: [0.88, 1.08, 1.38, 1.65] }
            : { opacity: 0 }
        }
        transition={{ duration: 1.98, times: [0, 0.38, 0.72, 1], ease: [0.42, 0, 0.25, 1] }}
      />

      {/* TOP: Clean name only */}
      <motion.div
        className="opening-top-name"
        initial={{ opacity: 0, y: -18 }}
        animate={
          launching
            ? { opacity: 0, y: -22 }
            : beat >= 1
              ? { opacity: 1, y: 0 }
              : {}
        }
        transition={{ duration: launching ? 0.22 : 0.9, ease: CINEMA }}
      >
        <p className="opening-top-display">{profile.displayName}</p>
        <motion.span
          className="opening-top-rule"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={beat >= 1 && !launching ? { scaleX: 1, opacity: 0.8 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: CINEMA }}
        />
      </motion.div>

      {/* LAYER 1 (BEHIND PHOTO): Giant animated PORTFOLIO / SERIES typography (pure transform + opacity zoom!) */}
      <motion.div
        className="opening-giant-parallax"
        style={{ x: textX, y: textY }}
      >
        <motion.div
          className="opening-giant-layer"
          aria-hidden="true"
          animate={
            launching
              ? { scale: [1, 1.36, 2.8], opacity: [1, 1, 0] }
              : { scale: 1, opacity: 1 }
          }
          transition={{
            duration: launching ? 1.92 : 0.6,
            times: launching ? [0, 0.56, 1] : undefined,
            ease: [0.55, 0, 0.2, 1],
          }}
        >
          <span className="opening-giant-word is-top" style={{ perspective: '900px' }}>
            {WORD_TOP.map((ch, i) => (
              <motion.span
                key={`t-${i}`}
                className="opening-letter"
                initial={{ opacity: 0, y: 64, rotateX: -50 }}
                animate={beat >= 1 ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.72, delay: i * 0.038, ease: CINEMA }}
              >
                {ch}
              </motion.span>
            ))}
          </span>

          <span className="opening-giant-word is-bottom" style={{ perspective: '900px' }}>
            {WORD_BOTTOM.map((ch, i) => (
              <motion.span
                key={`b-${i}`}
                className="opening-letter"
                initial={{ opacity: 0, y: 58, scale: 1.28 }}
                animate={beat >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: i * 0.048, ease: CINEMA }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </motion.div>
      </motion.div>

      {/* LAYER 2 (OVER GIANT TEXT): Cutout portrait rises smoothly across PORTFOLIO (pure transform + opacity zoom!) */}
      <motion.div
        className="opening-cutout-parallax"
        style={{ x: photoX, y: photoY }}
      >
        <motion.div
          className="opening-cutout-wrap"
          initial={{ opacity: 0, y: '40%' }}
          animate={
            launching
              ? { opacity: [1, 1, 0], y: ['0%', '-2%', '-8%'], scale: [1, 1.16, 1.48] }
              : beat >= 3
                ? { opacity: 1, y: '0%', scale: 1 }
                : {}
          }
          transition={{
            duration: launching ? 1.82 : 1.15,
            times: launching ? [0, 0.58, 1] : undefined,
            ease: launching ? [0.55, 0, 0.2, 1] : CINEMA,
          }}
        >
          <motion.img
            src={profile.portraitCutout}
            alt={profile.displayName}
            className="opening-cutout-img"
            draggable="false"
            animate={
              beat >= 4 && !launching && !reduced
                ? { y: [0, -6, 0] }
                : { y: 0 }
            }
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>

      {/* Soft cinematic vignette frame */}
      <div aria-hidden="true" className="opening-vignette" />

      {/* Bottom cinema fade so the suit melts smoothly behind the PLAY CTA */}
      <motion.div
        aria-hidden="true"
        className="opening-bottom-fade"
        animate={{ opacity: launching ? 0 : 1 }}
        transition={{ duration: 0.22 }}
      />

      {/* Role tagline + PLAY button */}
      <motion.div
        className="opening-bottom"
        animate={{ opacity: launching ? 0 : 1, y: launching ? 14 : 0 }}
        transition={{ duration: 0.2, ease: CINEMA }}
      >
        <motion.p
          className="opening-roles"
          initial={{ opacity: 0, y: 12 }}
          animate={beat >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: CINEMA }}
        >
          {profile.tagline.join('  •  ')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={beat >= 5 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.55, ease: CINEMA }}
        >
          <button
            type="button"
            onClick={triggerPlay}
            tabIndex={beat >= 5 ? 0 : -1}
            className="opening-play-btn"
          >
            <Play size={17} fill="currentColor" strokeWidth={2} />
            <span>PLAY</span>
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onDone}
        className="opening-skip-btn"
        animate={{ opacity: launching ? 0 : 1 }}
        transition={{ duration: 0.16 }}
      >
        SKIP INTRO
      </motion.button>
    </motion.div>
  );
}
