// VideoModal.jsx – Accessible clinical video player with smooth enter/exit, focus trap & Escape handling
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './VideoModal.css';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, iframe, [tabindex]:not([tabindex="-1"])';

export default function VideoModal({ video, onClose }) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = Boolean(video);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && cardRef.current) {
        const focusables = Array.from(
          cardRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      const prevEl = previousFocusRef.current;
      if (prevEl && typeof prevEl.focus === 'function' && prevEl.isConnected) {
        prevEl.focus();
      }
    };
  }, [isOpen, onClose]);

  const watchUrl = video ? `https://www.youtube.com/watch?v=${video.youtubeId}` : '';
  const embedUrl = video
    ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`
    : '';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          key="video-modal-backdrop"
          className="vmodal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: 'easeOut' }}
        >
          <motion.div
            ref={cardRef}
            className="vmodal-card"
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="vmodal-topbar">
              <div className="vmodal-meta-inline">
                <span>{video.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{video.duration}</span>
              </div>
              <div className="vmodal-topbar-actions">
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vmodal-yt-link"
                >
                  Watch on YouTube
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 11 11 5m0 0H6.5M11 5v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="vmodal-close"
                  onClick={onClose}
                  aria-label="Close video player"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M4.5 4.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="vmodal-player-box">
              <iframe
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="vmodal-footer">
              <h3 className="vmodal-heading">{video.title}</h3>
              <p className="vmodal-summary">{video.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
