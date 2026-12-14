// Treatments.jsx – Non-split procedural specimen hero, directory tabs, alternating asymmetric catalog bands & surgical duel
import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppointmentButton from '../../components/common/AppointmentButton';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SplitHeading from '../../components/motion/SplitHeading';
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
import { TREATMENTS, CONTACT_INFO } from '../../data/doctorData';
import './Treatments.css';

gsap.registerPlugin(ScrollTrigger);

const HERO_INDEX_ITEMS = [
  { id: 'tavi', index: '01', label: 'TAVI / TAVR', treatmentIndex: 0 },
  { id: 'mitraclip', index: '02', label: 'MitraClip TEER', treatmentIndex: 1 },
  { id: 'angioplasty', index: '03', label: 'Complex PCI & IVL', treatmentIndex: 2 },
  { id: 'acute-mi', index: '04', label: 'Acute MI Primary PCI', treatmentIndex: 3 },
  { id: 'pacemaker', index: '05', label: 'Leadless Pacemaker', treatmentIndex: 6 },
];

const COMPARISON_PARAMS = [
  {
    id: 'access',
    label: 'Access',
    param: 'Access & Incision',
    surgery: 'Full sternotomy chest incision with surgical rib spreading',
    catheter: 'Femoral groin micro-puncture (pinhole access, zero chest scar)',
  },
  {
    id: 'bypass',
    label: 'Bypass',
    param: 'Cardiopulmonary Bypass',
    surgery: 'Requires heart-lung machine to arrest the heart during surgery',
    catheter: 'Performed on a beating heart without cardiopulmonary bypass',
  },
  {
    id: 'anesthesia',
    label: 'Anesthesia',
    param: 'Anesthesia Protocol',
    surgery: 'Deep general anesthesia requiring mechanical endotracheal ventilation',
    catheter: 'Local anesthesia with conscious twilight sedation in most candidates',
  },
  {
    id: 'stay',
    label: 'Hospital Stay',
    param: 'Typical Hospital Stay',
    surgery: '7 to 14 days including intensive care recovery',
    catheter: 'Commonly 48 to 72 hours for uncomplicated catheter procedures',
  },
  {
    id: 'recovery',
    label: 'Recovery',
    param: 'Mobilization & Return',
    surgery: '2 to 3 months of restricted sternal bone healing and physical care',
    catheter: 'Ambulation within 24 hours; fast return to daily activities',
  },
  {
    id: 'safety',
    label: 'High-Risk',
    param: 'High-Risk / Elderly Patients',
    surgery: 'Often prohibitive or high risk due to age, frailty, or co-morbidities',
    catheter: 'Gold standard established therapy evaluated by the Heart Team',
  },
];

