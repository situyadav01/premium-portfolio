import { motion } from 'framer-motion';
import { profile } from '../../data/seriesData';
import { EASE, SectionHeading, Tilt } from './SeriesFx';

export default function About() {
  const facts = [
    { k: 'University', v: 'B.Tech, ECE (2029)', s: `${profile.college} · ${profile.university}` },
    { k: 'Recognition', v: 'Microsoft AI Skill Fest', s: 'Earned multiple official badges' },
    { k: 'Schooling', v: 'XII: 72.6% · X: 79.6%', s: 'Raja Singh College & Utkramit Uchch Vidyalaya' },
    { k: 'Primary Stack', v: 'MERN + C++ / Java / Python', s: 'StayFinder deployed live on Render' },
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
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <dt>{f.k}</dt>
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
