import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Info, Play } from 'lucide-react';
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
  const chipX = useTransform(px, [-1, 1], [12, -12]);
  const chipY = useTransform(py, [-1, 1], [8, -8]);
  const glowX = useTransform(px, [-1, 1], ['-5%', '5%']);

  const meta = ['2025 – Present', 'B.Tech ECE', `${projects.length} Originals`, '16 Core Skills'];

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

            <motion.div
              className="hero-float-chip chip-1"
              style={{ x: chipX, y: chipY }}
            >
              <strong>StayFinder</strong>
              <span>Live Full-Stack App</span>
            </motion.div>
            <motion.div
              className="hero-float-chip chip-2"
              style={{ x: chipY, y: chipX }}
            >
              <strong>GEC W. Champaran</strong>
              <span>B.Tech ECE · &apos;29</span>
            </motion.div>
            <motion.div
              className="hero-float-chip chip-3"
              style={{ x: chipX, y: chipY }}
            >
              <strong>HTML · JS · React · Node</strong>
              <span>Full-Stack Web Apps</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div aria-hidden="true" className="hero-bottom-fade" />
    </section>
  );
}
