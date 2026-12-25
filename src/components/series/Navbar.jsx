import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { sectionMeta, viewerProfiles } from '../../data/seriesData';
import { EASE, SeriesMark } from './SeriesFx';
import { ProfileAvatar } from './ProfileSelector';

export default function Navbar({ order, profileId, onSwitch, onResume }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState('top');
  const menuRef = useRef(null);
  const prevY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setSolid(y > 40);
    setHidden(y > 400 && y > prevY.current && !menu && !mobileNav);
    prevY.current = y;
  });

  useEffect(() => {
    const ids = ['top', ...order];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [order]);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenu(false);
    };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [menu]);

  const go = (id) => {
    setMobileNav(false);
    setMenu(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.header
      className="series-nav"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <motion.div
        aria-hidden="true"
        className="nav-scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />
      <div className={`gutter series-nav-inner ${solid || mobileNav ? 'is-solid' : ''}`}>
        <div className="series-nav-left">
          <button
            type="button"
            onClick={() => go('top')}
            className="series-brand-btn"
            aria-label="Back to top"
          >
            <SeriesMark />
          </button>

          <nav className="series-nav-links" aria-label="Sections">
            <button
              type="button"
              onClick={() => go('top')}
              className={`snav-link ${active === 'top' ? 'is-active' : ''}`}
            >
              Home
              {active === 'top' && <motion.span layoutId="snav-line" className="snav-underline" />}
            </button>
            {order.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`snav-link ${active === id ? 'is-active' : ''}`}
              >
                {sectionMeta[id].nav}
                {active === id && <motion.span layoutId="snav-line" className="snav-underline" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="series-nav-right">
          <div className="profile-menu-wrap" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              className="profile-menu-trigger"
              aria-haspopup="menu"
              aria-expanded={menu}
              aria-label="Switch viewer profile"
            >
              <ProfileAvatar id={profileId} size="sm" />
              <motion.span animate={{ rotate: menu ? 180 : 0 }} className="caret">
                ▼
              </motion.span>
            </button>

            <AnimatePresence>
              {menu && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="profile-dropdown"
                >
                  <p className="dropdown-label">WHO&apos;S WATCHING?</p>
                  {viewerProfiles.map((p) => (
                    <button
                      key={p.id}
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        onSwitch(p.id);
                        setMenu(false);
                      }}
                      className={`dropdown-item ${p.id === profileId ? 'is-active' : ''}`}
                    >
                      <ProfileAvatar id={p.id} size="sm" />
                      <span className="dropdown-copy">
                        <strong>{p.name}</strong>
                        <small>{p.blurb}</small>
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="series-burger"
            aria-label={mobileNav ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }} />
            <motion.span animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Mobile sections"
            className="gutter series-mobile-nav"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.38, ease: EASE }}
          >
            {[{ id: 'top', label: 'Home' }, ...order.map((id) => ({ id, label: sectionMeta[id].nav }))].map(
              (l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => go(l.id)}
                  className={`smob-link ${active === l.id ? 'is-active' : ''}`}
                >
                  {l.label}
                </button>
              )
            )}
            <button
              type="button"
              onClick={() => {
                setMobileNav(false);
                onResume();
              }}
              className="smob-link smob-resume"
            >
              ⤓ Resume PDF
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
