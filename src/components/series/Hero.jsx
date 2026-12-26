import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, BookOpen, Code2, Download, Info, MapPin, Play, RefreshCw } from 'lucide-react';
import { profile, projects } from '../../data/seriesData';
import { EASE, Particles, SeriesMark, useFinePointer } from './SeriesFx';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE },
  },
};

export default function Hero({ onPlay, onGoTo, onResume }) {
  const ref = useRef(null);
  const fine = useFinePointer();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(px, [-1, 1], [-4, 4]);
  const rotX = useTransform(py, [-1, 1], [3, -3]);
  const glowX = useTransform(px, [-1, 1], ['-5%', '5%']);

  const meta = ['2025 – Present', 'B.Tech ECE', `${projects.length} Originals`, '17 Core Skills'];

  return (
    <section
      id="top"
      ref={ref}
      className="series-hero"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* Atmospheric crimson/noir cinema backdrop */}
      <motion.div aria-hidden="true" className="hero-atmo" style={{ x: glowX }}>
        <div className="hero-glow-crimson" />
        <div className="hero-glow-plum" />
      </motion.div>
      <Particles count={22} />
      <div aria-hidden="true" className="hero-streaks">
        <span className="light-streak s1" />
        <span className="light-streak s2" />
        <span className="light-streak s3" />
      </div>

      <div className="gutter series-hero-grid">
        {/* LEFT — Billboard typography & steady, premium actions */}
        <motion.div
          className="series-hero-copy"
          style={{ y: textY, opacity: fade }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="hero-mark-row">
            <SeriesMark />
          </motion.div>

          <motion.h1 variants={item} className="series-hero-title">
            <span className="shimmer-text">{profile.firstName}</span>
          </motion.h1>

          <motion.p variants={item} className="series-hero-subtag">
            {profile.seriesTag}
          </motion.p>

          <motion.div variants={item} className="series-hero-meta">
            <span className="meta-badge">ECE · AI</span>
            {meta.map((m, i) => (
              <span key={m} className="meta-piece">
                {i > 0 && <span className="meta-dot" />}
                {m}
              </span>
            ))}
          </motion.div>

          <motion.p variants={item} className="series-hero-roles">
            {profile.tagline.join('  •  ')}
          </motion.p>

          <motion.p variants={item} className="series-hero-intro">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="series-hero-btns">
            <button
              type="button"
              onClick={onPlay}
              className="btn-series-play"
            >
              <Play size={16} fill="currentColor" strokeWidth={2} />
              <span>Play Intro</span>
            </button>

            <button
              type="button"
              onClick={onResume}
              className="btn-series-glass"
            >
              <Download size={16} strokeWidth={2} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => onGoTo('originals')}
              className="btn-series-glass"
            >
              <span>My Work</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => onGoTo('about')}
              aria-label="About Situ Kumar"
              title="About Me"
              className="btn-series-info"
            >
              <Info size={18} strokeWidth={1.9} />
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT — Borderless cinematic 20yo 3D portrait blended seamlessly */}
        <motion.div
          className="series-hero-portrait-col"
          style={{ scale: portraitScale, opacity: fade }}
        >
          <motion.div
            className="series-portrait-stage"
            style={{ rotateY: rotY, rotateX: rotX, transformPerspective: 1100 }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.12 }}
          >
            <div className="series-portrait-aura" aria-hidden="true" />
            <motion.div
              className="series-portrait-open"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={profile.portrait}
                alt={profile.displayName}
                className="series-portrait-img"
                draggable="false"
              />
            </motion.div>

            {/* Spaced mantra cards orbiting cleanly around outer edges — each at its own gentle pace */}
            <div className="hero-mantra-group" aria-label="Mindset">
              {[
                { word: 'LEARN', sub: 'Every day', color: '#60a5fa', Icon: BookOpen, cls: 'pos-learn', delay: 0.25 },
                { word: 'BUILD', sub: 'Real apps', color: '#ff3d5a', Icon: Code2, cls: 'pos-build', delay: 0.38 },
                { word: 'REPEAT', sub: 'Level up', color: '#22c55e', Icon: RefreshCw, cls: 'pos-repeat', delay: 0.5 },
              ].map((m) => (
                <motion.div
                  key={m.word}
                  className={`hero-mantra-card ${m.cls}`}
                  style={{ '--mc': m.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: m.delay, ease: EASE }}
                >
                  <span className="hero-mantra-icon" aria-hidden="true">
                    <m.Icon size={13} strokeWidth={2} />
                  </span>
                  <span className="hero-mantra-copy">
                    <strong>{m.word}</strong>
                    <small>{m.sub}</small>
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="hero-loc-pill"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.55, ease: EASE }}
            >
              <MapPin size={12} strokeWidth={2.2} className="hero-loc-icon" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div aria-hidden="true" className="hero-bottom-fade" />
    </section>
  );
}
