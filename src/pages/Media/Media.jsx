// Media.jsx – Proportional 16:9 screening hero, inline video player deck, broadsheet press archive & asymmetric photo mosaic
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoModal from '../../components/media/VideoModal';
import AppointmentButton from '../../components/common/AppointmentButton';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import {
  animateProgressiveHeader,
  applyScrollColorShift,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
import { applySectionReveal } from '../../hooks/useSectionReveal';
import {
  MEDIA_VIDEOS,
  PHOTO_GALLERY,
  NEWS_ARTICLES,
  DOCTOR,
} from '../../data/doctorData';
import './Media.css';

gsap.registerPlugin(ScrollTrigger);

const VIDEO_TABS = [
  { id: 'procedure', label: 'Procedure Guides' },
  { id: 'patient-story', label: 'Patient Stories' },
  { id: 'informational', label: 'Doctor Talks' },
  { id: 'media', label: 'Ceremony & Telemedicine' },
];

export default function Media() {
  const [modalVideo, setModalVideo] = useState(null);
  const [activeTab, setActiveTab] = useState('procedure');
  const [activeInlineVideo, setActiveInlineVideo] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const [newsIndex, setNewsIndex] = useState(0);
  const [newsDirection, setNewsDirection] = useState(1);
  const [isNewsPaused, setIsNewsPaused] = useState(false);

  const [photoIndex, setPhotoIndex] = useState(0);
  const pageRef = useRef(null);

  const heroVideos = MEDIA_VIDEOS.slice(0, 4);
  const heroCycle = useAutoCycle(heroVideos.length, 6500);
  const currentHeroVideo = heroVideos[heroCycle.activeIndex];
  const filteredVideos = MEDIA_VIDEOS.filter((v) => v.type === activeTab);

  useEffect(() => {
    if (isNewsPaused) return;
    const timer = setInterval(() => {
      setNewsDirection((d) => -d);
      setNewsIndex((prev) => (prev + 1) % NEWS_ARTICLES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isNewsPaused]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % PHOTO_GALLERY.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const handleManualNewsChange = (dir) => {
    setIsNewsPaused(true);
    setNewsDirection(dir);
    setNewsIndex((prev) => {
      if (dir > 0) return (prev + 1) % NEWS_ARTICLES.length;
      return (prev - 1 + NEWS_ARTICLES.length) % NEWS_ARTICLES.length;
    });
    setTimeout(() => setIsNewsPaused(false), 9000);
  };

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    const revealCleanups = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 0. UNIFIED SECTION-OVERLAP CURTAIN STACK ──
        initSectionOverlapTransitions(scopeEl, ':scope > section');

        // ── 1. PROPORTIONAL 16:9 CINEMA HERO ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.med-hero-kicker', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42 }, 0.02)
          .fromTo(
            '.med-hero-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.036 },
            0.06
          )
          .fromTo('.med-hero-actions > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.06 }, 0.16)
          .fromTo(
            '.med-letterbox-screen',
            { clipPath: 'inset(8% 4% 8% 4% round 22px)', scale: 0.94, opacity: 0 },
            { clipPath: 'inset(0% 0% 0% 0% round 22px)', scale: 1, opacity: 1, duration: 0.65 },
            0.12
          )
          .fromTo('.med-hero-reel-tab', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.05 }, 0.3);

        const heroSec = scopeEl.querySelector('.media-cinema-hero');
        applyScrollColorShift(heroSec, {
          fromBg: '#062038',
          toBg: '#0a3e54',
          accentSelector: '.med-hero-kicker',
          fromAccent: '#7ec8f0',
          toAccent: '#f0c975',
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.media-cinema-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.med-letterbox-screen', { scale: 0.94, y: 26, ease: 'none' }, 0)
          .to('.med-hero-reel-rail', { y: 18, ease: 'none' }, 0);

        // ── 2. VIDEO SPOTLIGHT + GRID ──
        const arcSec = scopeEl.querySelector('.media-archive-stage');
        animateProgressiveHeader(arcSec);
        applyScrollColorShift(arcSec, {
          fromGradient: 'linear-gradient(180deg, #f4f9fe 0%, #eaf6f3 100%)',
          toGradient: 'linear-gradient(180deg, #e1effa 0%, #eef7f5 100%)',
          accentSelector: '.med-card-cat-label',
          fromAccent: '#097c7c',
          toAccent: '#005b94',
        });

        revealCleanups.push(applySectionReveal(arcSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 3. BROADSHEET PRESS ARCHIVE — Shrinking Center Feature & Crossing Wings ──
        const newsSec = scopeEl.querySelector('.media-news-stage');
        animateProgressiveHeader(newsSec);
        applyScrollColorShift(newsSec, {
          fromBg: '#f6f4ef',
          toBg: '#eaf3fa',
          accentSelector: '.clip-source-label',
          fromAccent: '#005b94',
          toAccent: '#097c7c',
        });
        revealCleanups.push(applySectionReveal(newsSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 4. 5-PHOTO CONTACT SHEET — Expanding Clip Aperture & Wave Tiles ──
        const galSec = scopeEl.querySelector('.media-zigzag-gallery');
        animateProgressiveHeader(galSec);
        applyScrollColorShift(galSec, {
          fromBg: '#ffffff',
          toBg: '#eef6fd',
        });
        revealCleanups.push(applySectionReveal(galSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 5. CTA FINALE ──
        const ctaSec = scopeEl.querySelector('.med-cta-ribbon');
        applyScrollColorShift(ctaSec, {
          fromGradient: 'linear-gradient(135deg, #094d7a 0%, #0a6394 55%, #0b6e80 100%)',
          toGradient: 'linear-gradient(135deg, #06395c 0%, #0a5875 55%, #0c787a 100%)',
        });
        revealCleanups.push(applySectionReveal(ctaSec, { enterFrom: 'up', stagger: 0.05 }));
      }, scopeEl);

      const timer = setTimeout(() => ScrollTrigger.refresh(), 140);
      return () => {
        clearTimeout(timer);
        revealCleanups.forEach((cleanup) => cleanup());
        revealCleanups.length = 0;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray('.med-uniform-video-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 16, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.36,
              stagger: 0.04,
              clearProps: 'transform,opacity',
              ease: 'power3.out',
            }
          );
        }
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeTab]);

  const activeArticle = NEWS_ARTICLES[newsIndex];
  const prevArticle = NEWS_ARTICLES[(newsIndex - 1 + NEWS_ARTICLES.length) % NEWS_ARTICLES.length];
  const nextArticle = NEWS_ARTICLES[(newsIndex + 1) % NEWS_ARTICLES.length];
  const activePhoto = PHOTO_GALLERY[photoIndex];
  const spotlightPreview = activeInlineVideo || filteredVideos[0] || currentHeroVideo;

  return (
    <div ref={pageRef} className="media-root">
      {/* ── 1. PROPORTIONAL 16:9 SCREENING THEATER HERO ── */}
      <section className="media-cinema-hero" aria-label="Clinical Cinema Hero">
        <SectionBackground
          variant="cine-reel"
          theme="dark"
          focalX={0.5}
          focalY={0.5}
          backdropImage={currentHeroVideo.thumbnail}
        />

        <div className="container med-z1 med-hero-shell">
          <div className="med-hero-top-bar">
            <div>
              <div className="med-hero-kicker">
                Clinical Media Archive · Medanta Heart Institute
              </div>
              <SplitHeading as="h1" className="med-hero-title" text="Cardiology Cinema & National Press" />
            </div>

            <div className="med-hero-actions">
              <button
                type="button"
                className="btn-clinical btn-clinical--light"
                onClick={() => setModalVideo(currentHeroVideo)}
              >
                Watch Screening ▶
              </button>
              <a
                href={DOCTOR.medantaMediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clinical btn-clinical--ghost-light"
              >
                Medanta Press Desk ↗
              </a>
            </div>
          </div>

          <div
            className="med-letterbox-screen"
            onClick={() => setModalVideo(currentHeroVideo)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setModalVideo(currentHeroVideo);
              }
            }}
            aria-label={`Play featured video: ${currentHeroVideo.title}`}
          >
            <ResponsiveImage
              src={currentHeroVideo.thumbnail}
              alt={currentHeroVideo.title}
              priority
              objectFit="cover"
              objectPosition="center 34%"
              sizes="(max-width: 960px) 94vw, 960px"
            />
            <div className="med-stage-vignette" aria-hidden="true" />
            <div className="med-letterbox-play" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6.5 4.5v11l9-5.5-9-5.5z" />
              </svg>
            </div>
            <div className="med-stage-overlay-meta">
              <div>
                <span className="med-stage-cat">
                  REEL 0{heroCycle.activeIndex + 1} / 0{heroVideos.length} · {currentHeroVideo.category}
                </span>
                <p className="med-stage-heading">{currentHeroVideo.title}</p>
              </div>
              <span className="med-stage-play">Play Film ▶</span>
            </div>
          </div>

          <div className="med-hero-reel-rail" role="tablist" aria-label="Featured Video Reel Switcher">
            {heroVideos.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                role="tab"
                aria-selected={heroCycle.activeIndex === idx}
                className={`med-hero-reel-tab ${heroCycle.activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => heroCycle.selectIndex(idx)}
              >
                <span className="tabular-nums">0{idx + 1}</span>
                <span className="med-reel-tab-title">{vid.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. VIDEO SPOTLIGHT DECK ── */}
      <section className="section media-archive-stage" id="videos" aria-label="Complete Video Archive">
        <SectionBackground variant="cardiac-chamber" theme="light" focalX={0.5} focalY={0.44} />

        <div className="container med-z1">
          <div className="media-stage-header">
            <div>
              <div className="section-kicker">Video Directory</div>
              <SplitHeading as="h2" className="section-heading" text="Educational Cardiology Video Library" />
            </div>

            <div className="media-filter-tabs" role="tablist" aria-label="Filter videos by category">
              {VIDEO_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`media-filter-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setActiveInlineVideo(null);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="med-main-display-stage">
            {activeInlineVideo ? (
              <div className="med-active-video-player">
                <div className="med-iframe-box">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeInlineVideo.youtubeId}?autoplay=1&rel=0`}
                    title={activeInlineVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="med-active-video-bar">
                  <div>
                    <span className="med-active-tag tabular-nums">
                      {activeInlineVideo.category} · {activeInlineVideo.duration}
                    </span>
                    <h3>{activeInlineVideo.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="btn-clinical btn-clinical--secondary"
                    onClick={() => setActiveInlineVideo(null)}
                  >
                    Close Player ✕
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="med-spotlight-banner"
                onClick={() => setActiveInlineVideo(spotlightPreview)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveInlineVideo(spotlightPreview);
                  }
                }}
              >
                <ResponsiveImage
                  src={spotlightPreview.thumbnail}
                  alt={spotlightPreview.title}
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 920px"
                />
                <div className="med-banner-scrim" aria-hidden="true" />
                <div className="med-banner-caption">
                  <span className="med-placeholder-kicker">
                    {spotlightPreview.category} · {spotlightPreview.duration}
                  </span>
                  <h3>{spotlightPreview.title}</h3>
                  <span className="med-banner-cta">Play Inline Screening ▶</span>
                </div>
              </div>
            )}
          </div>

          <div className="med-cards-deck-grid" role="list" aria-label="Video Cards">
            {filteredVideos.map((vid) => {
              const isCurrent = activeInlineVideo?.id === vid.id;
              return (
                <article
                  key={vid.id}
                  className={`med-uniform-video-card ${isCurrent ? 'is-playing' : ''}`}
                  onClick={() => setActiveInlineVideo(vid)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveInlineVideo(vid);
                    }
                  }}
                  aria-label={`Play: ${vid.title}`}
                >
                  <div className="med-card-thumb-wrap">
                    <ResponsiveImage src={vid.thumbnail} alt={vid.title} objectFit="cover" sizes="360px" />
                    <span className="med-card-dur tabular-nums">{vid.duration}</span>
                  </div>
                  <div className="med-card-body-wrap">
                    <span className="med-card-cat-label">{vid.category}</span>
                    <h4>{vid.title}</h4>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. BROADSHEET PRESS ARCHIVE ── */}
      <section className="section media-news-stage" aria-label="Newspaper and News Coverage">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container med-z1">
          <div className="news-stage-header">
            <div className="section-kicker">Press Archive</div>
            <SplitHeading as="h2" className="section-heading" text="Newspaper & National Press" />
          </div>

          <div className="news-opposing-wrapper">
            <div className="news-broadsheet-arena">
              <button
                type="button"
                className="news-wing-card news-wing-prev"
                onClick={() => handleManualNewsChange(-1)}
                aria-label={`Previous article: ${prevArticle.headline}`}
              >
                <ResponsiveImage src={prevArticle.image} alt="" objectFit="cover" sizes="180px" />
                <span>← Prev Feature</span>
              </button>

              <div className="news-opposing-stage">
                <AnimatePresence mode="wait" custom={newsDirection}>
                  <motion.div
                    key={activeArticle.id}
                    custom={newsDirection}
                    className="news-opposing-card"
                    initial={{ opacity: 0, x: newsDirection * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -newsDirection * 40 }}
                    transition={{ duration: 0.36 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(_, { offset }) => {
                      if (Math.abs(offset.x) > 60) {
                        handleManualNewsChange(offset.x > 0 ? -1 : 1);
                      }
                    }}
                    onClick={() =>
                      setLightboxPhoto({
                        src: activeArticle.image,
                        title: activeArticle.headline,
                        caption: `${activeArticle.source} · ${activeArticle.date}`,
                      })
                    }
                  >
                    <div className="news-large-image-frame">
                      <ResponsiveImage
                        src={activeArticle.image}
                        alt={activeArticle.headline}
                        objectFit="cover"
                        objectPosition="center 15%"
                        sizes="(max-width: 900px) 92vw, 720px"
                      />
                      <span className="news-zoom-badge">Enlarge Clipping ↗</span>
                    </div>

                    <div className="news-condensed-info">
                      <div className="news-meta-row">
                        <span className="clip-source-label">{activeArticle.source}</span>
                        <span>·</span>
                        <span className="clip-date-tag">{activeArticle.date}</span>
                        <span>·</span>
                        <span className="clip-topic-label">{activeArticle.tag}</span>
                        <span className="news-counter-label tabular-nums" style={{ marginLeft: 'auto' }}>
                          {newsIndex + 1} / {NEWS_ARTICLES.length}
                        </span>
                      </div>
                      <h3>{activeArticle.headline}</h3>
                      <p>{activeArticle.excerpt}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="news-wing-card news-wing-next"
                onClick={() => handleManualNewsChange(1)}
                aria-label={`Next article: ${nextArticle.headline}`}
              >
                <ResponsiveImage src={nextArticle.image} alt="" objectFit="cover" sizes="180px" />
                <span>Next Feature →</span>
              </button>
            </div>

            <div className="news-opposing-nav">
              <button type="button" className="round-nav-btn" onClick={() => handleManualNewsChange(-1)} aria-label="Previous clipping">←</button>
              <div className="news-indicator-track">
                {NEWS_ARTICLES.map((_, i) => (
                  <span
                    key={i}
                    className={`news-nav-dot ${i === newsIndex ? 'is-active' : ''}`}
                    onClick={() => {
                      setIsNewsPaused(true);
                      setNewsDirection(i > newsIndex ? 1 : -1);
                      setNewsIndex(i);
                      setTimeout(() => setIsNewsPaused(false), 9000);
                    }}
                  />
                ))}
              </div>
              <button type="button" className="round-nav-btn" onClick={() => handleManualNewsChange(1)} aria-label="Next clipping">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. 5-PHOTO CLINICAL PHOTOGRAPHY ARCHIVE ── */}
      <section className="section media-zigzag-gallery" aria-label="Clinical Photography Archive">
        <SectionBackground variant="valve-harmonics" theme="light" focalX={0.5} focalY={0.5} />

        <div className="container med-z1">
          <div className="gal-stage-header">
            <div>
              <div className="section-kicker">Photo Archive</div>
              <SplitHeading as="h2" className="section-heading" text="Curated Clinical Mosaic" />
            </div>
            <p className="section-lead">
              Select any frame below to preview or expand to full-screen resolution.
            </p>
          </div>

          <div className="photo-shared-viewport" onClick={() => setLightboxPhoto(activePhoto)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.src}
                className="photo-shared-slide"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42 }}
              >
                <ResponsiveImage
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  objectFit="cover"
                  objectPosition="center 20%"
                  sizes="(max-width: 900px) 92vw, 980px"
                />
                <div className="photo-shared-overlay">
                  <div>
                    <span className="photo-shared-cat">{activePhoto.category}</span>
                    <h3>{activePhoto.title}</h3>
                    <p>{activePhoto.caption}</p>
                  </div>
                  <span className="photo-zoom-tag">Open full resolution ↗</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="photo-contact-sheet">
            {PHOTO_GALLERY.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                className={`photo-mosaic-tile ${idx === photoIndex ? 'is-active' : ''}`}
                onClick={() => setPhotoIndex(idx)}
                aria-label={`Show photo ${idx + 1}: ${p.title}`}
              >
                <div className="photo-seq-thumb">
                  <ResponsiveImage src={p.src} alt="" objectFit="cover" objectPosition="center 20%" sizes="260px" />
                </div>
                <span className="photo-seq-label">{p.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CONSULTATION CLOSING STAGE ── */}
      <section className="section med-cta-ribbon" aria-label="Book Cardiac Consultation">
        <HeartAnimation variant="ecg" />
        <SectionBackground variant="footer-horizon" theme="dark" />
        <div className="container med-z1">
          <div className="med-cta-center">
            <span className="section-kicker section-kicker--light">Medanta – The Medicity, Gurugram</span>
            <h2>Have Questions After Watching a Procedure Guide?</h2>
            <p>Book a structured OPD evaluation or angiogram second opinion with Dr. Praveen Chandra.</p>
            <AppointmentButton variant="light" size="lg" label="Book Consultation" />
          </div>
        </div>
      </section>

      {lightboxPhoto && (
        <div
          className="gal-lightbox"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
        >
          <div className="gal-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.title} />
            <div className="gal-lightbox-info">
              <h3>{lightboxPhoto.title}</h3>
              <p>{lightboxPhoto.caption}</p>
            </div>
            <button
              type="button"
              className="gal-lightbox-close"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close image"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <VideoModal video={modalVideo} onClose={() => setModalVideo(null)} />
    </div>
  );
}
