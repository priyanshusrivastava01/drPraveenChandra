// Home.jsx – Scroll-driven cinematic cardiology experience (GSAP ScrollTrigger scrub & pinned desktop storytelling)
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import VideoModal from '../../components/media/VideoModal';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import {
  animateNumericCounters,
  animateProgressiveHeader,
  applyScrollColorShift,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
import { applySectionReveal } from '../../hooks/useSectionReveal';
import {
  DOCTOR,
  ANATOMY_HOTSPOTS,
  DEVICES_SHOWCASE,
  MEDIA_VIDEOS,
  CONTACT_INFO,
} from '../../data/doctorData';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 'padma',
    index: '01',
    label: 'Padma Shri 2016',
    caption: 'Conferred the Padma Shri by the President of India (2016)',
    image: DOCTOR.images.awardPodium,
    objectPos: 'center 22%',
  },
  {
    id: 'chairman',
    index: '02',
    label: 'Chairman, Medanta',
    caption: 'Dr. Praveen Chandra — Chairman, Interventional Cardiology',
    image: DOCTOR.images.hero,
    objectPos: 'center 14%',
  },
  {
    id: 'cathlab',
    index: '03',
    label: 'CathLab Pioneer',
    caption: 'Leading complex coronary & structural heart procedures',
    image: DOCTOR.images.cathLab,
    objectPos: 'center 26%',
  },
];

const LEGACY_MILESTONES = [
  {
    id: 'padma',
    index: '01',
    year: '2016',
    title: 'Padma Shri National Honor',
    subtitle: 'Conferred India’s fourth-highest civilian honor by the President of India for distinguished service to cardiovascular medicine.',
    image: DOCTOR.images.awardPodium,
    caption: 'Padma Shri Investiture Ceremony, Rashtrapati Bhavan',
  },
  {
    id: 'firsts',
    index: '02',
    year: 'First in India',
    title: 'TAVI & MitraClip Pioneer',
    subtitle: 'Performed India’s first non-surgical transcatheter aortic valve replacement (TAVI) and percutaneous mitral valve repair (MitraClip).',
    image: DOCTOR.images.cathLab,
    caption: 'Cardiac Catheterization Suite, Medanta',
  },
  {
    id: 'faculty',
    index: '03',
    year: '1992 – Present',
    title: '30+ Years Clinical Leadership',
    subtitle: 'Past Chairman, National Interventional Council (NIC) & invited live-case faculty across international cardiology symposia.',
    image: DOCTOR.images.speaking,
    caption: 'International Interventional Symposia',
  },
  {
    id: 'care',
    index: '04',
    year: '100+ Papers',
    title: 'Precision & Heart Team Care',
    subtitle: 'Physiology-guided angiogram evaluation, intravascular imaging, and multidisciplinary Heart Team decision-making.',
    image: DOCTOR.images.consultation,
    caption: 'Patient Consultation, Medanta – The Medicity',
  },
];

const SPOTLIGHT_VIDEOS = MEDIA_VIDEOS.slice(0, 4);

