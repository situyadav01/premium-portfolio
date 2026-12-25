import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile, viewerProfiles } from '../../data/seriesData';
import { EASE } from './SeriesFx';

export function ProfileAvatar({ id, size = 'lg' }) {
  const p = viewerProfiles.find((v) => v.id === id) || viewerProfiles[0];
  const cls = size === 'lg' ? 'avatar-lg' : 'avatar-sm';
  if (id === 'situ') {
    return (
      <span
        className={`profile-avatar ${cls}`}
        style={{ background: 'radial-gradient(circle at 50% 30%, #7a0f24, #1a0509)' }}
      >
        <img src={profile.portrait} alt="" className="avatar-photo" />
      </span>
    );
  }
  return (
    <span
      className={`profile-avatar ${cls} avatar-glyph`}
      style={{ background: `linear-gradient(145deg, ${p.color}, #0b0b10 120%)` }}
    >
      <span>{p.glyph}</span>
    </span>
  );
}

export default function ProfileSelector({ onPick }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onPick('situ');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPick]);

  return (
    <motion.div
      className="profile-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: EASE }}
      role="dialog"
      aria-label="Who's watching?"
    >
      <div aria-hidden="true" className="profile-bg-glow" />
      <motion.h2
        className="profile-heading"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        Who&apos;s watching?
      </motion.h2>

      <motion.ul
        className="profile-grid"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08, delayChildren: 0.16 }}
      >
        {viewerProfiles.map((p) => (
          <motion.li
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 22 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
            }}
          >
            <button
              type="button"
              onClick={() => onPick(p.id)}
              className="profile-choice"
            >
              <span className="profile-ring">
                <ProfileAvatar id={p.id} />
                {p.badge && <span className="profile-badge">{p.badge}</span>}
              </span>
              <span className="profile-name">{p.name}</span>
              <span className="profile-blurb">{p.blurb}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <p className="profile-note">
        Every profile watches the same story of {profile.displayName} — it only changes what plays first.
      </p>
    </motion.div>
  );
}
