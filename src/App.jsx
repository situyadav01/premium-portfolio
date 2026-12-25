import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { viewerProfiles } from './data/seriesData';
import { EASE } from './components/series/SeriesFx';
import OpeningSequence from './components/series/OpeningSequence';
import ProfileSelector from './components/series/ProfileSelector';
import Navbar from './components/series/Navbar';
import Hero from './components/series/Hero';
import ContinueWatching from './components/series/ContinueWatching';
import About from './components/series/About';
import Seasons from './components/series/Seasons';
import Originals from './components/series/Originals';
import TopPicks from './components/series/TopPicks';
import Skills from './components/series/Skills';
import FinalCTA from './components/series/FinalCTA';

const PlayIntro = lazy(() => import('./components/series/PlayIntro'));
const ProjectModal = lazy(() => import('./components/series/ProjectModal'));
const ResumeModal = lazy(() => import('./components/series/ResumeModal'));

const STORAGE_KEY = 'situ-series-profile';

function readStoredProfile() {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY);
    return viewerProfiles.some((p) => p.id === v) ? v : null;
  } catch {
    return null;
  }
}

export default function App() {
  const stored = readStoredProfile();
  const [stage, setStage] = useState(stored ? 'home' : 'opening');
  const [profileId, setProfileId] = useState(stored || 'situ');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [watchedMap, setWatchedMap] = useState({});

  const order = (viewerProfiles.find((p) => p.id === profileId) || viewerProfiles[0]).order;

  useEffect(() => {
    if (stage === 'home') {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  // Track which episodes the visitor has scrolled through
  useEffect(() => {
    if (stage !== 'home') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setWatchedMap((prev) => ({ ...prev, [e.target.id]: true }));
          }
        });
      },
      { threshold: 0.25 }
    );
    order.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [stage, order]);

  const pickProfile = useCallback(
    (id) => {
      setProfileId(id);
      try {
        sessionStorage.setItem(STORAGE_KEY, id);
      } catch {
        /* ignore */
      }
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        const p = viewerProfiles.find((v) => v.id === id);
        setToast(`Now watching as ${p.name} — ${p.blurb.toLowerCase()}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [stage]
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const goTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const replayOpening = useCallback(() => {
    window.scrollTo(0, 0);
    setStage('opening');
  }, []);

  const sections = {
    about: <About key="about" />,
    journey: <Seasons key="journey" />,
    originals: <Originals key="originals" onOpen={setProject} />,
    picks: <TopPicks key="picks" />,
    skills: <Skills key="skills" />,
    contact: <FinalCTA key="contact" onReplay={replayOpening} />,
  };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <AnimatePresence>
          {stage === 'opening' && (
            <OpeningSequence key="opening" onDone={() => setStage('profiles')} />
          )}
          {stage === 'profiles' && (
            <ProfileSelector key="profiles" onPick={pickProfile} />
          )}
        </AnimatePresence>

        {stage === 'home' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Navbar
              order={order}
              profileId={profileId}
              onSwitch={pickProfile}
              onResume={() => setResumeOpen(true)}
            />
            <main>
              <Hero
                key={`hero-${profileId}`}
                onPlay={() => setPlaying(true)}
                onGoTo={goTo}
                onResume={() => setResumeOpen(true)}
              />
              <ContinueWatching
                order={order}
                watchedMap={watchedMap}
                onGoTo={goTo}
              />
              {order.map((id) => sections[id])}
            </main>
          </motion.div>
        )}

        <Suspense fallback={null}>
          <AnimatePresence>
            {playing && <PlayIntro key="intro" onClose={() => setPlaying(false)} />}
          </AnimatePresence>
          <AnimatePresence>
            {project && (
              <ProjectModal
                key="project"
                project={project}
                onClose={() => setProject(null)}
                onSwitch={setProject}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {resumeOpen && (
              <ResumeModal key="resume" onClose={() => setResumeOpen(false)} />
            )}
          </AnimatePresence>
        </Suspense>

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              className="series-toast"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}
