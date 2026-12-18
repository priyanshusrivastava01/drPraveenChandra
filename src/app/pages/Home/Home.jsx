import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../../components/AdaImage';
import VideoModal from '../../components/VideoModal';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import { animateProgressiveHeader, applyScrollColorShift } from '../../utils/motionHelpers';
import {
  SERVICES,
  DEVICES_SHOWCASE,
  CARDIAC_HOTSPOTS,
  TECHNOLOGIES,
  DOCTORS,
  CAREER_HIGHLIGHTS,
  HOSPITAL_PRACTICE,
  VIDEO_CARDS,
  REF_ASSETS,
  DOCTOR_PROFILE,
} from '../../data/adaData';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const GOAL_STATEMENT =
  'pioneered India’s first TAVI, first percutaneous MitraClip, and Asia’s percutaneous myocardial laser revascularization program.';

const LEGACY_MILESTONES = [
  { id: 'padma', year: '2016', title: 'Padma Shri National Honor', subtitle: 'Conferred India’s fourth-highest civilian honor for distinguished service to cardiovascular medicine.', image: DOCTOR_PROFILE.images.awardPodium, caption: 'Padma Shri investiture ceremony · Rashtrapati Bhavan', accent: 'National recognition' },
  { id: 'firsts', year: 'First in India', title: 'TAVI & MitraClip Pioneer', subtitle: 'Performed India’s first transcatheter aortic valve replacement and percutaneous mitral valve repair.', image: DOCTOR_PROFILE.images.cathLab, caption: 'Pioneering catheter-based heart care', accent: 'Landmark firsts' },
  { id: 'leadership', year: '30+ years', title: 'A Career of Clinical Leadership', subtitle: 'Past Chairman, National Interventional Council, and invited faculty at international cardiology symposia.', image: DOCTOR_PROFILE.images.speaking, caption: 'Sharing expertise with the global cardiology community', accent: 'Clinical leadership' },
  { id: 'care', year: '100+ papers', title: 'Precision & Heart Team Care', subtitle: 'Advancing physiology-guided evaluation, intravascular imaging, and multidisciplinary Heart Team decisions.', image: DOCTOR_PROFILE.images.consultation, caption: 'Every decision centered on the patient', accent: 'Patient-first care' },
];

