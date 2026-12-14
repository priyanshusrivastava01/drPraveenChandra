// Contact.jsx – Full-bleed architectural Medanta vista hero, proportional transit/map stage, diagnostic checklist & emergency triage
import { useState, useEffect, useRef } from 'react';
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
  animateProgressiveHeader,
  applyScrollColorShift,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
import { applySectionReveal } from '../../hooks/useSectionReveal';
import { CONTACT_INFO } from '../../data/doctorData';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const PRE_VISIT_DOCS = [
  { id: 'ecg', label: 'Recent 12-Lead ECG report' },
  { id: 'echo', label: '2D Echocardiogram (Echo) report & measurements' },
  { id: 'angio', label: 'Coronary Angiogram CD / DVD (if previously performed)' },
  { id: 'meds', label: 'Current prescription list & prior discharge summaries' },
];

const TRANSIT_ROUTES = [
  {
    id: 'airport',
    mode: 'Air Arrival',
    name: 'Indira Gandhi International Airport (T3)',
    distance: '~19 km · 30–35 min via NH-48',
    detail: 'Direct cab via NH-48 (~30 min). International Desk concierge assists with airport transfers and medical visa coordination.',
  },
  {
    id: 'metro',
    mode: 'Delhi Metro',
    name: 'Millennium City Centre (Yellow Line)',
    distance: '~5.2 km · 12 min auto/cab',
    detail: 'Yellow Line terminal connects Central Delhi and New Delhi Railway Station directly to the Medanta Road approach.',
  },
  {
    id: 'highway',
    mode: 'Expressway',
    name: 'NH-48 / Bakhtawar Chowk Approach',
    distance: 'Gate 1 & Cardiology OPD Wing',
    detail: 'Multi-level hospital parking available for patient families entering via CH Baktawar Singh Road, Sector 38, Gurugram.',
  },
];

