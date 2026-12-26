import { motion } from 'framer-motion';
import { profile } from '../../data/seriesData';
import { EASE, SectionHeading, Tilt } from './SeriesFx';

export default function About() {
  const facts = [
    {
      k: 'University',
      tag: 'Academic',
      color: '#60a5fa',
      delay: '0s',
      v: 'B.Tech, ECE (2029)',
      s: `${profile.college} · ${profile.university}`,
    },
    {
      k: 'Status',
      tag: 'Available',
      color: '#22c55e',
      delay: '0.55s',
      v: 'Open to Internships',
      s: 'Full-Stack · Frontend · Remote & Freelance',
    },
    {
      k: 'Schooling',
      tag: 'Milestone',
      color: '#f59e0b',
      delay: '1.1s',
      v: 'XII: 72.6% · X: 79.6%',
      s: 'Raja Singh College & Utkramit Uchch Vidyalaya',
    },
    {
      k: 'What I Build',
      tag: 'Active',
      color: '#ff3d5a',
      delay: '1.65s',
      v: 'Full-Stack Web Apps',
      s: 'HTML, CSS, JS, React, Node.js, MongoDB & SQL',
    },
  ];

  return (
    <section id="about" className="series-section">
      <SectionHeading kicker="The Pilot" title="About Me" />

      <div className="gutter about-series-grid">
        {/* Stylized Editorial Series Poster (NO duplicate portrait!) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Tilt max={5}>
            <div className="pilot-poster">
              <div className="pilot-poster-bg" aria-hidden="true" />
              <div className="pilot-poster-stripes" aria-hidden="true" />
              <div className="pilot-poster-glow" aria-hidden="true" />
              <div className="pilot-watermark" aria-hidden="true">SITU</div>

              <motion.img
                src={profile.portrait}
                alt={profile.displayName}
                className="pilot-poster-photo"
                loading="lazy"
                initial={{ opacity: 0, y: 26, scale: 1.06 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, ease: EASE }}
              />
              <div className="pilot-poster-grade" aria-hidden="true" />
              <div className="pilot-poster-sweep" aria-hidden="true" />
              <div className="pilot-poster-fade" aria-hidden="true" />

              <div className="pilot-poster-top">
                <span className="pilot-chip">PILOT · S01E01</span>
                <span className="pilot-year">2025–29</span>
              </div>

              <div className="pilot-poster-foot">
                <div>
                  <span className="pilot-k">STARRING</span>
                  <strong>{profile.displayName}</strong>
                  <span className="pilot-tagline-serif">Full-Stack · AI Learner</span>
                </div>
                <span className="pilot-rating">S01–S02</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        {/* Story & facts */}
        <div>
          <motion.p
            className="about-serif-quote"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            “{profile.intro}”
          </motion.p>
          <p className="about-author">— {profile.fullName}</p>

          <dl className="facts-grid">
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="fact-cell"
                style={{ '--dot': f.color, '--dot-delay': f.delay }}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <dt className="fact-head">
                  <span className="fact-title-group">
                    <span className="fact-dot" aria-hidden="true" />
                    <span>{f.k}</span>
                  </span>
                  <span className="fact-meaning">{f.tag}</span>
                </dt>
                <dd className="fact-v">{f.v}</dd>
                <dd className="fact-s">{f.s}</dd>
              </motion.div>
            ))}
          </dl>

          <div className="interests-wrap">
            <p className="interests-label">Interests</p>
            <div className="interests-row">
              {profile.interests.map((item) => (
                <span key={item} className="glass-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