const HeroSection = memo(function HeroSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const heroCycle = useAutoCycle(HERO_SLIDES.length, 5200, { containerRef: sectionRef });
  const currentHero = HERO_SLIDES[heroCycle.activeIndex];
  const fadeDuration = prefersReduced ? 0.01 : 0.52;

  return (
    <section ref={sectionRef} className="home-hero-stage" aria-label="Introduction" {...heroCycle.pauseHandlers}>
      <div className="hero-portrait-canvas" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentHero.id}
            className="motion-crossfade-layer"
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: fadeDuration, ease: [0.16, 1, 0.3, 1] }}
          >
            <ResponsiveImage
              src={currentHero.image}
              alt={currentHero.caption}
              priority
              objectFit="cover"
              objectPosition={currentHero.objectPos}
              sizes="(max-width: 900px) 100vw, 62vw"
            />
          </motion.div>
        </AnimatePresence>
        <div className="hero-portrait-scrim" />
      </div>

      <SectionBackground
        variant="cardiac-chamber"
        theme="light"
        focalX={0.28}
        focalY={0.48}
        showEcgTrace
      />

      <div className="container home-z1 hero-monograph-inner">
        <div className="hero-editorial-content">
          <div className="hero-editorial-kicker">
            {DOCTOR.award} · {DOCTOR.hospital}
          </div>

          <SplitHeading
            as="h1"
            className="hero-editorial-title"
            text={DOCTOR.name}
          />

          <p className="hero-editorial-subtitle">
            {DOCTOR.title}
          </p>

          <p className="hero-editorial-lead">
            {DOCTOR.bio}
          </p>

          <div className="hero-editorial-actions">
            <AppointmentButton variant="primary" size="lg" label="Book Appointment" />
            <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
              Explore Procedures →
            </Link>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <dl className="hero-editorial-ledger">
            <div className="hero-ledger-cell">
              <dt className="hero-ledger-val tabular-nums">30+</dt>
              <dd className="hero-ledger-lbl">Years Clinical Leadership</dd>
            </div>
            <div className="hero-ledger-cell">
              <dt className="hero-ledger-val tabular-nums">100+</dt>
              <dd className="hero-ledger-lbl">Scientific Papers</dd>
            </div>
            <div className="hero-ledger-cell">
              <dt className="hero-ledger-val tabular-nums">1st in India</dt>
              <dd className="hero-ledger-lbl">TAVI &amp; MitraClip Pioneer</dd>
            </div>
          </dl>

          <div className="hero-scene-controls">
            <div className="hero-slide-switcher" role="tablist" aria-label="Featured portraits">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = heroCycle.activeIndex === idx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hero-index-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => heroCycle.selectIndex(idx)}
                  >
                    <span className="tabular-nums">{slide.index}</span>
                    <span className="hero-index-label">{slide.label}</span>
                  </button>
                );
              })}
            </div>
            <a href="#anatomy" className="hero-scroll-cue" aria-label="Scroll to Cardiac Atlas">
              <span className="hero-scroll-line" aria-hidden="true">
                <span className="hero-scroll-dot" />
              </span>
              <span>Scroll</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