export default function Treatments() {
  const location = useLocation();
  const pageRef = useRef(null);

  const procedureCycle = useAutoCycle(TREATMENTS.length, 6200);
  const compCycle = useAutoCycle(COMPARISON_PARAMS.length, 4800);

  const [compareView, setCompareView] = useState('interactive');

  const activeProcedure = TREATMENTS[procedureCycle.activeIndex];
  const activeComp = COMPARISON_PARAMS[compCycle.activeIndex];
  const { selectIndex: selectProcedureIndex } = procedureCycle;

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const matchedIdx = TREATMENTS.findIndex((t) => t.id === id);
    if (matchedIdx !== -1) {
      selectProcedureIndex(matchedIdx);
    }
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [location.hash, selectProcedureIndex]);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    const revealCleanups = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // ── 0. UNIFIED SECTION-OVERLAP CURTAIN STACK (including individual catalog bands) ──
        initSectionOverlapTransitions(
          scopeEl,
          ':scope > section:not(.trt-catalog-stage), .trt-catalog-intro-band, .trt-band-shell'
        );

        // ── 1. HERO — Centered masthead + converging 3-frame procedural showcase ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.trt-hero-kicker', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.02)
          .fromTo(
            '.trt-hero-headline .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.54, stagger: 0.036 },
            0.06
          )
          .fromTo('.trt-hero-lead', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.18)
          .fromTo('.trt-hero-actions > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.06 }, 0.24)
          .fromTo('.trt-triad-main', { scale: 0.92, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.65 }, 0.16)
          .fromTo('.trt-triad-wing--left', { x: -48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.56 }, 0.22)
          .fromTo('.trt-triad-wing--right', { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.56 }, 0.22)
          .fromTo('.trt-index-item', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.04 }, 0.32);

        animateNumericCounters('.trt-counter-val', {
          trigger: '.treatments-hero-monument',
          start: 'top 95%',
          delay: 0.32,
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.treatments-hero-monument',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.trt-triad-main', { scale: 0.94, y: 30, ease: 'none' }, 0)
          .to('.trt-triad-wing--left', { scale: 1.05, x: -24, y: -14, ease: 'none' }, 0)
          .to('.trt-triad-wing--right', { scale: 1.05, x: 24, y: -14, ease: 'none' }, 0);

        // ── 2. DIRECTORY — Progressive header, shrinking specimen plate & color shift ──
        const dirSec = scopeEl.querySelector('.trt-directory-stage');
        animateProgressiveHeader(dirSec);
        applyScrollColorShift(dirSec, {
          fromGradient: 'linear-gradient(180deg, #f4f9fe 0%, #eaf6f3 100%)',
          toGradient: 'linear-gradient(180deg, #e1eef9 0%, #eff7f5 100%)',
          accentSelector: '.dir-rail-num',
          fromAccent: '#005b94',
          toAccent: '#097c7c',
        });

        revealCleanups.push(applySectionReveal(dirSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 3. CATALOG INTRO BAND ──
        const introBand = scopeEl.querySelector('.trt-catalog-intro-band');
        animateProgressiveHeader(introBand);
        applyScrollColorShift(introBand, {
          fromBg: '#ffffff',
          toBg: '#f3f9fe',
        });
        revealCleanups.push(applySectionReveal(introBand, { enterFrom: 'up', stagger: 0.05 }));

        // ── 4. CATALOG BANDS — Complementary color shifts + per-band reveal ──
        const iceBands = gsap.utils.toArray('.trt-band-shell--ice');
        iceBands.forEach((b) => {
          applyScrollColorShift(b, { fromBg: '#f5f9fd', toBg: '#e4f0fa', accentSelector: '.trt-cat-meta', fromAccent: '#005b94', toAccent: '#097c7c' });
          revealCleanups.push(applySectionReveal(b, { enterFrom: 'up', stagger: 0.05 }));
        });
        const whiteBands = gsap.utils.toArray('.trt-band-shell--white');
        whiteBands.forEach((b) => {
          applyScrollColorShift(b, { fromBg: '#ffffff', toBg: '#f0f7fc' });
          revealCleanups.push(applySectionReveal(b, { enterFrom: 'up', stagger: 0.05 }));
        });
        const stoneBands = gsap.utils.toArray('.trt-band-shell--stone');
        stoneBands.forEach((b) => {
          applyScrollColorShift(b, { fromBg: '#f6f4ef', toBg: '#eaf3fa' });
          revealCleanups.push(applySectionReveal(b, { enterFrom: 'up', stagger: 0.05 }));
        });
        const sapphireBands = gsap.utils.toArray('.trt-band-shell--sapphire');
        sapphireBands.forEach((b) => {
          applyScrollColorShift(b, {
            fromGradient: 'linear-gradient(155deg, #05223a 0%, #083d66 60%, #0a5870 100%)',
            toGradient: 'linear-gradient(155deg, #04192b 0%, #094c6e 60%, #0d6d76 100%)',
          });
          revealCleanups.push(applySectionReveal(b, { enterFrom: 'up', stagger: 0.05 }));
        });

        const stackedFeatures = gsap.utils.toArray('.trt-stacked-feature');
        stackedFeatures.forEach((panel) => {
          revealCleanups.push(applySectionReveal(panel, { enterFrom: 'up', stagger: 0.05 }));
        });

        const duoSpreads = gsap.utils.toArray('.trt-duo-spread');
        duoSpreads.forEach((spread) => {
          revealCleanups.push(applySectionReveal(spread, { enterFrom: 'up', stagger: 0.05 }));
        });

        // ── 5. COMPARISON STAGE & APPOINTMENT BANNER ──
        const cmpSec = scopeEl.querySelector('.trt-compare-stage');
        animateProgressiveHeader(cmpSec);
        applyScrollColorShift(cmpSec, {
          fromGradient: 'linear-gradient(180deg, #f6f4ef 0%, #ffffff 100%)',
          toGradient: 'linear-gradient(180deg, #edf4fa 0%, #f5f9fd 100%)',
        });
        revealCleanups.push(applySectionReveal(cmpSec, { enterFrom: 'up', stagger: 0.05 }));

        const apptSec = scopeEl.querySelector('.trt-appointment-banner');
        applyScrollColorShift(apptSec, {
          fromGradient: 'linear-gradient(155deg, #05223a 0%, #083d66 60%, #0a5870 100%)',
          toGradient: 'linear-gradient(155deg, #07385c 0%, #0a5275 60%, #0c747a 100%)',
        });
        revealCleanups.push(applySectionReveal(apptSec, { enterFrom: 'up', stagger: 0.05 }));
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
        const compTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.trt-comp-content',
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.46,
            invalidateOnRefresh: true,
          },
        });

        if (compareView === 'interactive') {
          compTl
            .fromTo('.comp-param-bar', { y: 20, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.3 }, 0)
            .fromTo('.comp-duel-col:first-child', { x: -48, scale: 0.94, opacity: 0.3 }, { x: 0, scale: 1, opacity: 1, duration: 0.4 }, 0.06)
            .fromTo('.comp-duel-col.is-catheter', { x: 48, scale: 1.05, opacity: 0.3 }, { x: 0, scale: 1, opacity: 1, duration: 0.4 }, 0.08)
            .fromTo('.comp-duel-divider', { scale: 0.55, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.32 }, 0.14);
        } else {
          compTl.fromTo('.trt-table-open', { scale: 0.94, y: 24, opacity: 0.3 }, { scale: 1, y: 0, opacity: 1, duration: 0.44 }, 0);
        }
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [compareView]);

  const taviProc = TREATMENTS[0];
  const mitraProc = TREATMENTS[1];
  const pciProc = TREATMENTS[2];
  const acuteProc = TREATMENTS[3];
  const bmvProc = TREATMENTS[4];
  const peripheralProc = TREATMENTS[5];
  const leadlessProc = TREATMENTS[6];

  return (
    <div ref={pageRef} className="treatments-root">
      {/* ── 1. NON-SPLIT PROCEDURAL SPECIMEN TRIAD HERO ── */}
      <section className="treatments-hero-monument" aria-label="Cardiology Treatments Overview">
        <SectionBackground variant="vascular-flow" theme="light" focalX={0.5} focalY={0.48} />

        <div className="container trt-z1">
          <div className="trt-hero-top">
            <div className="trt-hero-kicker">
              Catheter Interventions · Non-Surgical Valve &amp; Coronary Care
            </div>
            <SplitHeading
              as="h1"
              className="trt-hero-headline"
              text="Precision Catheter Therapies"
            />
            <p className="trt-hero-lead">
              Minimally invasive procedures for aortic stenosis, mitral regurgitation, and complex coronary disease — performed on a beating heart without sternotomy.
            </p>
            <div className="trt-hero-actions">
              <AppointmentButton variant="primary" size="lg" label="Book Procedure Evaluation" />
              <a href={`tel:${CONTACT_INFO.phones[0]}`} className="btn-clinical btn-clinical--secondary tabular-nums">
                Call {CONTACT_INFO.phones[0]}
              </a>
            </div>
          </div>

          <div className="trt-hero-visual-stage">
            <div className="trt-triad-wing trt-triad-wing--left" aria-hidden="true">
              <div className="trt-triad-wing-media">
                <ResponsiveImage
                  src="/images/illustrations/mitraclip-repair-diagram.webp"
                  alt=""
                  objectFit="cover"
                  sizes="280px"
                />
              </div>
              <span>MitraClip TEER</span>
            </div>

            <div className="trt-triad-main">
              <div className="trt-triad-main-media">
                <ResponsiveImage
                  src="/images/treatments/valve-replacement-tavi.webp"
                  alt="Transcatheter Aortic Valve Implantation (TAVI) Device"
                  priority
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 620px"
                />
              </div>
              <div className="trt-triad-readout">
                <span>Transcatheter Aortic Valve Implantation (TAVI / TAVR)</span>
                <span className="trt-metric-val trt-counter-val tabular-nums">1st in India</span>
              </div>
            </div>

            <div className="trt-triad-wing trt-triad-wing--right" aria-hidden="true">
              <div className="trt-triad-wing-media">
                <ResponsiveImage
                  src="/images/illustrations/coronary-stent-ivl.webp"
                  alt=""
                  objectFit="cover"
                  sizes="280px"
                />
              </div>
              <span>Coronary IVL &amp; PCI</span>
            </div>
          </div>

          <div className="trt-quick-index" role="navigation" aria-label="Procedure quick index">
            {HERO_INDEX_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`trt-index-item ${procedureCycle.activeIndex === item.treatmentIndex ? 'is-active' : ''}`}
                onClick={() => {
                  procedureCycle.selectIndex(item.treatmentIndex);
                  document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="tabular-nums">{item.index}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. FULL PROCEDURE DIRECTORY (NON-SPLIT, FULL-WIDTH VISUAL + PROTOCOL BAR) ── */}
      <section className="section trt-directory-stage" id="directory" aria-label="Full Procedure Directory">
        <SectionBackground variant="cardiac-chamber" theme="light" focalX={0.5} focalY={0.48} />

        <div className="container trt-z1">
          <div className="trt-stage-header dir-section-header">
            <div>
              <div className="section-kicker">Full Procedure Directory</div>
              <SplitHeading as="h2" className="section-heading" text="Clinical Catheter Protocols" />
            </div>
            <p className="section-lead">
              Select any of the 7 procedures to inspect indications and device design.
            </p>
          </div>

          <div className="dir-horizontal-tabs" role="tablist" aria-label="Procedures list">
            {TREATMENTS.map((proc, idx) => {
              const isActive = procedureCycle.activeIndex === idx;
              return (
                <button
                  key={proc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dir-h-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => procedureCycle.selectIndex(idx)}
                >
                  <div className="dir-h-top">
                    <span className="dir-rail-num tabular-nums">0{idx + 1}</span>
                    {proc.pioneer && <span className="dir-rail-badge">1st</span>}
                  </div>
                  <span className="dir-rail-title">{proc.name}</span>
                  {isActive && (
                    <div className="cycle-progress-track" style={{ marginTop: '0.45rem' }}>
                      <div
                        key={`proc-prog-${procedureCycle.cycleKey}`}
                        className="cycle-progress-bar"
                        style={{ animationDuration: '6.2s' }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProcedure.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="dir-stage-plate">
                <div className="dir-wide-visual">
                  <ResponsiveImage
                    src={activeProcedure.image}
                    alt={activeProcedure.fullName}
                    priority
                    objectFit="cover"
                    sizes="(max-width: 900px) 92vw, 900px"
                  />
                </div>
              </div>

              <div className="dir-protocol-bar">
                <div className="dir-protocol-grid">
                  <div>
                    <div className="dir-card-meta">
                      <span>{activeProcedure.category}</span>
                      {activeProcedure.pioneer && (
                        <>
                          <span> · </span>
                          <span className="dir-meta-gold">{activeProcedure.pioneerLabel}</span>
                        </>
                      )}
                    </div>
                    <h3>{activeProcedure.fullName}</h3>
                    <p className="dir-card-desc">{activeProcedure.description}</p>
                  </div>

                  <ul className="dir-card-bullets">
                    {activeProcedure.details.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <div className="dir-card-actions">
                    <AppointmentButton
                      variant="primary"
                      size="md"
                      label={`Consult for ${activeProcedure.name.split(' ')[0]}`}
                    />
                    <div className="dir-nav-btns">
                      <button
                        type="button"
                        onClick={procedureCycle.prev}
                        aria-label="Previous procedure"
                        className="round-nav-btn"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={procedureCycle.next}
                        aria-label="Next procedure"
                        className="round-nav-btn"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── 3. ALTERNATING NON-SPLIT CLINICAL CATALOG ── */}
      <section className="trt-catalog-stage" aria-label="All Treatment Details">
        <div className="trt-catalog-intro-band">
          <div className="container trt-z1">
            <div className="trt-stage-center trt-catalog-header-row">
              <div className="section-kicker">Clinical Catalog</div>
              <SplitHeading
                as="h2"
                className="section-heading"
                text="Detailed Indications & Device Anatomy"
              />
              <p className="section-lead">
                Guided by intravascular imaging, FFR physiology, and multidisciplinary Heart Team planning.
              </p>
            </div>
          </div>
        </div>

        {/* Band A: TAVI Centered Flagship Stack */}
        <article id={taviProc.id} className="trt-band-shell trt-band-shell--ice">
          <div className="container trt-z1">
            <div className="trt-stacked-feature">
              <div className="trt-stacked-visual">
                <ResponsiveImage
                  src={taviProc.image}
                  alt={taviProc.fullName}
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 940px"
                />
              </div>
              <div className="trt-stacked-copy">
                <div className="trt-cat-meta">
                  <span className="tabular-nums">01</span>
                  <span> · </span>
                  <span>{taviProc.category}</span>
                  {taviProc.pioneer && (
                    <>
                      <span> · </span>
                      <span className="trt-meta-gold">{taviProc.pioneerLabel}</span>
                    </>
                  )}
                </div>
                <h3>{taviProc.name}</h3>
                <div className="trt-cat-sub">{taviProc.fullName}</div>
                <div className="trt-stacked-foot">
                  <div>
                    <p style={{ marginBottom: '0.85rem' }}>{taviProc.description}</p>
                    <AppointmentButton variant="primary" size="md" label="Evaluate TAVI Candidacy" />
                  </div>
                  <ul className="trt-cat-points">
                    {taviProc.details.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Band B: Asymmetric Large-Left / Compact-Right Duo — MitraClip & Complex PCI */}
        <div className="trt-band-shell trt-band-shell--white">
          <div className="container trt-z1">
            <div className="trt-duo-spread">
              {[mitraProc, pciProc].map((trt, i) => (
                <article id={trt.id} key={trt.id} className="trt-duo-col">
                  <div className="trt-duo-visual">
                    <ResponsiveImage
                      src={trt.image}
                      alt={trt.fullName}
                      objectFit="cover"
                      sizes="(max-width: 900px) 92vw, 640px"
                    />
                  </div>
                  <div className="trt-duo-copy">
                    <div className="trt-cat-meta">
                      <span className="tabular-nums">0{i + 2}</span>
                      <span> · </span>
                      <span>{trt.category}</span>
                      {trt.pioneer && (
                        <>
                          <span> · </span>
                          <span className="trt-meta-gold">{trt.pioneerLabel}</span>
                        </>
                      )}
                    </div>
                    <h3>{trt.name}</h3>
                    <div className="trt-cat-sub">{trt.fullName}</div>
                    <p>{trt.description}</p>
                    <ul className="trt-cat-points">
                      {trt.details.slice(0, 3).map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div>
                      <AppointmentButton variant="secondary" size="md" label="Evaluate Candidacy" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Band C: High-Contrast Sapphire Centered Stack — 24/7 Acute MI */}
        <article id={acuteProc.id} className="trt-band-shell trt-band-shell--sapphire">
          <SectionBackground
            variant="cine-reel"
            theme="dark"
            backdropImage="/images/doctor/dr-praveen-cath-lab.webp"
            focalX={0.5}
            focalY={0.45}
          />
          <div className="container trt-z1">
            <div className="trt-stacked-feature trt-stacked-feature--dark">
              <div className="trt-stacked-visual">
                <ResponsiveImage
                  src={acuteProc.image}
                  alt={acuteProc.fullName}
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 940px"
                />
              </div>
              <div className="trt-stacked-copy">
                <div className="trt-cat-meta trt-cat-meta--light">
                  <span className="tabular-nums">04</span>
                  <span> · </span>
                  <span>{acuteProc.category}</span>
                  {acuteProc.pioneer && (
                    <>
                      <span> · </span>
                      <span className="trt-meta-gold-light">{acuteProc.pioneerLabel}</span>
                    </>
                  )}
                </div>
                <h3>{acuteProc.name}</h3>
                <div className="trt-cat-sub trt-cat-sub--light">{acuteProc.fullName}</div>
                <div className="trt-stacked-foot">
                  <div>
                    <p style={{ marginBottom: '0.85rem' }}>{acuteProc.description}</p>
                    <AppointmentButton variant="white" size="md" label="24/7 Heart Emergency Protocol" />
                  </div>
                  <ul className="trt-cat-points trt-cat-points--light">
                    {acuteProc.details.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Band D: Reversed Asymmetric Compact-Left / Large-Right Duo — BMV & Vascular */}
        <div className="trt-band-shell trt-band-shell--stone">
          <div className="container trt-z1">
            <div className="trt-duo-spread is-reversed">
              {[bmvProc, peripheralProc].map((trt, i) => (
                <article id={trt.id} key={trt.id} className="trt-duo-col">
                  <div className="trt-duo-visual">
                    <ResponsiveImage
                      src={trt.image}
                      alt={trt.fullName}
                      objectFit="cover"
                      sizes="(max-width: 900px) 92vw, 640px"
                    />
                  </div>
                  <div className="trt-duo-copy">
                    <div className="trt-cat-meta">
                      <span className="tabular-nums">0{i + 5}</span>
                      <span> · </span>
                      <span>{trt.category}</span>
                    </div>
                    <h3>{trt.name}</h3>
                    <div className="trt-cat-sub">{trt.fullName}</div>
                    <p>{trt.description}</p>
                    <ul className="trt-cat-points">
                      {trt.details.slice(0, 3).map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div>
                      <AppointmentButton variant="secondary" size="md" label="Evaluate Candidacy" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Band E: Centered Leadless Pacing Feature */}
        <article id={leadlessProc.id} className="trt-band-shell trt-band-shell--ice">
          <div className="container trt-z1">
            <div className="trt-stacked-feature">
              <div className="trt-stacked-visual">
                <ResponsiveImage
                  src={leadlessProc.image}
                  alt={leadlessProc.fullName}
                  objectFit="cover"
                  sizes="(max-width: 900px) 92vw, 940px"
                />
              </div>
              <div className="trt-stacked-copy">
                <div className="trt-cat-meta">
                  <span className="tabular-nums">07</span>
                  <span> · </span>
                  <span>{leadlessProc.category}</span>
                </div>
                <h3>{leadlessProc.name}</h3>
                <div className="trt-cat-sub">{leadlessProc.fullName}</div>
                <div className="trt-stacked-foot">
                  <div>
                    <p style={{ marginBottom: '0.85rem' }}>{leadlessProc.description}</p>
                    <AppointmentButton variant="primary" size="md" label="Consult for Leadless Pacing" />
                  </div>
                  <ul className="trt-cat-points">
                    {leadlessProc.details.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* ── 4. SURGERY VS CATHETER COMPARISON ── */}
      <section className="section trt-compare-stage" aria-label="Catheter vs Open Surgery">
        <SectionBackground variant="valve-harmonics" theme="light" focalX={0.5} focalY={0.52} />

        <div className="container trt-z1">
          <div className="trt-stage-header trt-comp-stage-header">
            <div>
              <div className="section-kicker">Clinical Comparison</div>
              <SplitHeading
                as="h2"
                className="section-heading"
                text="Open-Heart Surgery vs. Catheter Therapy"
              />
            </div>

            <div className="trt-filter-tabs" role="tablist" aria-label="Comparison view mode">
              <button
                type="button"
                role="tab"
                aria-selected={compareView === 'interactive'}
                className={`trt-filter-tab ${compareView === 'interactive' ? 'is-active' : ''}`}
                onClick={() => setCompareView('interactive')}
              >
                Interactive Comparison
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={compareView === 'table'}
                className={`trt-filter-tab ${compareView === 'table' ? 'is-active' : ''}`}
                onClick={() => setCompareView('table')}
              >
                Full Parameter Table
              </button>
            </div>
          </div>

          <div className="trt-comp-content">
            {compareView === 'interactive' ? (
              <div className="trt-comp-interactive">
                <div className="comp-param-bar" role="tablist" aria-label="Comparison parameters">
                  {COMPARISON_PARAMS.map((item, idx) => {
                    const isActive = compCycle.activeIndex === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`comp-param-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => compCycle.selectIndex(idx)}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <div className="cycle-progress-track" style={{ marginTop: '0.4rem' }}>
                            <div
                              key={`cmp-prog-${compCycle.cycleKey}`}
                              className="cycle-progress-bar"
                              style={{ animationDuration: '4.8s' }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeComp.id}
                    className="comp-duel-stage"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="comp-duel-col">
                      <span className="comp-col-tag">Traditional Open-Heart Surgery</span>
                      <h3>{activeComp.param}</h3>
                      <p>{activeComp.surgery}</p>
                    </div>
                    <div className="comp-duel-divider" aria-hidden="true">VS</div>
                    <div className="comp-duel-col is-catheter">
                      <span className="comp-col-tag">Dr. Chandra Catheter Approach</span>
                      <h3>{activeComp.param}</h3>
                      <p>{activeComp.catheter}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="trt-table-open">
                <table className="trt-clean-table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Traditional Open Surgery</th>
                      <th>Catheter-Based Therapy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_PARAMS.map((p) => (
                      <tr key={p.id}>
                        <td className="param-cell">{p.param}</td>
                        <td className="surgery-cell">{p.surgery}</td>
                        <td className="catheter-cell">{p.catheter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 5. APPOINTMENT BANNER ── */}
      <section className="trt-appointment-banner" aria-label="Book Procedure Consultation">
        <HeartAnimation variant="ecg" />
        <div className="container trt-z1">
          <div className="trt-appointment-content">
            <div className="section-kicker section-kicker--light trt-appt-kicker">
              Medanta – The Medicity · Department of Cardiology, Gurugram
            </div>

            <SplitHeading
              as="h2"
              className="trt-appt-heading"
              text="Schedule a Specialized Valve or Coronary Consultation"
            />

            <p className="trt-appt-desc">
              Review angiograms, determine non-surgical TAVI or MitraClip eligibility, or request a specialist second opinion.
            </p>

            <div className="trt-appt-actions">
              <AppointmentButton variant="white" size="lg" label="Book OPD Consultation at Medanta" />
              <a
                href={`tel:${CONTACT_INFO.phones[0]}`}
                className="btn-clinical btn-clinical--light tabular-nums"
              >
                Direct Clinic: {CONTACT_INFO.phones[0]}
              </a>
            </div>

            <div className="trt-appt-footnote">
              <span>Emergency 24/7 Heart Hotline: <strong>Dial {CONTACT_INFO.emergencyLine}</strong></span>
              <span>·</span>
              <span>Medanta Board: <strong className="tabular-nums">{CONTACT_INFO.hospitalBoard}</strong></span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
