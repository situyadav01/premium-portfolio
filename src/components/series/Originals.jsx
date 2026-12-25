import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile, projects } from '../../data/seriesData';
import { EASE, PosterBackdrop, SectionHeading, Tilt } from './SeriesFx';

function HoverGallery({ images, title, active }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!active || images.length <= 1) return;
    const id = setInterval(() => setIdx((n) => (n + 1) % images.length), 1400);
    return () => clearInterval(id);
  }, [active, images.length]);

  useEffect(() => {
    if (!active) setIdx(0);
  }, [active]);

  return (
    <>
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} preview ${i + 1}`}
          className={`original-card-img ${i === idx ? 'is-shown' : ''}`}
          loading="lazy"
        />
      ))}
    </>
  );
}

function ChatPosterPreview() {
  return (
    <div className="orig-chat-preview" aria-hidden="true">
      <div className="orig-chat-top">
        <span className="orig-chat-dot" />
        <span>MERN Chat</span>
        <small>API · READY</small>
      </div>
      <div className="orig-chat-msgs">
        <div className="orig-bubble in">Build finished?</div>
        <div className="orig-bubble out">Yes — deploying soon.</div>
      </div>
    </div>
  );
}

export default function Originals({ onOpen }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="originals" className="series-section originals-section">
      <SectionHeading
        kicker={`${projects.length} Originals · 2026`}
        title="Originals"
        aside={
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="originals-gh-link"
          >
            More on GitHub ↗
          </a>
        }
      />

      <div className="rail gutter originals-rail">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            className="original-card-wrap"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-4% 0px' }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
          >
            <Tilt max={5}>
              <div
                role="button"
                tabIndex={0}
                onMouseEnter={() => setHoveredId(p.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onOpen(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpen(p);
                  }
                }}
                className="original-card"
              >
                <PosterBackdrop palette={p.palette}>
                  {p.images && p.images.length > 0 && (
                    <HoverGallery
                      images={p.images}
                      title={p.title}
                      active={hoveredId === p.id}
                    />
                  )}
                  <div className="original-card-vignette" aria-hidden="true" />
                </PosterBackdrop>

                <div className="original-card-top">
                  <span className="original-cat">{p.category}</span>
                  <span className={`original-badge ${p.liveUrl ? 'is-live' : ''}`}>
                    {p.rating}
                  </span>
                </div>

                {p.previewType === 'chat' && <ChatPosterPreview />}

                <div className="original-card-foot">
                  <span className="original-meta">
                    {p.year} &middot; {p.runtime}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.subtitle}</p>
                  <div className="original-tech">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.article>
        ))}

        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="original-outro-card"
        >
          <span className="outro-circle">↗</span>
          <strong>More on GitHub</strong>
          <small>github.com/situyadav01</small>
        </a>
      </div>
    </section>
  );
}