const AnatomySection = memo(function AnatomySection({ activeIndex, onSelectIndex, stRef }) {
  const prefersReduced = useReducedMotion();
  const currentHotspot = ANATOMY_HOTSPOTS[activeIndex];
  const fadeDuration = prefersReduced ? 0.01 : 0.36;

  const handleSelect = (idx) => {
    const st = stRef.current;
    if (st && window.innerWidth >= 1024 && !prefersReduced) {
      const targetProgress = (idx + 0.35) / ANATOMY_HOTSPOTS.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      onSelectIndex(idx);
    }
  };

  return (
    <section className="section home-anatomy-stage" id="anatomy" aria-label="Interactive Cardiac Anatomy">
      <SectionBackground variant="valve-harmonics" theme="dark" focalX={0.5} focalY={0.52} />

      <div className="container home-z1">
        <div className="anatomy-editorial-header">
          <div>
            <div className="section-kicker section-kicker--light">Scroll-Driven Cardiac Atlas</div>
            <SplitHeading
              as="h2"
              className="section-heading section-heading--light"
              text="Target Zone & Catheter Therapy"
            />
          </div>
          <div className="anat-scroll-meter">
            <span className="anat-meter-label tabular-nums">
              ZONE {currentHotspot.index} / 0{ANATOMY_HOTSPOTS.length}
            </span>
            <div className="anat-meter-track">
              <div className="anat-meter-fill" />
            </div>
          </div>
        </div>

        <div className="anatomy-immersive-stage">
          {/* Left: Sequential Zone Index + Active Clinical Dossier */}
          <div className="anatomy-dossier-col" data-no-reveal>
            <nav className="anatomy-zone-index" aria-label="Cardiac zones">
              {ANATOMY_HOTSPOTS.map((spot, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`anat-index-link ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelect(idx)}
                    aria-pressed={isActive}
                  >
                    <span className="anat-index-num tabular-nums">{spot.index}</span>
                    <span className="anat-index-name">{spot.zone}</span>
                  </button>
                );
              })}
            </nav>

            <div className="anatomy-dossier-copy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHotspot.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.26 }}
                >
                  <div className="anat-zone-kicker">
                    <span className="tabular-nums">{currentHotspot.index}</span>
                    <span>·</span>
                    <span className="anat-milestone-gold">{currentHotspot.milestone}</span>
                  </div>
                  <h3 className="anat-proc-title">{currentHotspot.procedure}</h3>
                  <p className="anat-proc-summary">{currentHotspot.summary}</p>
                  <p className="anat-proc-device">
                    <span>System:</span> {currentHotspot.device}
                  </p>
                  <Link to={`/treatments#${currentHotspot.id}`} className="btn-clinical btn-clinical--light">
                    Inspect {currentHotspot.procedure.split(' ')[0]} →
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Scaling & Rotating Heart Atlas + Layered Procedure Orbiters */}
          <div className="anatomy-centerpiece-wrap" data-no-reveal>
            <div className="anatomy-halo-ring" aria-hidden="true" />

            {/* Floating layered medical procedure visuals assembling around the heart on scroll */}
            {ANATOMY_HOTSPOTS.map((spot, idx) => (
              <div
                key={`orbit-${spot.id}`}
                className={`anat-orbit-layer anat-orbit-layer--${idx} ${activeIndex === idx ? 'is-active' : ''}`}
                aria-hidden="true"
              >
                <ResponsiveImage
                  src={spot.image}
                  alt=""
                  objectFit="cover"
                  sizes="140px"
                />
                <span className="anat-orbit-tag tabular-nums">{spot.index}</span>
              </div>
            ))}

            <div className="anatomy-centerpiece">
              <div className="anatomy-image-holder">
                <ResponsiveImage
                  src={DOCTOR.illustrations.anatomy}
                  alt="Human cardiac anatomy illustration showing valves and coronary arteries"
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 460px"
                />
                <svg className="anat-connector-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <line
                    x1={currentHotspot.coords.x}
                    y1={currentHotspot.coords.y}
                    x2="96"
                    y2={currentHotspot.coords.y}
                    className="anat-connector-line"
                  />
                  <circle
                    cx={currentHotspot.coords.x}
                    cy={currentHotspot.coords.y}
                    r="2"
                    className="anat-connector-node"
                  />
                </svg>
                {ANATOMY_HOTSPOTS.map((spot, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      className={`anat-pin-btn ${isActive ? 'is-active' : ''}`}
                      style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                      onClick={() => handleSelect(idx)}
                      aria-label={`Select ${spot.zone}: ${spot.procedure}`}
                      aria-pressed={isActive}
                    >
                      <span className="tabular-nums">{spot.index}</span>
                      {isActive && <span className="anat-pin-ripple" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Unboxed Active Procedure Visual Plate */}
          <div className="anatomy-procedure-plate" data-no-reveal>
            <div className="anat-matched-visual">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentHotspot.id}
                  className="motion-crossfade-layer"
                  initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: fadeDuration, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ResponsiveImage
                    src={currentHotspot.image}
                    alt={`${currentHotspot.procedure} illustration`}
                    objectFit="cover"
                    sizes="(max-width: 900px) 92vw, 380px"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="anat-plate-meta">
              <span className="tabular-nums">{currentHotspot.index} / 04</span>
              <span>{currentHotspot.zone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const DevicesSection = memo(function DevicesSection({ activeIndex, onSelectIndex, stRef }) {
  const prefersReduced = useReducedMotion();
  const currentDevice = DEVICES_SHOWCASE[activeIndex];
  const nextDevice = DEVICES_SHOWCASE[(activeIndex + 1) % DEVICES_SHOWCASE.length];

  const handleSelect = (idx) => {
    const normalized = ((idx % DEVICES_SHOWCASE.length) + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length;
    const st = stRef.current;
    if (st && window.innerWidth >= 1024 && !prefersReduced) {
      const targetProgress = (normalized + 0.35) / DEVICES_SHOWCASE.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      onSelectIndex(normalized);
    }
  };

  return (
    <section className="section home-devices-stage" aria-label="Medical Devices Showcase">
      <div className="devices-mint-band" aria-hidden="true" />
      <SectionBackground variant="vascular-flow" theme="light" />

      <div className="container home-z1">
        <div className="stage-header-row dev-wide-header">
          <div>
            <div className="section-kicker">Pioneering Technologies · 0{activeIndex + 1} / 0{DEVICES_SHOWCASE.length}</div>
            <SplitHeading as="h2" className="section-heading" text="Devices & Catheter Breakthroughs" />
          </div>
          <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
            All 7 Procedures →
          </Link>
        </div>

        <div className="dev-story-container">
          {/* Minimal Scroll-Synced Progress Rail */}
          <div className="dev-scroll-rail" role="tablist" aria-label="Technology sequence">
            <div className="dev-rail-progress" />
            {DEVICES_SHOWCASE.map((dev, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={dev.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dev-chapter-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelect(idx)}
                >
                  <span className="dev-chapter-num tabular-nums">0{idx + 1}</span>
                  <span className="dev-chapter-label">{dev.name.split('(')[0].trim()}</span>
                </button>
              );
            })}
          </div>

          <div className="dev-cinematic-stage" data-no-reveal>
            {/* Layered Scroll-Driven Device Visual Stack */}
            <div className="dev-monument-visual">
              {DEVICES_SHOWCASE.map((dev, idx) => (
                <div
                  key={dev.id}
                  className={`dev-slide-layer dev-slide-layer--${idx} ${activeIndex === idx ? 'is-active' : ''}`}
                >
                  <ResponsiveImage
                    src={dev.image}
                    alt={dev.name}
                    objectFit="cover"
                    sizes="(max-width: 900px) 100vw, 860px"
                  />
                </div>
              ))}
              <div className="dev-visual-scrim" aria-hidden="true" />
              <span className="dev-watermark-num tabular-nums" aria-hidden="true">
                0{activeIndex + 1}
              </span>
            </div>

            <div className="dev-editorial-narrative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDevice.id}
                  className="dev-narrative-inner"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.26 }}
                >
                  <span className="device-tag-mono">{currentDevice.tag}</span>
                  <h3>{currentDevice.name}</h3>
                  <p className="dev-spec-mechanism">{currentDevice.mechanism}</p>
                  <p className="dev-spec-benefit">
                    <strong>Clinical Benefit:</strong> {currentDevice.benefit}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="dev-narrative-controls">
                <div className="device-arrow-pair">
                  <button type="button" onClick={() => handleSelect(activeIndex - 1)} aria-label="Previous device" className="round-nav-btn">←</button>
                  <button type="button" onClick={() => handleSelect(activeIndex + 1)} aria-label="Next device" className="round-nav-btn">→</button>
                </div>
                <button
                  type="button"
                  className="dev-next-inline"
                  onClick={() => handleSelect(activeIndex + 1)}
                  aria-label={`View next device: ${nextDevice.name}`}
                >
                  Next: {nextDevice.name.split('(')[0].trim()} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const LegacySection = memo(function LegacySection({ activeIndex, onSelectIndex, stRef }) {
  const prefersReduced = useReducedMotion();
  const currentLegacy = LEGACY_MILESTONES[activeIndex];

  const handleSelect = (idx) => {
    const st = stRef?.current;
    if (st && window.innerWidth >= 1024 && !prefersReduced) {
      const targetProgress = (idx + 0.35) / LEGACY_MILESTONES.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      onSelectIndex(idx);
    }
  };

  return (
    <section className="section home-legacy-stage" aria-label="National Honors and Heritage">
      {/* Subtle pale-blue & teal medical circular rings + ECG rhythm backdrop */}
      <div className="legacy-medical-backdrop" aria-hidden="true">
        <svg className="legacy-medical-rings" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="160" stroke="rgba(0, 91, 148, 0.08)" strokeWidth="1" />
          <circle cx="300" cy="300" r="225" stroke="rgba(9, 124, 124, 0.09)" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="300" cy="300" r="285" stroke="rgba(0, 91, 148, 0.06)" strokeWidth="1" />
        </svg>
        <svg className="legacy-ecg-svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            className="legacy-ecg-trace"
            d="M0,64 L240,64 L262,52 L278,64 L320,64 L334,84 L352,22 L372,98 L390,56 L406,64 L760,64 L782,52 L798,64 L840,64 L854,84 L872,22 L892,98 L910,56 L926,64 L1200,64"
            fill="none"
            stroke="rgba(9, 124, 124, 0.18)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="container home-z1">
        <div className="stage-header-row leg-section-header">
          <div>
            <div className="section-kicker">National Honor &amp; Heritage · {currentLegacy.index} / 0{LEGACY_MILESTONES.length}</div>
            <SplitHeading
              as="h2"
              className="section-heading"
              text="Three Decades of Pioneering Firsts"
            />
          </div>
          <Link to="/about" className="btn-clinical btn-clinical--primary">
            Full Biography &amp; Qualifications →
          </Link>
        </div>

        <div className="legacy-documentary-grid" data-no-reveal>
          {/* Connected Vertical Documentary Timeline */}
          <nav className="legacy-doc-rail" aria-label="Career milestones">
            <div className="legacy-rail-track" aria-hidden="true">
              <div className="legacy-rail-line-fill" />
            </div>
            {LEGACY_MILESTONES.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`legacy-doc-node ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                >
                  <span className="legacy-doc-dot" aria-hidden="true" />
                  <span className="legacy-doc-year tabular-nums">{item.year}</span>
                  <span className="legacy-doc-label">{item.title}</span>
                </button>
              );
            })}
          </nav>

          {/* Connected Cinematic Visual & Editorial Composition */}
          <div className="legacy-doc-stage">
            <div className="legacy-doc-media">
              {LEGACY_MILESTONES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`legacy-media-layer ${activeIndex === idx ? 'is-active' : ''}`}
                >
                  <ResponsiveImage
                    src={item.image}
                    alt={item.caption}
                    objectFit="cover"
                    objectPosition="center 22%"
                    sizes="(max-width: 900px) 96vw, 760px"
                  />
                </div>
              ))}
              <div className="legacy-media-scrim" aria-hidden="true" />
            </div>

            <div className="legacy-doc-copy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentLegacy.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.28 }}
                >
                  <div className="legacy-copy-meta">
                    <span className="tabular-nums">{currentLegacy.index}</span>
                    <span>·</span>
                    <span>{currentLegacy.year}</span>
                  </div>
                  <h3 className="legacy-story-heading">{currentLegacy.title}</h3>
                  <p className="legacy-story-desc">{currentLegacy.subtitle}</p>
                  <p className="legacy-story-caption">{currentLegacy.caption}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const CinemaSection = memo(function CinemaSection({ activeIndex, onSelectIndex, onOpenVideo }) {
  const prefersReduced = useReducedMotion();
  const currentVideo = SPOTLIGHT_VIDEOS[activeIndex];
  const fadeDuration = prefersReduced ? 0.01 : 0.4;

  return (
    <section className="section home-cinema-stage" aria-label="Featured Videos">
      <SectionBackground
        variant="cine-reel"
        theme="light"
        focalX={0.28}
        focalY={0.48}
      />

      <div className="container home-z1">
        <div className="stage-header-row cin-section-header">
          <div>
            <div className="section-kicker">Documentary &amp; Archive</div>
            <SplitHeading
              as="h2"
              className="section-heading"
              text="Clinical Explainers & Patient Stories"
            />
          </div>
          <Link to="/media" className="btn-clinical btn-clinical--secondary">
            View All 10 Videos →
          </Link>
        </div>

        {/* Asymmetrical Featured Film Composition */}
        <div className="cinema-asymmetric-feature" data-no-reveal>
          <div
            className="cinema-feature-frame"
            onClick={() => onOpenVideo(currentVideo)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenVideo(currentVideo);
              }
            }}
            aria-label={`Play video: ${currentVideo.title}`}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={currentVideo.id}
                className="motion-crossfade-layer"
                initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: fadeDuration, ease: [0.16, 1, 0.3, 1] }}
              >
                <ResponsiveImage
                  src={currentVideo.thumbnail}
                  alt={currentVideo.title}
                  objectFit="cover"
                  sizes="(max-width: 960px) 100vw, 720px"
                />
              </motion.div>
            </AnimatePresence>
            <div className="cinema-frame-vignette" aria-hidden="true" />
            <div className="cinema-play-pill" aria-hidden="true">
              <span className="cinema-play-icon">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M6.5 4.5v11l9-5.5-9-5.5z" />
                </svg>
              </span>
              <span className="cinema-play-label">Play Film</span>
            </div>
          </div>

          <div className="cinema-editorial-dossier">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentVideo.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.26 }}
              >
                <div className="cinema-dossier-kicker">
                  <span className="cinema-featured-tag">Featured Film</span>
                  <span aria-hidden="true">·</span>
                  <span className="cinema-cat-text">{currentVideo.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{currentVideo.duration}</span>
                </div>
                <h3 className="cinema-dossier-title">{currentVideo.title}</h3>
                <p className="cinema-dossier-desc">{currentVideo.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="cinema-links-group">
              <button
                type="button"
                className="btn-clinical btn-clinical--primary"
                onClick={() => onOpenVideo(currentVideo)}
              >
                Watch Video
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${currentVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clinical btn-clinical--secondary"
              >
                YouTube ↗
              </a>
            </div>
          </div>
        </div>

        {/* Compact Horizontal Editorial Playlist */}
        <div className="cinema-playlist-strip" role="tablist" aria-label="Spotlight videos" data-no-reveal>
          {SPOTLIGHT_VIDEOS.map((vid, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={vid.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cinema-playlist-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectIndex(idx)}
              >
                <div className="cinema-pl-thumb">
                  <ResponsiveImage src={vid.thumbnail} alt={vid.title} objectFit="cover" sizes="140px" />
                  <span className="cinema-pl-dur tabular-nums">{vid.duration}</span>
                </div>
                <div className="cinema-pl-meta">
                  <span className="cinema-pl-idx tabular-nums">0{idx + 1} · {vid.category}</span>
                  <span className="cinema-pl-title">{vid.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});

const ConsultSection = memo(function ConsultSection() {
  return (
    <section className="home-consult-ribbon" aria-label="Book Appointment">
      <HeartAnimation variant="ecg" />

      <div className="container home-z1">
        <div className="consult-ribbon-center">
          <span className="section-kicker section-kicker--light">Medanta – The Medicity · Gurugram</span>
          <h2>Consult Dr. Praveen Chandra at Medanta</h2>
          <p className="tabular-nums">
            Sector 38, Gurugram · <a href={`tel:${CONTACT_INFO.phones[0]}`}>{CONTACT_INFO.phones[0]}</a> · <a href={`tel:${CONTACT_INFO.phones[1]}`}>{CONTACT_INFO.phones[1]}</a> · Emergency 1068
          </p>
          <div className="consult-ribbon-actions">
            <AppointmentButton variant="white" size="lg" label="Book Appointment" />
            <Link to="/contact" className="btn-clinical btn-clinical--light">
              Map &amp; OPD Checklist
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

export default function Home() {
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [anatomyIndex, setAnatomyIndex] = useState(0);
  const [deviceIndex, setDeviceIndex] = useState(0);
  const [legacyIndex, setLegacyIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);

  const homeRef = useRef(null);
  const anatomyStRef = useRef(null);
  const devicesStRef = useRef(null);
  const legacyStRef = useRef(null);
  const manualVideoLockRef = useRef(false);

  const handleOpenVideo = useCallback((video) => {
    setActiveVideoModal(video);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveVideoModal(null);
  }, []);

  const handleManualVideoSelect = useCallback((idx) => {
    manualVideoLockRef.current = true;
    setVideoIndex(idx);
  }, []);

  useEffect(() => {
    const scopeEl = homeRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    const revealCleanups = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;

        // ── 1. HERO ENTRANCE & SCRUBBED TRANSITION OUT ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.hero-editorial-kicker', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.02)
          .fromTo(
            '.hero-editorial-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.05 },
            0.06
          )
          .fromTo('.hero-editorial-subtitle', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.16)
          .fromTo('.hero-editorial-lead', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.22)
          .fromTo('.hero-editorial-actions > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, 0.26)
          .fromTo(
            '.hero-portrait-canvas',
            isDesktop ? { scale: 1.06, opacity: 0.2 } : { opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.78 },
            0.08
          )
          .fromTo('.hero-ledger-cell', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.34);

        if (isDesktop) {
          gsap.to('.hero-portrait-canvas', {
            y: 70,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.home-hero-stage',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          });
          gsap.to('.hero-editorial-content', {
            y: -44,
            opacity: 0.18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.home-hero-stage',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          });
        }

        animateNumericCounters('.hero-ledger-val', {
          trigger: '.hero-editorial-ledger',
          start: 'top 95%',
          delay: 0.34,
        });

        // ── 2. HEART ATLAS — SCROLL-DRIVEN SIGNATURE SEQUENCE ──
        const anatSec = scopeEl.querySelector('.home-anatomy-stage');
        animateProgressiveHeader(anatSec);
        applyScrollColorShift(anatSec, {
          fromGradient: 'linear-gradient(135deg, #04182a 0%, #083e66 55%, #0a6073 100%)',
          toGradient: 'linear-gradient(135deg, #052642 0%, #095278 55%, #0c787a 100%)',
          accentSelector: '.anat-milestone-gold, .section-kicker--light',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });

        if (isDesktop && anatSec) {
          const anatTl = gsap.timeline({
            scrollTrigger: {
              trigger: anatSec,
              start: 'top top',
              end: '+=2400',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                anatomyStRef.current = self;
                const nextIdx = Math.min(
                  ANATOMY_HOTSPOTS.length - 1,
                  Math.floor(self.progress * ANATOMY_HOTSPOTS.length)
                );
                setAnatomyIndex((prev) => (prev === nextIdx ? prev : nextIdx));
              },
            },
          });

          anatomyStRef.current = anatTl.scrollTrigger;

          anatTl
            .fromTo('.anatomy-centerpiece', { scale: 0.78, y: 40, rotation: -5 }, { scale: 1.06, y: 0, rotation: 2, duration: 1, ease: 'none' }, 0)
            .fromTo('.anat-meter-fill', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)
            .fromTo('.anat-orbit-layer--0', { x: -70, y: -50, opacity: 0, scale: 0.75, rotation: -8 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: -3, duration: 0.28 }, 0.04)
            .fromTo('.anat-orbit-layer--1', { x: 70, y: -45, opacity: 0, scale: 0.75, rotation: 8 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: 3, duration: 0.28 }, 0.25)
            .fromTo('.anat-orbit-layer--2', { x: -65, y: 55, opacity: 0, scale: 0.75, rotation: 6 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: 2, duration: 0.28 }, 0.5)
            .fromTo('.anat-orbit-layer--3', { x: 65, y: 55, opacity: 0, scale: 0.75, rotation: -6 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: -2, duration: 0.28 }, 0.74);
        } else {
          anatomyStRef.current = null;
        }

        // ── 3. MEDICAL TECHNOLOGY — PINNED 5-STAGE STORY SEQUENCE ──
        const devSec = scopeEl.querySelector('.home-devices-stage');
        animateProgressiveHeader(devSec);
        applyScrollColorShift(devSec?.querySelector('.devices-mint-band'), {
          fromGradient: 'linear-gradient(168deg, #ffffff 0%, #eef6f4 52%, #f4f9fe 100%)',
          toGradient: 'linear-gradient(168deg, #f3f9fe 0%, #e1f0fa 52%, #eaf6f3 100%)',
        });

        if (isDesktop && devSec) {
          const devTl = gsap.timeline({
            scrollTrigger: {
              trigger: devSec,
              start: 'top top',
              end: '+=2800',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                devicesStRef.current = self;
                const nextIdx = Math.min(
                  DEVICES_SHOWCASE.length - 1,
                  Math.floor(self.progress * DEVICES_SHOWCASE.length)
                );
                setDeviceIndex((prev) => (prev === nextIdx ? prev : nextIdx));
              },
            },
          });

          devicesStRef.current = devTl.scrollTrigger;

          devTl
            .fromTo('.dev-rail-progress', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)
            .fromTo('.dev-monument-visual', { scale: 0.94, y: 24 }, { scale: 1.02, y: -12, duration: 1, ease: 'none' }, 0);
        } else {
          devicesStRef.current = null;
        }

        // ── 4. ACHIEVEMENTS — PINNED DOCUMENTARY SEQUENCE ──
        const legSec = scopeEl.querySelector('.home-legacy-stage');
        animateProgressiveHeader(legSec);

        if (isDesktop && legSec) {
          const legEcg = legSec.querySelector('.legacy-ecg-trace');
          const legEcgLen = legEcg?.getTotalLength?.() || 1200;
          if (legEcg) {
            legEcg.style.strokeDasharray = `${legEcgLen}`;
            legEcg.style.strokeDashoffset = `${legEcgLen}`;
          }

          const legTl = gsap.timeline({
            scrollTrigger: {
              trigger: legSec,
              start: 'top top',
              end: '+=2200',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                legacyStRef.current = self;
                const nextIdx = Math.min(
                  LEGACY_MILESTONES.length - 1,
                  Math.floor(self.progress * LEGACY_MILESTONES.length)
                );
                setLegacyIndex((prev) => (prev === nextIdx ? prev : nextIdx));
              },
            },
          });

          legacyStRef.current = legTl.scrollTrigger;

          legTl
            .fromTo('.legacy-rail-line-fill', { scaleY: 0 }, { scaleY: 1, duration: 1, ease: 'none' }, 0)
            .fromTo('.legacy-medical-rings', { rotation: -8, scale: 0.96 }, { rotation: 10, scale: 1.04, duration: 1, ease: 'none' }, 0)
            .fromTo('.legacy-doc-media', { y: 18, scale: 0.97 }, { y: -10, scale: 1.02, duration: 1, ease: 'none' }, 0);

          if (legEcg) {
            legTl.to(legEcg, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0);
          }
        } else {
          legacyStRef.current = null;
        }

        // ── 5. VIDEO EXPERIENCE — EDITORIAL MASK REVEAL & STAGGERED PLAYLIST ──
        const cinSec = scopeEl.querySelector('.home-cinema-stage');
        animateProgressiveHeader(cinSec);

        if (cinSec) {
          gsap.fromTo(
            '.cinema-feature-frame',
            { clipPath: 'inset(6% 4% 6% 4%)', scale: 0.95 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: cinSec,
                start: 'top 84%',
                end: 'top 24%',
                scrub: 0.55,
              },
            }
          );

          gsap.fromTo(
            '.cinema-playlist-item',
            { y: 20, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.cinema-playlist-strip',
                start: 'top 88%',
                end: 'bottom 20%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );
        }

        // ── 6. CONSULTATION RIBBON ──
        const ctaSec = scopeEl.querySelector('.home-consult-ribbon');
        applyScrollColorShift(ctaSec, {
          fromGradient: 'linear-gradient(135deg, #085a68 0%, #073d5e 100%)',
          toGradient: 'linear-gradient(135deg, #063959 0%, #09636e 100%)',
          accentSelector: '.section-kicker--light',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });
        revealCleanups.push(applySectionReveal(ctaSec, { enterFrom: 'up', stagger: 0.05 }));

        // ── 7. SECTION OVERLAP CURTAIN STACK (created after pinned triggers for accurate order) ──
        initSectionOverlapTransitions(scopeEl, ':scope > section');
      }, scopeEl);

      const timer = setTimeout(() => ScrollTrigger.refresh(), 160);
      return () => {
        clearTimeout(timer);
        revealCleanups.forEach((cleanup) => cleanup());
        revealCleanups.length = 0;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={homeRef} className="home-root">
      <HeroSection />
      <AnatomySection activeIndex={anatomyIndex} onSelectIndex={setAnatomyIndex} stRef={anatomyStRef} />
      <DevicesSection activeIndex={deviceIndex} onSelectIndex={setDeviceIndex} stRef={devicesStRef} />
      <LegacySection activeIndex={legacyIndex} onSelectIndex={setLegacyIndex} stRef={legacyStRef} />
      <CinemaSection activeIndex={videoIndex} onSelectIndex={handleManualVideoSelect} onOpenVideo={handleOpenVideo} />
      <ConsultSection />
      <VideoModal video={activeVideoModal} onClose={handleCloseVideo} />
    </div>
  );
}
