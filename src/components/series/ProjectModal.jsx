import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { projects } from '../../data/seriesData';
import { EASE, PosterBackdrop } from './SeriesFx';

export default function ProjectModal({ project, onClose, onSwitch }) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setSlide(0);
  }, [project.id]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const others = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <motion.div
      className="pmodal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        className="pmodal-card"
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="pmodal-close"
          onClick={onClose}
          aria-label="Close modal"
          data-cursor="close"
        >
          <X size={18} />
        </button>

        {/* Banner header */}
        <div className="pmodal-banner">
          <PosterBackdrop palette={project.palette}>
            {project.images && project.images.length > 0 && (
              <img
                src={project.images[slide] || project.images[0]}
                alt={project.title}
                className="pmodal-banner-img"
              />
            )}
            <div className="pmodal-banner-grad" aria-hidden="true" />
          </PosterBackdrop>

          <div className="pmodal-banner-copy">
            <span className="original-cat">{project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.subtitle}</p>
            <div className="pmodal-banner-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-series-play btn-compact"
                >
                  <span>▶</span> Live Demo
                  <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-series-glass btn-compact"
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Thumbnails if multiple screenshots */}
        {project.images && project.images.length > 1 && (
          <div className="pmodal-thumbs">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setSlide(i)}
                className={`pmodal-thumb ${i === slide ? 'is-active' : ''}`}
              >
                <img src={src} alt={`${project.title} ${i + 1}`} />
              </button>
            ))}
          </div>
        )}

        {/* Details */}
        <div className="pmodal-body">
          <div className="pmodal-main">
            <p className="pmodal-summary">{project.summary}</p>
            <h4 className="pmodal-subhead">Highlights</h4>
            <ul className="pmodal-list">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="pmodal-side">
            <p className="pmodal-subhead">Cast (Tech Stack)</p>
            <div className="pmodal-tech">
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="pmodal-meta-block">
              <span>Year</span>
              <strong>{project.year}</strong>
            </div>
            <div className="pmodal-meta-block">
              <span>Format</span>
              <strong>{project.runtime}</strong>
            </div>
          </div>
        </div>

        {/* More like this */}
        <div className="pmodal-more">
          <p className="pmodal-subhead">More Originals</p>
          <div className="pmodal-more-grid">
            {others.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onSwitch(o)}
                className="pmodal-more-card"
              >
                <PosterBackdrop palette={o.palette} />
                <div className="pmodal-more-copy">
                  <strong>{o.title}</strong>
                  <span>{o.runtime}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