function LegacySection({ activeIndex, onSelectIndex, triggerRef }) {
  const reducedMotion = useReducedMotion();
  const current = LEGACY_MILESTONES[activeIndex];
  const selectMilestone = (index) => {
    onSelectIndex(index);
    const trigger = triggerRef.current;
    if (trigger) {
      trigger.scroll(trigger.start + ((index + 0.4) / LEGACY_MILESTONES.length) * (trigger.end - trigger.start));
    }
  };

  return (
    <section className="ada-legacy-stage" aria-label="Three decades of pioneering firsts">
      <div className="ada-legacy-orbit ada-legacy-orbit--outer" aria-hidden="true" />
      <div className="ada-legacy-orbit ada-legacy-orbit--inner" aria-hidden="true" />
      <div className="ada-container ada-legacy-content">
        <header className="ada-legacy-header">
          <div>
            <p className="ada-legacy-kicker">Legacy &amp; recognition <span>· {String(activeIndex + 1).padStart(2, '0')} / 04</span></p>
            <h2>Three Decades of<br /><em>Pioneering Firsts</em></h2>
          </div>
          <div className="ada-legacy-honor"><span className="ada-legacy-medal">✦</span><span><strong>Padma Shri</strong><small>National honour · 2016</small></span></div>
        </header>

        <div className="ada-legacy-body">
          <nav className="ada-legacy-timeline" aria-label="Career milestones">
            <span className="ada-legacy-timeline-fill" aria-hidden="true" />
            {LEGACY_MILESTONES.map((item, index) => (
              <button key={item.id} type="button" className={`ada-legacy-node ${activeIndex === index ? 'is-active' : ''}`} onClick={() => selectMilestone(index)} aria-pressed={activeIndex === index}>
                <span className="ada-legacy-node-dot" /><span className="ada-legacy-node-year">{item.year}</span><span className="ada-legacy-node-title">{item.title}</span>
              </button>
            ))}
          </nav>

          <div className="ada-legacy-feature">
            <div className="ada-legacy-image">
              {LEGACY_MILESTONES.map((item, index) => {
                const distance = index - activeIndex;
                const depth = Math.abs(distance);
                const direction = Math.sign(distance);
                return (
                  <div
                    key={item.id}
                    className={`ada-legacy-slide ${activeIndex === index ? 'is-active' : ''}`}
                    style={{
                      '--stack-x': `${direction * (depth * 10 + depth * depth * 2)}px`,
                      '--stack-y': `${depth * 9}px`,
                      '--stack-angle': `${direction * depth * 1.8}deg`,
                      '--stack-scale': Math.max(0.86, 1 - depth * 0.035),
                      '--stack-alpha': Math.max(0.38, 1 - depth * 0.14),
                      '--stack-layer': LEGACY_MILESTONES.length - depth,
                    }}
                    aria-hidden={activeIndex !== index}
                  >
                    <AdaImage src={item.image} alt={item.caption} loading={index === activeIndex ? 'eager' : 'lazy'} />
                  </div>
                );
              })}
              <div className="ada-legacy-image-scrim" aria-hidden="true" />
              <span className="ada-legacy-image-index">0{activeIndex + 1}</span>
              <span className="ada-legacy-image-caption">{current.caption}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.article key={current.id} className="ada-legacy-copy" initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reducedMotion ? 0.01 : 0.2 }}>
                <span className="ada-legacy-copy-kicker"><i />{current.accent} <b>· {current.year}</b></span>
                <h3>{current.title}</h3>
                <p>{current.subtitle}</p>
                {current.id === 'padma' && <div className="ada-legacy-award-note"><span>✦</span><span><strong>Padma Shri, 2016</strong><small>Recognising distinguished service in medicine</small></span></div>}
                <div className="ada-legacy-controls">
                  <div className="ada-legacy-arrows">
                    <button type="button" aria-label="Previous milestone" onClick={() => selectMilestone((activeIndex + LEGACY_MILESTONES.length - 1) % LEGACY_MILESTONES.length)}>←</button>
                    <button type="button" aria-label="Next milestone" onClick={() => selectMilestone((activeIndex + 1) % LEGACY_MILESTONES.length)}>→</button>
                  </div>
                  <span>Scroll to explore the milestones <i>↓</i></span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcedureCardStack({ items, activeIndex }) {
  return (
    <div className="ada-procedure-stack" aria-label="Procedure image stack">
      {items.map((item, index) => {
        const hasArrived = index <= activeIndex;
        const isCurrent = index === activeIndex;
        const depth = activeIndex - index;
        return (
          <motion.div
            key={item.slug}
            className="ada-procedure-stack-card"
            aria-hidden="true"
            animate={{
              y: hasArrived ? -depth * 18 : 92 + (index - activeIndex - 1) * 18,
              scale: hasArrived ? Math.max(0.64, 1 - depth * 0.09) : 0.94,
              rotate: hasArrived ? -depth * 0.7 : 0,
              opacity: hasArrived ? Math.max(0.72, 1 - depth * 0.07) : 0,
            }}
            transition={{ type: 'tween', duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: isCurrent ? items.length + 1 : hasArrived ? items.length - depth : index }}
          >
            <AdaImage src={item.image} alt="" loading="eager" />
          </motion.div>
        );
      })}
    </div>
  );
}

