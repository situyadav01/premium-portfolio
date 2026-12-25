import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { introSlides, profile } from '../../data/seriesData';
import { EASE, useReducedMotionPref } from './SeriesFx';

const SLIDE_MS = 3500;

export default function PlayIntro({ onClose }) {
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState(reduced ? 'reel' : 'zoom');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (phase !== 'zoom') return;
    const t = window.setTimeout(() => setPhase('reel'), 1400);
    return () => clearTimeout(t);
  }, [phase]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= introSlides.length - 1) {
        setPhase('end');
        return i;
      }
      return i + 1;
    });
    progress.set(0);
  }, [progress]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
    progress.set(0);
  }, [progress]);

  useEffect(() => {
    if (phase !== 'reel' || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const v = progress.get() + (now - last) / SLIDE_MS;
      last = now;
      if (v >= 1) {
        next();
        return;
      }
      progress.set(v);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, paused, index, next, progress]);

  useEffect(() => {
    if (phase !== 'end') return;
    const t = window.setTimeout(onClose, 1800);
    return () => clearTimeout(t);
  }, [phase, onClose]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, next, prev]);

  const slide = introSlides[index];

  return (
    <motion.div
      className="play-intro-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      role="dialog"
      aria-modal="true"
      aria-label="Intro highlight reel"
    >
      {/* Portrait zoom background */}
      <motion.div
        className="play-intro-zoom"
        initial={{ scale: 1, opacity: 0.7 }}
        animate={
          phase === 'zoom'
            ? { scale: [1, 1.08, 2.2], opacity: [0.65, 0.9, 0] }
            : { opacity: 0.08, scale: 1.2, filter: 'blur(8px)' }
        }
        transition={{ duration: phase === 'zoom' ? 1.4 : 1.0, ease: EASE }}
      >
        <img src={profile.portrait} alt="" className="play-intro-bg-img" />
      </motion.div>
      <div aria-hidden="true" className="play-intro-glow" />

      {/* Progress bars */}
      {phase !== 'zoom' && (
        <div className="play-intro-bars">
          {introSlides.map((s, i) => (
            <div key={s.kicker} className="play-intro-bar-track">
              <motion.div
                className="play-intro-bar-fill"
                style={{
                  scaleX:
                    i === index && phase === 'reel'
                      ? progress
                      : i < index || phase === 'end'
                        ? 1
                        : 0,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Slide Content */}
      <div className="play-intro-stage">
        <AnimatePresence mode="wait">
          {phase === 'reel' && (
            <motion.div
              key={index}
              className="play-intro-slide"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="play-slide-kicker">
                Episode {String(index + 1).padStart(2, '0')} &middot; {slide.kicker}
              </p>
              <h2 className="play-slide-title">{slide.title}</h2>
              <div className="play-slide-lines">
                {slide.lines.map((l, i) => (
                  <motion.p
                    key={l}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.14, duration: 0.55, ease: EASE }}
                  >
                    {l}
                  </motion.p>
                ))}
              </div>
              {slide.chips && (
                <div className="play-slide-chips">
                  {slide.chips.map((c, i) => (
                    <motion.span
                      key={c}
                      className="glass-pill"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.06 }}
                    >
                      {c}
                    </motion.span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
          {phase === 'end' && (
            <motion.div
              key="end"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.18em' }}
              transition={{ duration: 1.0, ease: EASE }}
              className="play-intro-end"
            >
              <p className="play-end-big">NOW STREAMING</p>
              <p className="play-end-sub">{profile.displayName.toUpperCase()}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tap zones */}
      {phase === 'reel' && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            className="tap-zone left"
            onClick={prev}
          />
          <button
            type="button"
            aria-label="Next slide"
            data-cursor="play"
            className="tap-zone right"
            onClick={next}
          />
        </>
      )}

      {/* Bottom controls */}
      <div className="play-intro-controls">
        <div className="play-controls-left">
          {phase === 'reel' && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume' : 'Pause'}
              className="play-pause-btn"
            >
              {paused ? '▶' : '❚❚'}
            </button>
          )}
          <span className="play-kbd-hint">SPACE · ← → · ESC</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          data-cursor="close"
          className="play-exit-btn"
        >
          BACK TO BROWSE
        </button>
      </div>
    </motion.div>
  );
}