export default function Contact() {
  const transitCycle = useAutoCycle(TRANSIT_ROUTES.length, 5000);
  const [checkedDocs, setCheckedDocs] = useState({});
  const pageRef = useRef(null);

  const activeRoute = TRANSIT_ROUTES[transitCycle.activeIndex];
  const completedCount = PRE_VISIT_DOCS.filter((d) => checkedDocs[d.id]).length;

  const toggleDoc = (id) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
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

        // ── 1. ARCHITECTURAL CAMPUS VISTA HERO ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.cnt-hero-bg-plate', { scale: 1.08, opacity: 0.7 }, { scale: 1, opacity: 1, duration: 0.8 }, 0)
          .fromTo('.cnt-hero-kicker', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42 }, 0.04)
          .fromTo(
            '.cnt-main-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.036 },
            0.08
          )
          .fromTo('.cnt-main-lead', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42 }, 0.18)
          .fromTo('.cnt-hero-actions > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.06 }, 0.24)
          .fromTo('.cnt-fact-box', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06 }, 0.3);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.cnt-hero-stage',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.cnt-hero-bg-plate', { scale: 1.08, yPercent: 6, ease: 'none' }, 0)
          .to('.cnt-quick-facts', { scale: 0.96, y: 20, ease: 'none' }, 0);

        // ── 2. TRANSIT HUB & PROPORTIONAL MAP ──
        const hubSec = scopeEl.querySelector('.cnt-hub-stage');
        animateProgressiveHeader(hubSec);
        applyScrollColorShift(hubSec, {
          fromGradient: 'linear-gradient(180deg, #ffffff 0%, #f6f4ef 100%)',
          toGradient: 'linear-gradient(180deg, #eef6fd 0%, #e7f2f8 100%)',
          accentSelector: '.transit-dist-mono',
          fromAccent: '#097c7c',
          toAccent: '#005b94',
        });

        revealCleanups.push(applySectionReveal(hubSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 3. PRE-VISIT CHECKLIST & INTERNATIONAL CARE ──
        const prepSec = scopeEl.querySelector('.cnt-prep-stage');
        animateProgressiveHeader(prepSec);
        applyScrollColorShift(prepSec, {
          fromGradient: 'linear-gradient(180deg, #f5f9fd 0%, #ffffff 100%)',
          toGradient: 'linear-gradient(180deg, #eaf6f3 0%, #f3f9fe 100%)',
        });
        revealCleanups.push(applySectionReveal(prepSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 4. 24/7 EMERGENCY FINALE ──
        const emgSec = scopeEl.querySelector('.cnt-emergency-band');
        applyScrollColorShift(emgSec, {
          fromGradient: 'linear-gradient(155deg, #05223a 0%, #083d66 60%, #0a5870 100%)',
          toGradient: 'linear-gradient(155deg, #082e4d 0%, #0a5172 60%, #0d7279 100%)',
        });
        revealCleanups.push(applySectionReveal(emgSec, { enterFrom: 'up', stagger: 0.05 }));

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

  return (
    <div ref={pageRef} className="contact-root">
      {/* ── 1. ARCHITECTURAL FULL-BLEED CAMPUS VISTA HERO (NON-SPLIT) ── */}
      <section className="section cnt-hero-stage" aria-label="Medanta OPD Contact">
        <div className="cnt-hero-bg-plate" aria-hidden="true">
          <ResponsiveImage
            src="/images/medical/medanta-gurugram-facility.webp"
            alt=""
            priority
            objectFit="cover"
            objectPosition="center"
            sizes="100vw"
          />
          <div className="cnt-hero-bg-scrim" />
        </div>
        <SectionBackground variant="cardiac-chamber" theme="dark" focalX={0.5} focalY={0.45} />

        <div className="container cnt-z1 cnt-hero-shell">
          <div className="cnt-hero-headline-wrap">
            <div className="cnt-hero-kicker">
              {CONTACT_INFO.hospital} · Sector 38, Gurugram
            </div>
            <SplitHeading as="h1" className="cnt-main-title" text="OPD Consultations & Hospital Access" />
            <p className="cnt-main-lead">
              Schedule outpatient appointments, complex coronary reviews, or angiogram second opinions directly with Padma Shri Dr. Praveen Chandra.
            </p>
            <div className="cnt-hero-actions">
              <AppointmentButton variant="white" size="lg" label="Book Appointment" />
              <a href={`tel:${CONTACT_INFO.phones[0]}`} className="btn-clinical btn-clinical--ghost-light tabular-nums">
                Call {CONTACT_INFO.phones[0]}
              </a>
            </div>
          </div>

          <dl className="cnt-quick-facts">
            <div className="cnt-fact-box">
              <dt>Direct OPD Lines</dt>
              <dd className="tabular-nums">
                <a href={`tel:${CONTACT_INFO.phones[0]}`}>{CONTACT_INFO.phones[0]}</a>
                {' · '}
                <a href={`tel:${CONTACT_INFO.phones[1]}`}>{CONTACT_INFO.phones[1]}</a>
              </dd>
            </div>
            <div className="cnt-fact-box">
              <dt>Clinical Email</dt>
              <dd>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </dd>
            </div>
            <div className="cnt-fact-box">
              <dt>24/7 Cardiac Emergency</dt>
              <dd className="tabular-nums">
                Helpline {CONTACT_INFO.emergencyLine} · {CONTACT_INFO.hospitalBoard}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── 2. CAMPUS TRANSIT BAR & PROPORTIONAL INTERACTIVE MAP ── */}
      <section className="section cnt-hub-stage" aria-label="Campus Location and Transit">
        <SectionBackground variant="vascular-flow" theme="light" />

        <div className="container cnt-z1">
          <div className="cnt-hub-top">
            <div>
              <div className="section-kicker">Campus Location &amp; Directions</div>
              <SplitHeading as="h2" className="section-heading" text="Medanta – The Medicity, Gurugram" />
            </div>
            <p className="cnt-address-inline">
              <strong>{CONTACT_INFO.division}</strong> · {CONTACT_INFO.address}
            </p>
          </div>

          <div className="cnt-transit-stage">
            <div className="transit-tab-bar" role="tablist" aria-label="Arrival routes">
              {TRANSIT_ROUTES.map((route, idx) => {
                const isActive = transitCycle.activeIndex === idx;
                return (
                  <button
                    key={route.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`transit-tab-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => transitCycle.selectIndex(idx)}
                  >
                    <span>{route.mode}</span>
                    {isActive && (
                      <div className="cycle-progress-track" style={{ marginTop: '0.35rem' }}>
                        <div
                          key={`tr-prog-${transitCycle.cycleKey}`}
                          className="cycle-progress-bar"
                          style={{ animationDuration: '5s' }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoute.id}
                className="transit-detail-open"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
              >
                <div>
                  <span className="transit-dist-mono tabular-nums">{activeRoute.distance}</span>
                  <h3>{activeRoute.name}</h3>
                </div>
                <p>{activeRoute.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="cnt-map-frame">
            <iframe
              title="Medanta – The Medicity, Sector 38, Gurugram Location Map"
              src="https://maps.google.com/maps?q=Medanta%20The%20Medicity%20Sector%2038%20Gurugram&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── 3. DIAGNOSTIC CHECKLIST & GLOBAL CARE COORDINATION ── */}
      <section className="section cnt-prep-stage" aria-label="Consultation Checklist">
        <SectionBackground variant="valve-harmonics" theme="light" />

        <div className="container cnt-z1">
          <div className="cnt-prep-head">
            <div>
              <div className="section-kicker">Patient Preparation</div>
              <SplitHeading as="h2" className="section-heading" text="Diagnostic Records Checklist" />
            </div>
            <p className="section-lead tabular-nums">
              Reports to carry for your outpatient evaluation ({completedCount} / {PRE_VISIT_DOCS.length} ready).
            </p>
          </div>

          <div className="cnt-checklist-grid">
            {PRE_VISIT_DOCS.map((doc) => {
              const checked = !!checkedDocs[doc.id];
              return (
                <button
                  key={doc.id}
                  type="button"
                  className={`cnt-check-row ${checked ? 'is-checked' : ''}`}
                  onClick={() => toggleDoc(doc.id)}
                  aria-pressed={checked}
                >
                  <span className="cnt-checkbox-square" aria-hidden="true">
                    {checked ? '✓' : ''}
                  </span>
                  <span>{doc.label}</span>
                </button>
              );
            })}
          </div>

          <div className="cnt-intl-banner">
            <div>
              <h3>Outstation &amp; International Patient Coordination</h3>
              <p>
                Assistance with prior angiogram film review, visa letters, airport transfers from IGI Airport, and remote follow-up via Medanta eClinic.
              </p>
            </div>
            <div className="cnt-intl-actions">
              <AppointmentButton variant="primary" size="md" label="Schedule Evaluation" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="btn-clinical btn-clinical--secondary">
                Email OPD Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. 24/7 EMERGENCY TRIAGE CLOSING STAGE ── */}
      <section className="section cnt-emergency-band" aria-label="24/7 Emergency Heart Line">
        <HeartAnimation variant="ecg" color="#f0c975" />
        <SectionBackground variant="footer-horizon" theme="dark" />
        <div className="container cnt-z1">
          <div className="cnt-emergency-center">
            <span className="cnt-emg-kicker">Acute Chest Pain or Suspected Heart Attack</span>
            <h2 className="tabular-nums">24/7 Medanta Emergency Helpline: Dial {CONTACT_INFO.emergencyLine}</h2>
            <p>Immediate catheter lab triage for Acute Myocardial Infarction &amp; Emergency Angioplasty.</p>
            <a href={`tel:${CONTACT_INFO.emergencyLine}`} className="btn-clinical btn-clinical--white tabular-nums">
              Call Emergency {CONTACT_INFO.emergencyLine}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
