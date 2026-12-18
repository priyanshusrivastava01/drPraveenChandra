// Home.jsx – Scroll-driven cinematic cardiology experience (GSAP ScrollTrigger scrub & pinned desktop storytelling)
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import VideoModal from '../../components/media/VideoModal';
import SplitHeading from '../../components/motion/SplitHeading';
import StickyDeviceStack from '../../components/motion/StickyDeviceStack';
import CardiacPulseAmbient from '../../components/motion/CardiacPulseAmbient';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import { useAutoCycle } from '../../hooks/useAutoCycle';
import {
  animateNumericCounters,
  animateProgressiveHeader,
  applyScrollColorShift,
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

const SPOTLIGHT_VIDEOS = MEDIA_VIDEOS.slice(0, 6);

const HeroSection = memo(function HeroSection() {
  const journeyRef = useRef(null);
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [scanOpen, setScanOpen] = useState(false);
  const [scrollPhase, setScrollPhase] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const heroCycle = useAutoCycle(HERO_SLIDES.length, 5200, { containerRef: journeyRef });
  const currentHero = HERO_SLIDES[heroCycle.activeIndex];
  const fadeDuration = prefersReduced ? 0.01 : 0.52;

  // VantaRift-style pinned multi-plane scroll journey (210svh on desktop)
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
      setScrollPhase((prev) => (prev === next ? prev : next));
    });
  }, [scrollYProgress]);

  const motionFactor = prefersReduced ? 0 : isMobile ? 0.25 : 1;

  // Multi-plane parallax & orbital depth transforms
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 38 * motionFactor]);
  const orbitScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.06, 1.15]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 1.06, 1.1]);
  const portraitWidth = useTransform(scrollYProgress, [0, 0.45, 0.8, 1], ['48%', '54%', '84%', '100%']);
  const copyPanelX = useTransform(scrollYProgress, [0, 0.5, 0.82, 1], ['0%', '-8%', '-56%', '-100%']);
  const copyY = useTransform(scrollYProgress, [0, 0.65, 1], [0, -32 * motionFactor, -72 * motionFactor]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.42, 0.74, 0.94], [1, 1, 0.32, 0]);
  const storyOpacity = useTransform(scrollYProgress, [0.28, 0.48, 0.76, 0.94], [0, 1, 1, 0]);
  const storyY = useTransform(scrollYProgress, [0.28, 0.5, 0.94], [42, 0, -36]);
  const ecgDrawLength = useTransform(scrollYProgress, [0, 0.85], [0.16, 1]);
  const exitVeilOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 0.82]);

  // Ambient starfield / clinical telemetry particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let w = 0;
    let h = 0;
    const particles = Array.from({ length: 56 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.35,
      vx: (Math.random() - 0.5) * 0.00016,
      vy: (Math.random() - 0.5) * 0.00014,
      a: Math.random() * 0.5 + 0.14,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.floor(rect.width));
      h = canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(156, 217, 220, ${p.a})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  const handlePointerMove = (e) => {
    if (prefersReduced || !journeyRef.current) return;
    const rect = journeyRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    journeyRef.current.style.setProperty('--pointer-x', `${(-nx * 20).toFixed(1)}px`);
    journeyRef.current.style.setProperty('--pointer-y', `${(-ny * 14).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    if (!journeyRef.current) return;
    journeyRef.current.style.setProperty('--pointer-x', '0px');
    journeyRef.current.style.setProperty('--pointer-y', '0px');
  };

  const phaseLabels = ['RECOGNITION', 'LEADERSHIP', 'INNOVATION'];

  return (
    <div
      ref={journeyRef}
      className="hero-journey-shell"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...heroCycle.pauseHandlers}
    >
      <section className="home-hero-stage" aria-label="Introduction">
        {/* Layer 1: Deep Orbital Halo & Starfield */}
        <canvas ref={canvasRef} className="hero-stars-canvas" aria-hidden="true" />
        <motion.div
          className="hero-orbital-rings"
          aria-hidden="true"
          style={prefersReduced ? undefined : { rotate: orbitRotate, scale: orbitScale }}
        >
          <span className="hero-ring hero-ring--outer" />
          <span className="hero-ring hero-ring--inner" />
          <span className="hero-corona-glow" />
        </motion.div>

        {/* Layer 2: Framed Floating Portrait Vessel (VantaRift ship/planet plane) */}
        <motion.div
          className="hero-portrait-vessel"
          aria-hidden="true"
          style={prefersReduced || isMobile ? undefined : { scale: portraitScale, width: portraitWidth }}
        >
          <div className="hero-vessel-frame">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentHero.id}
                className="motion-crossfade-layer hero-parallax-plane"
                initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.05 }}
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
                  sizes="(max-width: 900px) 94vw, 54vw"
                />
              </motion.div>
            </AnimatePresence>
            <div className="hero-vessel-vignette" />
            <div className="hero-vessel-hud">
              <span className="tabular-nums">{currentHero.index}</span>
              <span>{currentHero.label}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-immersive-line"
          aria-hidden="true"
          style={prefersReduced || isMobile ? undefined : { opacity: storyOpacity, y: storyY }}
        >
          <span>Three decades of innovation</span>
          <h2>A legacy of<br />life-saving firsts.</h2>
        </motion.div>

        {/* Layer 3: Scroll-Progress ECG Pathway SVG */}
        <svg
          className="hero-ecg-scroll-svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroEcgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(156, 217, 220, 0.14)" />
              <stop offset="50%" stopColor="rgba(240, 201, 117, 0.65)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.55)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 0 190 L 210 190 L 245 162 L 274 190 L 328 190 L 354 224 L 386 68 L 418 268 L 444 190 L 540 190 C 570 158 608 158 634 190 L 820 190 L 852 164 L 880 190 L 932 190 L 958 222 L 990 72 L 1022 264 L 1048 190 L 1440 190"
            stroke="url(#heroEcgGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: prefersReduced ? 1 : ecgDrawLength }}
          />
        </svg>

        {/* Layer 4: Interactive Hotspot & Dossier Panel */}
        <button
          type="button"
          className="hero-hotspot-btn"
          aria-controls="hero-dossier-scan"
          aria-expanded={scanOpen}
          aria-label="Inspect Dr. Praveen Chandra clinical profile"
          onClick={() => setScanOpen((prev) => !prev)}
        >
          <span className="hero-hotspot-core" aria-hidden="true">+</span>
          <span className="hero-hotspot-label">Clinical Dossier</span>
        </button>

        {scanOpen && (
          <aside className="hero-scan-panel" id="hero-dossier-scan" aria-label="Clinical dossier">
            <button
              type="button"
              className="hero-scan-close"
              aria-label="Close clinical dossier"
              onClick={() => setScanOpen(false)}
            >
              ×
            </button>
            <p className="hero-scan-eyebrow">Credential Scan / 001</p>
            <h2>{DOCTOR.name}</h2>
            <p className="hero-scan-copy">{DOCTOR.title}</p>
            <dl>
              <div>
                <dt>National Honor</dt>
                <dd>Padma Shri (2016)</dd>
              </div>
              <div>
                <dt>Institution</dt>
                <dd>{DOCTOR.hospital}</dd>
              </div>
              <div>
                <dt>Pioneered</dt>
                <dd>TAVI &amp; MitraClip in India</dd>
              </div>
            </dl>
            <a href="#anatomy" className="hero-scan-link" onClick={() => setScanOpen(false)}>
              Explore Cardiac Atlas <span>↗</span>
            </a>
          </aside>
        )}

        {/* Layer 5: Right-Edge Vertical Chapter Index */}
        <aside className="hero-vanta-index" aria-label="Explore sections">
          <a className="active" href="#anatomy"><span>01</span> Cardiac Atlas</a>
          <a href="#devices"><span>02</span> Technologies</a>
          <a href="#legacy"><span>03</span> Legacy</a>
          <a href="#media-showcase"><span>04</span> Media</a>
        </aside>

        {/* Layer 6: Upper-Left Editorial Copy & Bottom HUD */}
        <motion.div
          className="container home-z1 hero-monograph-inner"
          style={prefersReduced || isMobile ? undefined : { x: copyPanelX, opacity: copyOpacity }}
        >
          <motion.div
            className="hero-editorial-content"
            style={prefersReduced || isMobile ? undefined : { y: copyY }}
          >
            <div className="hero-editorial-kicker">
              <span className="hero-kicker-line" aria-hidden="true" />
              <span>{DOCTOR.award} · {DOCTOR.hospital}</span>
              <span className="hero-kicker-line hero-kicker-line--long" aria-hidden="true" />
            </div>

            <SplitHeading
              as="h1"
              className="hero-editorial-title"
              text={DOCTOR.name}
            />

            <p className="hero-editorial-subtitle">{DOCTOR.title}</p>
            <p className="hero-editorial-lead">{DOCTOR.bio}</p>

            <div className="hero-editorial-actions">
              <AppointmentButton variant="primary" size="lg" label="Book Appointment" />
              <Link to="/treatments" className="btn-clinical hero-vanta-outline">
                Explore Procedures <span>→</span>
              </Link>
            </div>
          </motion.div>

          <div className="hero-bottom-bar">
            <div className="hero-bottom-left">
              <div className="hero-coordinates" aria-hidden="true">
                <span className="hero-crosshair" />
                <p>
                  Medanta · Gurugram
                  <br />
                  <span>28.4395° N &nbsp; 77.0408° E</span>
                </p>
              </div>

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
            </div>

            <div className="hero-flight-phase" aria-hidden="true">
              <span className="tabular-nums">0{scrollPhase + 1} / 03</span>
              <span>{phaseLabels[scrollPhase]}</span>
            </div>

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
                <span className="hero-scroll-diamond" aria-hidden="true">◇</span>
                <span className="hero-scroll-line" aria-hidden="true">
                  <span className="hero-scroll-dot" />
                </span>
                <span>Scroll</span>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-exit-veil"
          aria-hidden="true"
          style={prefersReduced ? undefined : { opacity: exitVeilOpacity }}
        />
        <motion.div
          className="hero-scroll-progress-bar"
          aria-hidden="true"
          style={prefersReduced ? { scaleX: 1 } : { scaleX: scrollYProgress }}
        />
      </section>
    </div>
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

const DevicesSection = memo(function DevicesSection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      ref={sectionRef}
      id="devices"
      className="home-devices-stage"
      aria-label="Medical Devices Showcase"
    >
      <div className="devices-sticky-viewport">
        <div className="devices-mint-band" aria-hidden="true" />
        <div className="devices-cathlab-backdrop" aria-hidden="true">
          <svg className="devices-reticle-svg" viewBox="0 0 800 800" fill="none">
            <circle cx="400" cy="400" r="180" stroke="rgba(0, 91, 148, 0.1)" strokeWidth="1" />
            <circle cx="400" cy="400" r="275" stroke="rgba(9, 124, 124, 0.12)" strokeWidth="1" strokeDasharray="5 8" />
            <circle cx="400" cy="400" r="365" stroke="rgba(0, 91, 148, 0.07)" strokeWidth="1" />
            <line x1="400" y1="20" x2="400" y2="780" stroke="rgba(0, 91, 148, 0.05)" strokeWidth="1" />
            <line x1="20" y1="400" x2="780" y2="400" stroke="rgba(0, 91, 148, 0.05)" strokeWidth="1" />
            {/* Anatomical Heart & Coronary Catheter Contour */}
            <path
              d="M400 570 C304 504 226 420 230 326 C234 246 312 220 368 266 C386 280 395 298 400 314 C405 298 414 280 432 266 C488 220 566 246 570 326 C574 420 496 504 400 570 Z"
              stroke="rgba(0, 91, 148, 0.14)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M400 314 C388 378 360 438 332 492 M392 368 C436 396 470 434 486 482 M372 412 C340 422 310 442 290 468"
              stroke="rgba(184, 130, 28, 0.22)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="392" cy="368" r="5" fill="rgba(184, 130, 28, 0.35)" />
          </svg>
        </div>

        <div className="container home-z1">
          <div className="stage-header-row dev-wide-header">
            <div>
              <div className="section-kicker">
                Pioneering Technologies · 0{activeIdx + 1} / 0{DEVICES_SHOWCASE.length}
              </div>
              <SplitHeading as="h2" className="section-heading" text="Devices & Catheter Breakthroughs" />
            </div>
            <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
              All 7 Procedures →
            </Link>
          </div>

          <StickyDeviceStack
            devices={DEVICES_SHOWCASE}
            sectionRef={sectionRef}
            activeIndex={activeIdx}
            onActiveChange={setActiveIdx}
          />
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
    <section className="section home-legacy-stage" id="legacy" aria-label="National Honors and Heritage">
      {/* Subtle pale-blue & teal medical circular rings + ECG rhythm backdrop */}
      <div className="legacy-medical-backdrop" aria-hidden="true">
        <svg className="legacy-medical-rings" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="160" stroke="rgba(0, 91, 148, 0.08)" strokeWidth="1" />
          <circle cx="300" cy="300" r="225" stroke="rgba(9, 124, 124, 0.09)" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="300" cy="300" r="285" stroke="rgba(0, 91, 148, 0.06)" strokeWidth="1" />
          <path
            d="M300 412 C236 368 184 312 186 248 C188 194 240 176 278 208 C290 218 296 230 300 240 C304 230 310 218 322 208 C360 176 412 194 414 248 C416 312 364 368 300 412 Z"
            stroke="rgba(9, 124, 124, 0.14)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M300 240 C292 284 274 324 256 360 M295 276 C324 294 346 320 356 352"
            stroke="rgba(184, 130, 28, 0.2)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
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
    <section className="section home-cinema-stage" id="media-showcase" aria-label="Featured Videos">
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

        {/* Skiper52-Inspired Hover-Expand Video Gallery + Editorial Dossier */}
        <div className="cinema-expand-layout" data-no-reveal>
          <div
            className="cinema-hover-expand"
            role="tablist"
            aria-label="Clinical explainer videos"
          >
            {SPOTLIGHT_VIDEOS.map((vid, idx) => {
              const isActive = activeIndex === idx;
              return (
                <motion.div
                  key={vid.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-label={`${vid.title} (${vid.duration})`}
                  className={`cinema-expand-card ${isActive ? 'is-active' : ''}`}
                  animate={{
                    flexGrow: isActive ? 5.2 : 1,
                  }}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onHoverStart={() => onSelectIndex(idx)}
                  onFocus={() => onSelectIndex(idx)}
                  onClick={() => {
                    if (isActive) {
                      onOpenVideo(vid);
                    } else {
                      onSelectIndex(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenVideo(vid);
                    }
                  }}
                >
                  <ResponsiveImage
                    src={vid.thumbnail}
                    alt={vid.title}
                    objectFit="cover"
                    sizes="(max-width: 960px) 85vw, 560px"
                  />

                  <AnimatePresence>
                    {isActive ? (
                      <motion.div
                        key="active-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: fadeDuration }}
                        className="cinema-expand-overlay"
                      >
                        <div className="cinema-expand-top">
                          <span className="cinema-expand-code tabular-nums">
                            0{idx + 1} · {vid.duration}
                          </span>
                        </div>
                        <div className="cinema-expand-bottom">
                          <span className="cinema-play-pill">
                            <span className="cinema-play-icon" aria-hidden="true">
                              <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M6.5 4.5v11l9-5.5-9-5.5z" />
                              </svg>
                            </span>
                            <span className="cinema-play-label">Play Film</span>
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="collapsed-badge"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: fadeDuration }}
                        className="cinema-collapsed-overlay"
                        aria-hidden="true"
                      >
                        <span className="cinema-collapsed-num tabular-nums">0{idx + 1}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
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
  const [legacyIndex, setLegacyIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);

  const homeRef = useRef(null);
  const anatomyStRef = useRef(null);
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
            { opacity: 0.2 },
            { opacity: 1, duration: 0.78 },
            0.08
          )
          .fromTo('.hero-ledger-cell', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.07 }, 0.34);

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

        // ── 3. MEDICAL TECHNOLOGY — SKIPER16 STICKY CARD DECK ──
        const devSec = scopeEl.querySelector('.home-devices-stage');
        animateProgressiveHeader(devSec);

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

        // ── 5. VIDEO EXPERIENCE — SKIPER52 HOVER-EXPAND GALLERY REVEAL ──
        const cinSec = scopeEl.querySelector('.home-cinema-stage');
        animateProgressiveHeader(cinSec);

        if (cinSec) {
          gsap.fromTo(
            '.cinema-hover-expand',
            { y: 24, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.cinema-hover-expand',
                start: 'top 86%',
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
      <CardiacPulseAmbient />
      <HeroSection />
      <AnatomySection activeIndex={anatomyIndex} onSelectIndex={setAnatomyIndex} stRef={anatomyStRef} />
      <DevicesSection />
      <LegacySection activeIndex={legacyIndex} onSelectIndex={setLegacyIndex} stRef={legacyStRef} />
      <CinemaSection activeIndex={videoIndex} onSelectIndex={handleManualVideoSelect} onOpenVideo={handleOpenVideo} />
      <ConsultSection />
      <VideoModal video={activeVideoModal} onClose={handleCloseVideo} />
    </div>
  );
}
