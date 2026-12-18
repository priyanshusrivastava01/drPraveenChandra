import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../components/AdaImage';
import {
  ANATOMY_HOTSPOTS,
  DEVICES_SHOWCASE,
  DOCTOR_PROFILE,
  REF_ASSETS,
} from '../data/adaData';
import './TechnologyPage.css';

gsap.registerPlugin(ScrollTrigger);

const TECH_SERVICE_SLUGS = {
  'dev-tavi': 'tavi',
  'dev-mitraclip': 'mitraclip',
  'dev-ivl': 'angioplasty',
  'dev-angiojet': 'acute-mi',
  'dev-leadless': 'pacemaker',
};

export default function TechnologyPage() {
  const pageRef = useRef(null);
  const walkthroughTriggerRef = useRef(null);
  const [activeTechIdx, setActiveTechIdx] = useState(0);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const activeTech = DEVICES_SHOWCASE[activeTechIdx] || DEVICES_SHOWCASE[0];
  const activeZone = ANATOMY_HOTSPOTS[activeZoneIdx] || ANATOMY_HOTSPOTS[0];

  const selectWalkthroughStep = (idx) => {
    setActiveTechIdx(idx);
    const trigger = walkthroughTriggerRef.current;
    if (trigger) {
      const targetProgress = (idx + 0.15) / DEVICES_SHOWCASE.length;
      const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const desktopStory = window.matchMedia('(min-width: 961px)').matches;

      const ctx = gsap.context(() => {
        // 1. Dark Cath Lab Hero entrance + scroll parallax
        gsap.fromTo(
          '.tech-hero-enter',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        gsap.to('.tech-hero-rings', {
          rotation: 36,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.tech-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });

        // 2. Pinned Scroll-Driven 5-System Walkthrough on Desktop
        const walkthrough = root.querySelector('.tech-walkthrough-section');
        if (walkthrough && desktopStory) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: walkthrough,
              start: 'top top',
              end: `+=${DEVICES_SHOWCASE.length * 560}`,
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                walkthroughTriggerRef.current = self;
                const idx = Math.min(
                  DEVICES_SHOWCASE.length - 1,
                  Math.floor(self.progress * DEVICES_SHOWCASE.length)
                );
                setActiveTechIdx((prev) => (prev === idx ? prev : idx));
              },
            },
          });
          walkthroughTriggerRef.current = tl.scrollTrigger;
          tl.fromTo(
            '.tech-walk-progress-fill',
            { scaleY: 0 },
            { scaleY: 1, duration: 1, ease: 'none' },
            0
          ).fromTo(
            '.tech-walk-plate',
            { y: 24, scale: 0.95 },
            { y: -12, scale: 1.03, duration: 1, ease: 'none' },
            0
          );
        } else {
          walkthroughTriggerRef.current = null;
        }

        // 3. Blueprint section scrub reveal
        gsap.fromTo(
          '.tech-blueprint-plate',
          { clipPath: 'inset(10% 0% 10% 0% round 18px)', scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 18px)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.tech-blueprint-section',
              start: 'top 80%',
              end: 'top 30%',
              scrub: 0.55,
            },
          }
        );

        // 4. Cath Lab closing backdrop parallax
        const ctaBg = root.querySelector('.tech-cta-bg img');
        if (ctaBg) {
          gsap.fromTo(
            ctaBg,
            { scale: 1.12, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: '.tech-cta-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      walkthroughTriggerRef.current = null;
    };
  }, []);

  return (
    <div ref={pageRef} className="ada-tech-page">
      {/* Scroll progress bar */}
      <div className="tech-scroll-bar" aria-hidden="true">
        <motion.span style={reducedMotion ? undefined : { scaleX: barScaleX }} />
      </div>

      {/* ── 1. DARK CATH LAB HERO + INTERACTIVE STRIP ── */}
      <section className="tech-hero-stage" aria-label="Cardiac technologies overview">
        <svg className="tech-hero-rings" viewBox="0 0 800 800" fill="none" aria-hidden="true">
          <circle cx="400" cy="400" r="240" stroke="rgba(126,200,240,0.09)" strokeWidth="1" />
          <circle cx="400" cy="400" r="350" stroke="rgba(240,201,117,0.08)" strokeWidth="1" strokeDasharray="8 12" />
        </svg>

        <div className="ada-container tech-hero-inner">
          <div className="tech-breadcrumb tech-hero-enter">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Cardiac Technologies</span>
          </div>

          <div className="tech-hero-top">
            <div>
              <span className="ada-meta-kicker ada-meta-kicker--light tech-hero-enter">
                {DOCTOR_PROFILE.hospital} · Interventional Cath Lab
              </span>
              <h1 className="ada-serif tech-hero-title tech-hero-enter">
                Cath Lab <em>Architecture</em>
              </h1>
            </div>
            <p className="tech-hero-lead tech-hero-enter">
              Five transcatheter valve, plaque-modification, clot-extraction, and leadless rhythm systems deployed by Dr. Praveen Chandra for minimally invasive heart care.
            </p>
          </div>

          {/* Interactive Expand-on-Hover Technology Filmstrip */}
          <div className="tech-strip-track tech-hero-enter" role="tablist" aria-label="Select cardiac platform">
            {DEVICES_SHOWCASE.map((dev, idx) => {
              const isActive = idx === activeTechIdx;
              return (
                <div
                  key={dev.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  className={`tech-strip-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveTechIdx(idx)}
                  onClick={() => selectWalkthroughStep(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectWalkthroughStep(idx);
                    }
                  }}
                >
                  <AdaImage src={dev.image} alt={dev.name} />
                  <div className="tech-strip-scrim" aria-hidden="true" />
                  <span className="tech-strip-num">0{idx + 1}</span>
                  <div className="tech-strip-caption">
                    <small>{dev.tag}</small>
                    <strong className="ada-serif">{dev.name}</strong>
                    <Link
                      to={`/service/${TECH_SERVICE_SLUGS[dev.id] || 'tavi'}`}
                      className="tech-strip-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Procedure →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. PINNED SCROLL-DRIVEN 5-SYSTEM WALKTHROUGH (LIGHT) ── */}
      <section className="tech-walkthrough-section" aria-label="Scroll-driven technology walkthrough">
        <div className="ada-container">
          <div className="tech-walk-head">
            <div>
              <span className="ada-meta-kicker">Scroll-Guided Systems · 01 — 05</span>
              <h2 className="ada-serif tech-walk-h2">
                Inside the <em>Platforms</em>
              </h2>
            </div>
            <span className="tech-walk-counter">
              0{activeTechIdx + 1} / 0{DEVICES_SHOWCASE.length}
            </span>
          </div>

          <div className="tech-walk-grid">
            <div className="tech-walk-rail-wrap">
              <div className="tech-walk-progress-track" aria-hidden="true">
                <div className="tech-walk-progress-fill" />
              </div>
              <div className="tech-walk-rail" role="tablist" aria-label="Technology sequence">
                {DEVICES_SHOWCASE.map((dev, idx) => (
                  <button
                    key={dev.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTechIdx === idx}
                    className={`tech-walk-step ${activeTechIdx === idx ? 'is-active' : ''}`}
                    onClick={() => selectWalkthroughStep(idx)}
                  >
                    <span className="tech-walk-step-num">0{idx + 1}</span>
                    <span className="tech-walk-step-name">{dev.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="tech-walk-plate">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTech.id}
                  className="tech-walk-plate-img"
                  initial={reducedMotion ? false : { opacity: 0.35, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <AdaImage src={activeTech.image} alt={activeTech.name} />
                </motion.div>
              </AnimatePresence>
              <span className="tech-walk-plate-index">0{activeTechIdx + 1}</span>
            </div>

            <div className="tech-walk-dossier">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTech.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="tech-walk-tag">{activeTech.tag}</span>
                  <h3 className="ada-serif">{activeTech.name}</h3>
                  <div className="tech-walk-spec">
                    <span>Mechanism</span>
                    <p>{activeTech.mechanism}</p>
                  </div>
                  <div className="tech-walk-spec">
                    <span>Clinical Advantage</span>
                    <p>{activeTech.benefit}</p>
                  </div>
                  <Link
                    to={`/service/${TECH_SERVICE_SLUGS[activeTech.id] || 'tavi'}`}
                    className="ada-pill-btn ada-pill-btn--dark tech-walk-cta"
                  >
                    <span>View Procedure Details</span>
                    <span className="ada-pill-icon">→</span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. INTERACTIVE ANATOMICAL BLUEPRINT (DARK NAVY) ── */}
      <section className="tech-blueprint-section" aria-label="Anatomical target zones">
        <div className="ada-container">
          <div className="tech-blueprint-head">
            <span className="ada-meta-kicker ada-meta-kicker--light">Targeted Intervention</span>
            <h2 className="ada-serif tech-blueprint-h2">
              Matched to <em>Cardiac Anatomy</em>
            </h2>
          </div>

          <div className="tech-blueprint-grid">
            <div className="tech-blueprint-list" role="tablist" aria-label="Cardiac target zones">
              {ANATOMY_HOTSPOTS.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  role="tab"
                  aria-selected={activeZoneIdx === idx}
                  className={`tech-blueprint-btn ${activeZoneIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveZoneIdx(idx)}
                >
                  <div className="tech-bp-btn-top">
                    <span>{spot.index}</span>
                    <small>{spot.milestone}</small>
                  </div>
                  <strong className="ada-serif">{spot.zone}</strong>
                  <p>{spot.procedure}</p>
                </button>
              ))}
            </div>

            <div className="tech-blueprint-plate">
              <div className="tech-bp-media">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeZone.id}
                    className="tech-bp-media-frame"
                    initial={reducedMotion ? false : { opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.34, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <AdaImage src={activeZone.image} alt={activeZone.procedure} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="tech-bp-info">
                <span className="tech-bp-device">{activeZone.device}</span>
                <p>{activeZone.summary}</p>
                <Link to={`/service/${activeZone.id}`} className="ada-pill-btn ada-pill-btn--light">
                  <span>Inspect Procedure</span>
                  <span className="ada-pill-icon">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CATH LAB CONSULTATION CTA ── */}
      <section className="tech-cta-section" aria-label="Procedures and appointments">
        <div className="tech-cta-bg" aria-hidden="true">
          <AdaImage src={REF_ASSETS.bannerPatients} alt="" />
        </div>
        <div className="tech-cta-scrim" aria-hidden="true" />
        <div className="ada-container tech-cta-inner">
          <span className="ada-meta-kicker ada-meta-kicker--light">{DOCTOR_PROFILE.hospital} · Gurugram</span>
          <h2 className="ada-serif">
            Minimally invasive precision,<br />
            <em>tailored to each heart.</em>
          </h2>
          <div className="tech-cta-actions">
            <Link to="/treatments" className="ada-pill-btn ada-pill-btn--light">
              <span>Explore Procedures</span>
              <span className="ada-pill-icon">→</span>
            </Link>
            <Link to="/contact" className="ada-pill-btn ada-pill-btn--outline-light">
              <span>Contact Medanta</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
