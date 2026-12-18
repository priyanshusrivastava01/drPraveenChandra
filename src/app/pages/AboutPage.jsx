import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../components/AdaImage';
import {
  CLINICAL_MILESTONES,
  DOCTOR_PROFILE,
  FELLOWSHIPS,
  QUALIFICATIONS,
  REF_ASSETS,
} from '../data/adaData';
import { ACHIEVEMENTS } from '../../data/doctorData';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

const HONORS_LIST = ACHIEVEMENTS.slice(0, 6);

export default function AboutPage({ onOpenBookModal }) {
  const pageRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const spineProgress = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Dossier header & portrait entrance
        gsap.fromTo(
          '.bio-enter',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        // Subtle portrait parallax on scroll
        gsap.fromTo(
          '.bio-portrait-frame img',
          { scale: 1.06, y: 0 },
          {
            scale: 1,
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bio-dossier-section',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );

        // 2. Vertical biography timeline spine & milestone cards
        const spineFill = root.querySelector('.bio-spine-fill');
        if (spineFill) {
          gsap.fromTo(
            spineFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.bio-timeline-list',
                start: 'top 75%',
                end: 'bottom 55%',
                scrub: 0.55,
              },
            }
          );
        }

        root.querySelectorAll('.bio-chapter-row').forEach((row) => {
          const media = row.querySelector('.bio-chapter-photo');
          gsap.fromTo(
            row,
            { y: 28, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                end: 'top 48%',
                scrub: 0.5,
              },
            }
          );

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: 'inset(10% 0% 10% 0% round 12px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 12px)',
                ease: 'none',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 85%',
                  end: 'top 42%',
                  scrub: 0.55,
                },
              }
            );
          }
        });

        // 3. Education & Fellowships staggered scrub
        gsap.fromTo(
          '.bio-edu-item',
          { x: -24, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bio-education-section',
              start: 'top 82%',
              end: 'center 52%',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(
          '.bio-fellow-card',
          { y: 22, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bio-fellowships-grid',
              start: 'top 84%',
              end: 'center 55%',
              scrub: 0.5,
            },
          }
        );

        // 4. Honors & Recognition ledger rows
        gsap.fromTo(
          '.bio-honor-row',
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bio-honors-list',
              start: 'top 85%',
              end: 'bottom 65%',
              scrub: 0.5,
            },
          }
        );
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="ada-bio-page">
      {/* Subtle vertical scroll indicator along left edge on desktop */}
      <div className="bio-page-progress" aria-hidden="true">
        <motion.span style={reducedMotion ? undefined : { scaleY: spineProgress }} />
      </div>

      {/* ── 1. DOCTOR BIOGRAPHY DOSSIER ── */}
      <section className="bio-dossier-section" aria-label="Doctor Biography">
        <div className="ada-container">
          <div className="bio-breadcrumb bio-enter">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About Dr. Praveen Chandra</span>
          </div>

          <div className="bio-dossier-grid">
            <div className="bio-portrait-col bio-enter">
              <div className="bio-portrait-frame">
                <AdaImage
                  src={REF_ASSETS.heroRightPortrait}
                  alt={DOCTOR_PROFILE.name}
                  loading="eager"
                  objectPosition="center 15%"
                />
              </div>

              <dl className="bio-quick-facts">
                <div>
                  <dt>Current Position</dt>
                  <dd>{DOCTOR_PROFILE.title}</dd>
                </div>
                <div>
                  <dt>Institution</dt>
                  <dd>{DOCTOR_PROFILE.hospital}, Gurugram</dd>
                </div>
                <div>
                  <dt>National Honor</dt>
                  <dd>{DOCTOR_PROFILE.award}</dd>
                </div>
                <div>
                  <dt>Clinical Experience</dt>
                  <dd>{DOCTOR_PROFILE.experience} (Since 1992)</dd>
                </div>
                <div>
                  <dt>Research</dt>
                  <dd>{DOCTOR_PROFILE.publications} Scientific Papers &amp; Reviews</dd>
                </div>
              </dl>
            </div>

            <div className="bio-narrative-col">
              <span className="ada-meta-kicker bio-enter">Biography &amp; Clinical Profile</span>
              <h1 className="ada-serif bio-headline bio-enter">
                {DOCTOR_PROFILE.name}
              </h1>
              <p className="bio-subrole bio-enter">
                {DOCTOR_PROFILE.title} · {DOCTOR_PROFILE.hospital}
              </p>

              <div className="bio-prose bio-enter">
                <p>{DOCTOR_PROFILE.bio}</p>
                <p>
                  {DOCTOR_PROFILE.tagline}. Over three decades of dedicated interventional practice,
                  he has helped shape non-surgical structural heart and complex coronary care in India,
                  combining catheter-based precision with multidisciplinary Heart Team decision-making.
                </p>
              </div>

              <div className="bio-dossier-actions bio-enter">
                <button
                  type="button"
                  className="ada-pill-btn ada-pill-btn--dark"
                  onClick={onOpenBookModal}
                >
                  <span>Book Consultation</span>
                  <span className="ada-pill-icon">→</span>
                </button>
                <a
                  href={DOCTOR_PROFILE.medantaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ada-pill-btn"
                >
                  <span>Official Medanta Profile</span>
                  <span className="ada-pill-icon">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. MEDICAL EDUCATION & INTERNATIONAL FELLOWSHIPS ── */}
      <section className="bio-education-section" aria-label="Education and Fellowships">
        <div className="ada-container">
          <div className="bio-section-intro">
            <span className="ada-meta-kicker ada-meta-kicker--light">Academic Training</span>
            <h2 className="ada-serif bio-section-h2 bio-section-h2--light">
              Education &amp; <em>Global Fellowships</em>
            </h2>
          </div>

          <div className="bio-edu-layout">
            <div className="bio-edu-col">
              <h3 className="bio-col-label">Medical Degrees</h3>
              <div className="bio-edu-list">
                {QUALIFICATIONS.map((q) => (
                  <article key={q.degree} className="bio-edu-item">
                    <span className="bio-edu-year">{q.year}</span>
                    <div>
                      <h4 className="ada-serif">{q.degree} — {q.field}</h4>
                      <p>{q.institution}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="bio-fellows-col">
              <h3 className="bio-col-label">International Fellowships</h3>
              <div className="bio-fellowships-grid">
                {FELLOWSHIPS.map((f) => (
                  <article key={f.short} className="bio-fellow-card">
                    <strong className="ada-serif">{f.short}</strong>
                    <span>{f.full}</span>
                    <small>{f.region}</small>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. INSTITUTIONAL CAREER TIMELINE (VERTICAL BIOGRAPHY SPINE) ── */}
      <section className="bio-timeline-section" aria-label="Career Positions Since 1992">
        <div className="ada-container">
          <div className="bio-section-intro">
            <span className="ada-meta-kicker">1992 – Present</span>
            <h2 className="ada-serif bio-section-h2">
              Institutional <em>Leadership</em>
            </h2>
          </div>

          <div className="bio-timeline-list">
            <div className="bio-spine-track" aria-hidden="true">
              <div className="bio-spine-fill" />
            </div>

            {CLINICAL_MILESTONES.map((era) => (
              <article key={era.period} className="bio-chapter-row">
                <div className="bio-chapter-meta">
                  <span className="bio-chapter-dot" aria-hidden="true" />
                  <span className="bio-chapter-period">{era.period}</span>
                  <h3 className="ada-serif">{era.institution}</h3>
                  <p className="bio-chapter-role">{era.role}</p>
                  <p className="bio-chapter-desc">{era.description}</p>
                </div>
                <div className="bio-chapter-photo">
                  <AdaImage
                    src={era.photo}
                    alt={`${era.role} at ${era.institution}`}
                    objectPosition="center 20%"
                  />
                  <span className="bio-chapter-caption">{era.caption}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. HONORS, AWARDS & CLINICAL FIRSTS ── */}
      <section className="bio-honors-section" aria-label="Honors and Milestones">
        <div className="ada-container">
          <div className="bio-section-intro">
            <span className="ada-meta-kicker ada-meta-kicker--light">Awards &amp; Recognition</span>
            <h2 className="ada-serif bio-section-h2 bio-section-h2--light">
              Honors &amp; <em>Clinical Firsts</em>
            </h2>
          </div>

          <div className="bio-honors-list">
            {HONORS_LIST.map((item, idx) => (
              <article key={item.id} className="bio-honor-row">
                <span className="bio-honor-idx">0{idx + 1}</span>
                <span className="bio-honor-year">{item.year}</span>
                <div className="bio-honor-main">
                  <h3 className="ada-serif">{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="bio-honor-cat">{item.category}</span>
              </article>
            ))}
          </div>

          <div className="bio-honors-footer">
            <button
              type="button"
              className="ada-pill-btn ada-pill-btn--light"
              onClick={onOpenBookModal}
            >
              <span>Request Consultation</span>
              <span className="ada-pill-icon">→</span>
            </button>
            <Link to="/treatments" className="ada-pill-btn ada-pill-btn--outline-light">
              <span>View Procedures</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
