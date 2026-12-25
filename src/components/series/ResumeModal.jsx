import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { profile } from '../../data/seriesData';
import { EASE } from './SeriesFx';

export default function ResumeModal({ onClose }) {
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

  return (
    <motion.div
      className="pmodal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
    >
      <motion.div
        className="rmodal-card"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rmodal-head">
          <div>
            <span className="original-cat">OFFICIAL RESUME</span>
            <h3>{profile.displayName} &mdash; PDF</h3>
          </div>
          <div className="rmodal-actions">
            <a
              href={profile.resumeUrl}
              download="Situ_Kumar_Resume.pdf"
              className="btn-series-play btn-compact"
            >
              <Download size={14} /> Download PDF
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-series-glass btn-compact"
            >
              <ExternalLink size={14} /> Open
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rmodal-close"
              aria-label="Close resume"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="rmodal-mobile-hint">
          <span>Mobile browsers may limit inline PDF scrolling.</span>
          <a href={profile.resumeUrl} download="Situ_Kumar_Resume.pdf">
            Download PDF
          </a>
        </div>

        <div className="rmodal-frame-wrap">
          <iframe
            src={profile.resumeUrl}
            title="Situ Kumar Resume"
            className="rmodal-iframe"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