function DevicesSection({ activeIndex, onSelectIndex, triggerRef }) {
  const reducedMotion = useReducedMotion();
  const current = DEVICES_SHOWCASE[activeIndex];
  const next = DEVICES_SHOWCASE[(activeIndex + 1) % DEVICES_SHOWCASE.length];

  const selectDevice = (index) => {
    const normalized = (index + DEVICES_SHOWCASE.length) % DEVICES_SHOWCASE.length;
    onSelectIndex(normalized);
    const trigger = triggerRef.current;
    if (trigger) {
      const progress = (normalized + 0.35) / DEVICES_SHOWCASE.length;
      trigger.scroll(trigger.start + progress * (trigger.end - trigger.start));
    }
  };

  return (
    <section className="ada-devices-stage" aria-label="Devices and catheter breakthroughs">
      <div className="ada-devices-mint-band" aria-hidden="true" />
      <div className="ada-container ada-devices-content">
        <header className="ada-devices-header">
          <div>
            <p className="ada-devices-kicker">Pioneering Technologies <span>· 0{activeIndex + 1} / 0{DEVICES_SHOWCASE.length}</span></p>
            <h2>Devices &amp; Catheter Breakthroughs</h2>
          </div>
          <Link to="/technology" className="ada-devices-all">Explore technologies <span>↗</span></Link>
        </header>

        <div className="ada-devices-rail" role="tablist" aria-label="Technology sequence">
          <span className="ada-devices-rail-progress" style={{ transform: `scaleX(${activeIndex / Math.max(1, DEVICES_SHOWCASE.length - 1)})` }} />
          {DEVICES_SHOWCASE.map((device, index) => (
            <button key={device.id} type="button" role="tab" aria-selected={activeIndex === index}
              className={`ada-device-chapter ${activeIndex === index ? 'is-active' : ''}`}
              onClick={() => selectDevice(index)}>
              <span className="ada-device-chapter-num">0{index + 1}</span>
              <span>{device.name.split('(')[0].trim()}</span>
            </button>
          ))}
        </div>

        <div className="ada-devices-story">
          <div className="ada-devices-visual">
            {DEVICES_SHOWCASE.map((device, index) => (
              <div
                key={device.id}
                className={`ada-device-slide ${activeIndex === index ? 'is-active' : ''}`}
                style={(() => {
                  const distance = index - activeIndex;
                  const depth = Math.abs(distance);
                  const direction = Math.sign(distance);
                  return {
                    '--stack-x': `${direction * (depth * 10 + depth * depth * 2)}px`,
                    '--stack-y': `${depth * 9}px`,
                    '--stack-angle': `${direction * depth * 1.8}deg`,
                    '--stack-scale': Math.max(0.86, 1 - depth * 0.035),
                    '--stack-alpha': Math.max(0.38, 1 - depth * 0.14),
                    '--stack-layer': DEVICES_SHOWCASE.length - depth,
                  };
                })()}
                aria-hidden={activeIndex !== index}
              >
                <AdaImage src={device.image} alt={device.name} loading={index === activeIndex ? 'eager' : 'lazy'} />
              </div>
            ))}
            <div className="ada-devices-image-scrim" aria-hidden="true" />
            <span className="ada-devices-watermark" aria-hidden="true">0{activeIndex + 1}</span>
          </div>

          <div className="ada-devices-narrative">
            <AnimatePresence mode="wait">
              <motion.div key={current.id} className="ada-device-copy"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.3 }}>
                <span className="ada-device-tag">{current.tag}</span>
                <h3>{current.name}</h3>
                <p>{current.mechanism}</p>
                <p className="ada-device-benefit"><strong>Clinical benefit</strong>{current.benefit}</p>
              </motion.div>
            </AnimatePresence>
            <div className="ada-device-controls">
              <div className="ada-device-arrows">
                <button type="button" aria-label="Previous device" onClick={() => selectDevice(activeIndex - 1)}>←</button>
                <button type="button" aria-label="Next device" onClick={() => selectDevice(activeIndex + 1)}>→</button>
              </div>
              <button type="button" className="ada-device-next" onClick={() => selectDevice(activeIndex + 1)}>
                Next: {next.name.split('(')[0].trim()} <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnatomySection({ activeIndex, onSelectIndex, triggerRef }) {
  const reducedMotion = useReducedMotion();
  const hotspot = CARDIAC_HOTSPOTS[activeIndex];
  const selectHotspot = (index) => {
    const normalized = (index + CARDIAC_HOTSPOTS.length) % CARDIAC_HOTSPOTS.length;
    onSelectIndex(normalized);
    const trigger = triggerRef.current;
    if (trigger && window.innerWidth >= 1024 && !reducedMotion) {
      const progress = (normalized + 0.35) / CARDIAC_HOTSPOTS.length;
      trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
    }
  };

  return (
    <section className="ada-anatomy-stage" id="anatomy" aria-label="Interactive cardiac anatomy">
      <SectionBackground variant="valve-harmonics" theme="dark" focalX={0.5} focalY={0.52} />
      <div className="ada-container ada-anatomy-content">
        <header className="ada-anatomy-header">
          <div>
            <p className="ada-anatomy-kicker section-kicker section-kicker--light">Scroll-Driven Cardiac Atlas</p>
            <h2 className="ada-anatomy-title section-heading section-heading--light">
              {['Target', 'Zone', '&', 'Catheter', 'Therapy'].map((word) => <span className="ada-anatomy-word-mask" key={word}><span className="split-word-inner">{word}{'\u00a0'}</span></span>)}
            </h2>
          </div>
          <div className="ada-anatomy-meter">
            <span>ZONE {hotspot.index} / 0{CARDIAC_HOTSPOTS.length}</span>
            <div className="ada-anatomy-meter-track"><i /></div>
          </div>
        </header>

        <div className="ada-anatomy-grid">
          <div className="ada-anatomy-dossier">
            <nav className="ada-anatomy-index" aria-label="Cardiac zones">
              {CARDIAC_HOTSPOTS.map((spot, index) => (
                <button key={spot.id} type="button" className={`ada-anatomy-zone ${index === activeIndex ? 'is-active' : ''}`}
                  aria-pressed={index === activeIndex} onClick={() => selectHotspot(index)}>
                  <span>{spot.index}</span><span>{spot.zone}</span>
                </button>
              ))}
            </nav>
            <AnimatePresence mode="wait">
              <motion.div key={hotspot.id} className="ada-anatomy-copy"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.26 }}>
                <p className="ada-anatomy-milestone"><span>{hotspot.index}</span> · {hotspot.milestone}</p>
                <h3>{hotspot.procedure}</h3>
                <p className="ada-anatomy-summary">{hotspot.summary}</p>
                <p className="ada-anatomy-device"><span>System</span>{hotspot.device}</p>
                <Link to={`/service/${hotspot.id}`} className="ada-pill-btn ada-pill-btn--light">Inspect procedure <span className="ada-pill-icon">→</span></Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="ada-anatomy-center-wrap">
            <div className="ada-anatomy-halo" aria-hidden="true" />
            {CARDIAC_HOTSPOTS.map((spot, index) => (
              <div key={spot.id} className={`ada-anatomy-orbit ada-anatomy-orbit--${index} ${index === activeIndex ? 'is-active' : ''}`} aria-hidden="true">
                <AdaImage src={spot.image} alt="" loading="lazy" /><span>{spot.index}</span>
              </div>
            ))}
            <div className="ada-anatomy-centerpiece">
              <div className="ada-anatomy-image-holder">
                <AdaImage src={REF_ASSETS.anatomy} alt="Cardiac anatomy showing heart valves and coronary arteries" />
                <svg className="ada-anatomy-connector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <line x1={hotspot.coords.x} y1={hotspot.coords.y} x2="96" y2={hotspot.coords.y} />
                  <circle cx={hotspot.coords.x} cy={hotspot.coords.y} r="2" />
                </svg>
                {CARDIAC_HOTSPOTS.map((spot, index) => (
                  <button key={spot.id} type="button" className={`ada-anatomy-pin ${index === activeIndex ? 'is-active' : ''}`}
                    style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                    aria-label={`Select ${spot.zone}: ${spot.procedure}`} aria-pressed={index === activeIndex}
                    onClick={() => selectHotspot(index)}>
                    {spot.index}{index === activeIndex && <i aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ada-anatomy-plate">
            <div className="ada-anatomy-visual">
              <AnimatePresence initial={false}>
                <motion.div key={hotspot.id} className="ada-anatomy-visual-layer"
                  initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: [0.16, 1, 0.3, 1] }}>
                  <AdaImage src={hotspot.image} alt={`${hotspot.procedure} illustration`} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="ada-anatomy-plate-meta"><span>{hotspot.index} / 0{CARDIAC_HOTSPOTS.length}</span><span>{hotspot.zone}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const SPOTLIGHT_VIDEOS = VIDEO_CARDS.slice(0, 8);

function CinemaSection({ activeIndex, onSelectIndex, onOpenModal }) {
  const sectionRef = useRef(null);
  const stripRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const safeIndex = activeIndex >= 0 && activeIndex < SPOTLIGHT_VIDEOS.length ? activeIndex : 0;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (stripRef.current) {
        gsap.fromTo(
          stripRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stripRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (!SPOTLIGHT_VIDEOS.length) return null;

  return (
    <section
      ref={sectionRef}
      className="ada-cinema-stage"
      aria-label="Clinical Explainers and Patient Stories"
    >
      <div className="ada-container">
        <div className="cinema-stage-head">
          <div>
            <span className="ada-meta-kicker">Documentaries &amp; Patient Voices</span>
            <h2 className="ada-serif cinema-stage-title">Clinical Explainers &amp; Patient Stories</h2>
          </div>
          <Link to="/treatments" className="ada-pill-btn">
            Explore Procedures &rarr;
          </Link>
        </div>

        <motion.div
          ref={stripRef}
          className="cinema-hover-expand-wrap"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
        >
          <div className="cinema-hover-expand-track" role="tablist" aria-label="Featured cardiology videos">
            {SPOTLIGHT_VIDEOS.map((vid, idx) => {
              const isActive = idx === safeIndex;
              return (
                <motion.div
                  key={vid.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-label={`${vid.title} (${vid.duration})`}
                  className={`cinema-expand-card ${isActive ? 'is-active' : ''}`}
                  layout={!reducedMotion}
                  transition={{ duration: reducedMotion ? 0.01 : 0.32, ease: 'easeInOut' }}
                  onHoverStart={() => onSelectIndex(idx)}
                  onFocus={() => onSelectIndex(idx)}
                  onClick={() => {
                    if (isActive) {
                      onOpenModal(vid);
                    } else {
                      onSelectIndex(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isActive) {
                        onOpenModal(vid);
                      } else {
                        onSelectIndex(idx);
                      }
                    }
                  }}
                >
                  <AdaImage
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="cinema-expand-img"
                  />

                  <span className="cinema-expand-index" aria-hidden="true">
                    0{idx + 1}
                  </span>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="cinema-expand-scrim"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      />
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="cinema-expand-overlay"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.24 }}
                      >
                        <div className="cinema-expand-meta">
                          <span>{vid.category}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{vid.duration}</span>
                        </div>
                        <h3 className="ada-serif cinema-expand-title">{vid.title}</h3>
                        <button
                          type="button"
                          className="cinema-expand-play"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenModal(vid);
                          }}
                        >
                          <span className="cinema-play-icon" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8 5.5v13l11-6.5-11-6.5z" />
                            </svg>
                          </span>
                          <span>Play Film</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const [activeAnatomyIdx, setActiveAnatomyIdx] = useState(0);
  const [activeDeviceIdx, setActiveDeviceIdx] = useState(0);
  const [activeLegacyIdx, setActiveLegacyIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [activeHospitalIdx, setActiveHospitalIdx] = useState(0);
  const pageRef = useRef(null);
  const devicesTriggerRef = useRef(null);
  const legacyTriggerRef = useRef(null);
  const anatomyTriggerRef = useRef(null);

  const activeHospitalTab = HOSPITAL_PRACTICE.highlights[activeHospitalIdx] || HOSPITAL_PRACTICE.highlights[0];

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
      const desktopStory = window.matchMedia('(min-width: 961px)').matches;
        // 1. Entrance, then the shared portrait travels from the split hero into the goal layout.
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .fromTo('.ada-hero-line', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.08 }, 0.08)
          .fromTo('.ada-hero-meta', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 0.28);

        const ecgPath = scopeEl.querySelector('.ada-opening-shared-portrait .ada-hero-ecg path');
        if (ecgPath) {
          const pathLength = ecgPath.getTotalLength();
          gsap.set(ecgPath, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
          gsap.to(ecgPath, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.ada-opening-story', start: 'top top', end: '+=95%', scrub: 0.45 } });
        }

        const openingScroll = gsap.timeline({
          scrollTrigger: {
            trigger: '.ada-opening-story', start: 'top top', end: 'bottom bottom', scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        openingScroll
          .to('.ada-hero-headline', { yPercent: -34, scale: 0.86, opacity: 0, transformOrigin: '50% 50%', duration: 0.18, ease: 'none' }, 0.2)
          .to('.ada-hero-heartbeat-line', { opacity: 0, y: -8, duration: 0.16, ease: 'none' }, 0.2)
          .to('.ada-hero-bg-left', { opacity: 0, duration: 0.2, ease: 'none' }, 0.2)
          .to('.ada-hero-bottom', { y: 36, opacity: 0, duration: 0.16, ease: 'none' }, 0.2)
          .fromTo('.ada-hero-scroll-story', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: 'none' }, 0.24)
          .to('.ada-hero-scroll-story', { opacity: 0, duration: 0.1, ease: 'none' }, 0.47)
          .to('.ada-opening-shared-portrait', { left: () => window.innerWidth <= 768 ? '5%' : '15%', top: () => window.innerWidth <= 768 ? '8%' : '18%', width: () => window.innerWidth <= 768 ? '90%' : '31%', height: () => window.innerWidth <= 768 ? (window.innerHeight <= 700 ? '32%' : '35%') : '70%', ease: 'power2.inOut', duration: 0.48 }, 0.28)
          .fromTo('.ada-our-goal', { opacity: 0 }, { opacity: 1, duration: 0.24, ease: 'none' }, 0.44)
          .fromTo('.ada-goal-copy > *', { y: 36, opacity: 0.15 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.22, ease: 'none' }, 0.48)
          .fromTo('.ada-goal-word', { opacity: 0.18 }, { opacity: 1, stagger: 0.012, duration: 0.15, ease: 'none' }, 0.56);

        const anatomySection = scopeEl.querySelector('.ada-anatomy-stage');
        applyScrollColorShift(anatomySection, {
          fromGradient: 'linear-gradient(135deg, #04182a 0%, #083e66 55%, #0a6073 100%)',
          toGradient: 'linear-gradient(135deg, #052642 0%, #095278 55%, #0c787a 100%)',
          accentSelector: '.ada-anatomy-milestone, .ada-anatomy-kicker',
          fromAccent: '#f0c975',
          toAccent: '#7ec8f0',
        });
        if (anatomySection && desktopStory) {
          const anatomyTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: anatomySection,
              start: 'top top',
              end: '+=2400',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                anatomyTriggerRef.current = self;
                const idx = Math.min(CARDIAC_HOTSPOTS.length - 1, Math.floor(self.progress * CARDIAC_HOTSPOTS.length));
                setActiveAnatomyIdx((prev) => (prev === idx ? prev : idx));
              },
            },
          });
          anatomyTriggerRef.current = anatomyTimeline.scrollTrigger;
          anatomyTimeline
            .fromTo(anatomySection.querySelector('.ada-anatomy-centerpiece'), { scale: 0.78, y: 40, rotation: -5 }, { scale: 1.06, y: 0, rotation: 2, duration: 1, ease: 'none' }, 0)
            .fromTo(anatomySection.querySelector('.ada-anatomy-meter-track i'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)
            .fromTo(anatomySection.querySelector('.ada-anatomy-orbit--0'), { x: -70, y: -50, opacity: 0, scale: 0.75, rotation: -8 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: -3, duration: 0.28 }, 0.04)
            .fromTo(anatomySection.querySelector('.ada-anatomy-orbit--1'), { x: 70, y: -45, opacity: 0, scale: 0.75, rotation: 8 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: 3, duration: 0.28 }, 0.25)
            .fromTo(anatomySection.querySelector('.ada-anatomy-orbit--2'), { x: -65, y: 55, opacity: 0, scale: 0.75, rotation: 6 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: 2, duration: 0.28 }, 0.5)
            .fromTo(anatomySection.querySelector('.ada-anatomy-orbit--3'), { x: 65, y: 55, opacity: 0, scale: 0.75, rotation: -6 }, { x: 0, y: 0, opacity: 1, scale: 1, rotation: -2, duration: 0.28 }, 0.74);
        } else if (anatomySection) {
          const mobileAnatomy = gsap.timeline({
            scrollTrigger: {
              trigger: anatomySection,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                anatomyTriggerRef.current = self;
                const idx = Math.min(CARDIAC_HOTSPOTS.length - 1, Math.floor(self.progress * CARDIAC_HOTSPOTS.length));
                setActiveAnatomyIdx((prev) => (prev === idx ? prev : idx));
              },
            },
          });
          anatomyTriggerRef.current = mobileAnatomy.scrollTrigger;
          mobileAnatomy.fromTo(anatomySection.querySelector('.ada-anatomy-meter-track i'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
        } else {
          anatomyTriggerRef.current = null;
        }

        const devicesSection = scopeEl.querySelector('.ada-devices-stage');
        if (devicesSection && desktopStory) {
          const devicesTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: devicesSection,
              start: 'top top',
              end: '+=2800',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                devicesTriggerRef.current = self;
                const idx = Math.min(DEVICES_SHOWCASE.length - 1, Math.floor(self.progress * DEVICES_SHOWCASE.length));
                setActiveDeviceIdx((prev) => (prev === idx ? prev : idx));
              },
            },
          });
          devicesTriggerRef.current = devicesTimeline.scrollTrigger;
          devicesTimeline
            .fromTo(devicesSection.querySelector('.ada-devices-visual'), { scale: 0.94, y: 24 }, { scale: 1.02, y: -12, duration: 1, ease: 'none' }, 0);
        } else if (devicesSection) {
          const mobileDevicesTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: devicesSection,
              start: 'top top',
              end: '+=2000',
              pin: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                devicesTriggerRef.current = self;
                const idx = Math.min(DEVICES_SHOWCASE.length - 1, Math.floor(self.progress * DEVICES_SHOWCASE.length));
                setActiveDeviceIdx((prev) => (prev === idx ? prev : idx));
              },
            },
          });
          devicesTriggerRef.current = mobileDevicesTimeline.scrollTrigger;
        }

        // 4. Legacy milestones — hold the chapter in view while each achievement is revealed.
        const legacySection = scopeEl.querySelector('.ada-legacy-stage');
        if (legacySection && desktopStory) {
          const legacyTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: legacySection,
              start: 'top top',
              end: `+=${LEGACY_MILESTONES.length * 620}`,
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                legacyTriggerRef.current = self;
                const index = Math.min(LEGACY_MILESTONES.length - 1, Math.floor(self.progress * LEGACY_MILESTONES.length));
                setActiveLegacyIdx((prev) => (prev === index ? prev : index));
              },
            },
          });
          legacyTriggerRef.current = legacyTimeline.scrollTrigger;
          legacyTimeline
            .fromTo(legacySection.querySelector('.ada-legacy-timeline-fill'), { scaleY: 0 }, { scaleY: 1, duration: 1, ease: 'none' }, 0)
            .fromTo(legacySection.querySelector('.ada-legacy-orbit--outer'), { rotation: -8, scale: 0.96 }, { rotation: 8, scale: 1.04, duration: 1, ease: 'none' }, 0)
            .fromTo(legacySection.querySelector('.ada-legacy-image'), { y: 18, scale: 0.97 }, { y: -8, scale: 1.02, duration: 1, ease: 'none' }, 0);
          animateProgressiveHeader(legacySection);
        } else if (legacySection) {
          const mobileLegacyTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: legacySection,
              start: 'top top',
              end: `+=2000`,
              pin: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                legacyTriggerRef.current = self;
                const index = Math.min(LEGACY_MILESTONES.length - 1, Math.floor(self.progress * LEGACY_MILESTONES.length));
                setActiveLegacyIdx((prev) => (prev === index ? prev : index));
              },
            },
          });
          legacyTriggerRef.current = mobileLegacyTimeline.scrollTrigger;
          mobileLegacyTimeline.fromTo(legacySection.querySelector('.ada-legacy-image'), { y: 8, scale: 0.98 }, { y: -4, scale: 1.01, duration: 1, ease: 'none' }, 0);
          animateProgressiveHeader(legacySection);
        } else {
          legacyTriggerRef.current = null;
        }

        // 6. Experts staggered portraits
        gsap.fromTo(
          '.ada-expert-card',
          { y: 40, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.ada-experts',
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );

      }, scopeEl);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      devicesTriggerRef.current = null;
      legacyTriggerRef.current = null;
      anatomyTriggerRef.current = null;
    };
  }, []);

  return (
    <div ref={pageRef} className="ada-home">
      <section className="ada-opening-story" aria-label="Dr. Praveen Chandra and his mission">
        <div className="ada-opening-sticky">
      {/* ── 1. HERO: the right-side portrait becomes the left image in Our Goal ── */}
      <section className="ada-hero" aria-label="Dr. Praveen Chandra, interventional cardiologist">
        <div className="ada-hero-bg-left" />
        <div className="ada-hero-bg-right">
          <div className="ada-hero-scrim" />
        </div>
        <svg className="ada-hero-heartbeat-line" viewBox="0 60 150 55" aria-hidden="true">
          <path className="ada-heart-monitor-track" d="M0 83h44l8-12 9 26 11-42 12 48 9-20h57" />
          <path className="ada-heart-monitor-flow" d="M0 83h44l8-12 9 26 11-42 12 48 9-20h57" />
        </svg>

        <div className="ada-container ada-hero-inner">
          <div className="ada-hero-headline">
            <h1 aria-label={DOCTOR_PROFILE.name}>
              <span className="ada-hero-line-mask">
                <span className="ada-hero-line">
                  <span className="ada-ink-charcoal">Dr. Praveen</span>
                </span>
              </span>
              <span className="ada-hero-line-mask">
                <span className="ada-hero-line">
                  <em className="ada-ink-white">Chandra</em>
                </span>
              </span>
            </h1>
          </div>

          <div className="ada-hero-bottom">
            <div className="ada-hero-meta ada-hero-based">
              <span className="ada-meta-kicker">Chairman:</span>
              <div className="ada-city-list">
                <span>Interventional Cardiology</span>
                <span>Medanta · Gurugram</span>
                <span>Padma Shri (2016)</span>
              </div>
            </div>

            <div className="ada-hero-meta ada-hero-tagline">
              <p className="ada-quote-serif">
                Pioneering heart care<br />
                <em>for over three decades.</em>
              </p>
              <p className="ada-quote-sub">
                TAVI · MitraClip · Complex PCI<br />with a patient-first approach.
              </p>
            </div>
          </div>
        </div>
        <div className="ada-hero-scroll-story" aria-hidden="true">
          <span className="ada-meta-kicker ada-meta-kicker--light">Padma Shri · Interventional Cardiology</span>
          <p>A legacy of<br /><em>life-saving firsts.</em></p>
          <span className="ada-hero-story-caption">Medanta · The Medicity · Gurugram</span>
        </div>
      </section>
      <div className="ada-opening-shared-portrait">
        <AdaImage src={REF_ASSETS.heroRightPortrait} alt={DOCTOR_PROFILE.name} loading="eager" objectPosition="center 15%" />
        <svg className="ada-hero-ecg" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 65h160l28-15 20 15h72l25 20 28-72 30 90 26-38h92c25 0 28-25 52-25s28 25 55 25h206" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* ── 2. OUR GOAL IS: copy reveals beside the travelling portrait ── */}
      <section className="ada-our-goal" aria-label="Dr. Chandra's mission">
        <div className="ada-container ada-goal-layout">
          <div className="ada-goal-image-slot" aria-hidden="true" />
          <div className="ada-goal-copy">
            <h2 className="ada-goal-heading">Our mission is</h2>
            <div className="ada-goal-intro-right">
              <p className="ada-goal-mini-copy">
                {DOCTOR_PROFILE.title}. {DOCTOR_PROFILE.award} · {DOCTOR_PROFILE.experience} of clinical leadership.
              </p>
              <div className="ada-team-avatars-pill">
                <div className="ada-avatar-stack">
                  {DOCTORS.map((d) => (
                    <span key={d.name} className="ada-avatar-dot">
                      <AdaImage src={d.image} alt={d.name} objectPosition="center 20%" />
                    </span>
                  ))}
                  <span className="ada-avatar-count">30+</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ada-goal-statement-wrap">
            <p className="ada-goal-statement">
              {GOAL_STATEMENT.split(' ').map((word, idx) => (
                <span key={`${word}-${idx}`} className="ada-goal-word">
                  {word}{' '}
                </span>
              ))}
            </p>
            <Link to="/about" className="ada-pill-btn ada-pill-btn--dark">
              <span>Full Biography</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>
        </div>
      </section>
        </div>
      </section>

      <AnatomySection
        activeIndex={activeAnatomyIdx}
        onSelectIndex={setActiveAnatomyIdx}
        triggerRef={anatomyTriggerRef}
      />
      <DevicesSection
        activeIndex={activeDeviceIdx}
        onSelectIndex={setActiveDeviceIdx}
        triggerRef={devicesTriggerRef}
      />
      <LegacySection
        activeIndex={activeLegacyIdx}
        onSelectIndex={setActiveLegacyIdx}
        triggerRef={legacyTriggerRef}
      />

      <CinemaSection
        activeIndex={activeVideoIdx}
        onSelectIndex={setActiveVideoIdx}
        onOpenModal={setActiveVideoModal}
      />

      {/* ── 7. HOSPITAL & CLINICAL PRACTICE (Medanta – The Medicity) ── */}
      <section className="ada-hospital-stage" aria-label="Hospital and clinical practice at Medanta">
        <div className="ada-container">
          <div className="ada-hospital-head">
            <div>
              <span className="ada-meta-kicker ada-meta-kicker--light">Hospital &amp; Clinical Practice · Gurugram</span>
              <h2 className="ada-serif ada-hospital-title">{HOSPITAL_PRACTICE.hospital}</h2>
              <p className="ada-hospital-division">{HOSPITAL_PRACTICE.division}</p>
            </div>
            <div className="ada-hospital-actions">
              <a
                href={HOSPITAL_PRACTICE.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ada-pill-btn ada-pill-btn--light"
              >
                <span>Book at Medanta</span>
                <span className="ada-pill-icon">→</span>
              </a>
              <a
                href={HOSPITAL_PRACTICE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ada-hospital-map-link"
              >
                Directions on Maps ↗
              </a>
            </div>
          </div>

          <div className="ada-hospital-grid">
            <div className="ada-hospital-info">
              <div className="ada-hospital-tabs" role="tablist" aria-label="Medanta clinical facilities">
                {HOSPITAL_PRACTICE.highlights.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeHospitalIdx === idx}
                    className={`ada-hospital-tab ${activeHospitalIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveHospitalIdx(idx)}
                  >
                    <span className="ada-hospital-tab-num">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeHospitalTab.id}
                  className="ada-hospital-copy"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="ada-hospital-copy-kicker">{activeHospitalTab.kicker}</span>
                  <h3 className="ada-serif">{activeHospitalTab.title}</h3>
                  <p>{activeHospitalTab.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="ada-hospital-details">
                <div>
                  <span>Campus Address</span>
                  <p>{HOSPITAL_PRACTICE.address}</p>
                </div>
                <div className="ada-hospital-contact-row">
                  <div>
                    <span>Appointment Desk</span>
                    <p>{HOSPITAL_PRACTICE.phones[0]}</p>
                  </div>
                  <div>
                    <span>Hospital Board</span>
                    <p>{HOSPITAL_PRACTICE.hospitalBoard}</p>
                  </div>
                  <div>
                    <span>24×7 Cardiac Emergency</span>
                    <p>Dial {HOSPITAL_PRACTICE.emergencyLine}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="ada-hospital-media">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeHospitalTab.id}
                  className="ada-hospital-media-frame"
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <AdaImage
                    src={activeHospitalTab.image}
                    alt={`${activeHospitalTab.title} at ${HOSPITAL_PRACTICE.hospital}`}
                    objectPosition="center 20%"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="ada-hospital-media-caption">
                <span>{HOSPITAL_PRACTICE.hospital}</span>
                <span>Sector 38 · Gurugram</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. TEAM OF EXPERTS (Dark #14151D) ── */}
      <section className="ada-experts" aria-label="Team of experts">
        <div className="ada-container">
          <h2 className="ada-experts-bg-title">A Pioneering Career</h2>

          <div className="ada-experts-grid">
            {CAREER_HIGHLIGHTS.map((item) => (
              <article key={item.name} className="ada-expert-card">
                <div className="ada-expert-img">
                  <AdaImage src={item.image} alt={item.name} objectPosition="center 20%" />
                </div>
                <div className="ada-expert-info">
                  <h3>{item.name}</h3>
                  <span className="ada-expert-role">{item.role}</span>
                  <p>{item.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ada-experts-footer">
            <p className="ada-experts-left-copy">
              {DOCTOR_PROFILE.bio}
            </p>
            <div className="ada-experts-right-cta">
              <p>{DOCTOR_PROFILE.award} <em>Recognized for pioneering heart care in India.</em></p>
              <Link to="/about" className="ada-pill-btn ada-pill-btn--light">
                <span>About Dr. Chandra</span>
                <span className="ada-pill-icon">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. PRE-FOOTER ("Bringing Your Perfect Smile to Life") ── */}
      <section className="ada-pre-footer" aria-label="Appointment with Dr. Praveen Chandra">
        <div className="ada-pre-footer-bg">
          <AdaImage src={REF_ASSETS.preFooterDesktop} alt="" />
        </div>
        <div className="ada-container ada-pre-footer-inner">
          <span className="ada-meta-kicker ada-meta-kicker--light">{DOCTOR_PROFILE.hospital} · Gurugram</span>
          <h2>
            Advanced cardiac care<br />
            <em>with a pioneering legacy.</em>
          </h2>
        </div>
      </section>

      <VideoModal
        video={activeVideoModal}
        onClose={() => setActiveVideoModal(null)}
      />
    </div>
  );
}
