import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { profile } from '../../data/seriesData';
import { EASE, Particles, SeriesMark } from './SeriesFx';

export default function FinalCTA({ onReplay }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.22em', '0.02em']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.85], [0.25, 1]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const ctas = [
    { label: "Let's Build", href: `mailto:${profile.email}`, primary: true },
    { label: 'GitHub', href: profile.links.github },
    { label: 'LinkedIn', href: profile.links.linkedin },
    { label: 'Instagram', href: profile.links.instagram },
    { label: 'WhatsApp', href: profile.links.whatsapp },
  ];

  return (
    <section id="contact" ref={ref} className="final-cta">
      <div aria-hidden="true" className="final-glow" />
      <Particles count={18} />

      <motion.p
        className="final-kicker"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        The Next Episode
      </motion.p>

      <motion.h2
        className="final-title"
        style={{ letterSpacing: spacing, opacity }}
      >
        TO BE CONTINUED…
      </motion.h2>

      <motion.div
        className="final-identity"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.12 }}
      >
        <p className="final-name">{profile.displayName.toUpperCase()}</p>
        <p className="final-role">{profile.role.toUpperCase()}</p>
        <p className="final-note">
          Open to internships, freelance work, and good conversations. Feel free to reach out anytime.
        </p>
        <div className="final-email-row">
          <a href={`mailto:${profile.email}`} className="final-email-link">
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="final-copy-btn">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </motion.div>

      <motion.div
        className="final-ctas"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.22 }}
      >
        {ctas.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
            className={c.primary ? 'final-btn primary' : 'final-btn'}
          >
            {c.primary && <span>▶</span>}
            {c.label.toUpperCase()}
            {!c.primary && <span>↗</span>}
          </a>
        ))}
      </motion.div>

      <div className="final-replay-row">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↺ WATCH AGAIN
        </button>
        <button type="button" onClick={onReplay}>
          ▶ REPLAY OPENING
        </button>
      </div>

      <footer className="final-footer">
        <SeriesMark />
        <p>
          © {new Date().getFullYear()} {profile.displayName} · A personal streaming-inspired portfolio.
        </p>
      </footer>
    </section>
  );
}
