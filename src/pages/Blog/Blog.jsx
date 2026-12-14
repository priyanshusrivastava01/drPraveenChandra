// Blog.jsx – Proportional Broadsheet Front-Page Hero, Asymmetric Featured Monograph Duo & Paginated 6-Card Directory
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from '../../components/motion/SplitHeading';
import ResponsiveImage from '../../components/common/ResponsiveImage';
import SectionBackground from '../../components/backgrounds/SectionBackground';
import HeartAnimation from '../../components/backgrounds/HeartAnimation';
import {
  animateProgressiveHeader,
  applyScrollColorShift,
  initSectionOverlapTransitions,
} from '../../utils/motionHelpers';
import { applySectionReveal } from '../../hooks/useSectionReveal';
import { BLOG_POSTS } from '../../data/blogData';
import { CONTACT_INFO, DOCTOR } from '../../data/doctorData';
import './Blog.css';

gsap.registerPlugin(ScrollTrigger);

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const pageRef = useRef(null);

  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category).filter(Boolean))];

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const featuredPost = filteredPosts[0] || BLOG_POSTS[0];
  const listingSource = filteredPosts.length > 1 ? filteredPosts.slice(1) : filteredPosts;

  const totalPages = Math.ceil(listingSource.length / POSTS_PER_PAGE);
  const currentPosts = listingSource.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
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

        // ── 1. BROADSHEET FRONT-PAGE HERO ──
        const heroMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroMount
          .fromTo('.blog-mast-kicker', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.02)
          .fromTo(
            '.blog-hero-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.036 },
            0.06
          )
          .fromTo('.blog-hero-lead', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.16)
          .fromTo(
            '.blog-mast-plate',
            { clipPath: 'inset(0 12% 0 12% round 20px)', scale: 0.96, opacity: 0 },
            { clipPath: 'inset(0 0% 0 0% round 20px)', scale: 1, opacity: 1, duration: 0.65 },
            0.12
          )
          .fromTo('.blog-stat-box', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.06 }, 0.28);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.blog-hero-monument',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.blog-mast-plate', { scale: 0.94, y: 26, ease: 'none' }, 0)
          .to('.blog-hero-stats', { y: 18, ease: 'none' }, 0);

        // ── 2. FEATURED MONOGRAPH STAGE (OPPOSING SHRINK/GROW + COLOR SHIFT) ──
        const featSec = scopeEl.querySelector('.blog-featured-stage');
        applyScrollColorShift(featSec, {
          fromGradient: 'linear-gradient(180deg, #ffffff 0%, #f4f9fe 100%)',
          toGradient: 'linear-gradient(180deg, #eef6fd 0%, #eaf6f3 100%)',
        });

        revealCleanups.push(applySectionReveal(featSec, { enterFrom: 'up', stagger: 0.06 }));

        // ── 3. CONSULTATION CTA STAGE ──
        const ctaSec = scopeEl.querySelector('.blog-cta-ribbon');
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

  // Re-animate 6-card directory on page/category change
  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    const revealCleanups = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const listSec = scopeEl.querySelector('.blog-listing-stage');
        animateProgressiveHeader(listSec);
        applyScrollColorShift(listSec, {
          fromBg: '#f6f4ef',
          toBg: '#ebf4fb',
          accentSelector: '.blog-compact-cat-text',
          fromAccent: '#005b94',
          toAccent: '#097c7c',
        });

        const cards = gsap.utils.toArray('.blog-compact-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 38, scale: 0.91, opacity: 0.3 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '.blog-compact-grid',
                start: 'top 92%',
                end: 'top 36%',
                scrub: 0.48,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        revealCleanups.push(
          applySectionReveal(scopeEl.querySelector('.blog-listing-stage'), {
            enterFrom: 'up',
            stagger: 0.06,
          })
        );
      }, scopeEl);

      ScrollTrigger.refresh();
      return () => {
        revealCleanups.forEach((cleanup) => cleanup());
        revealCleanups.length = 0;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, [currentPage, selectedCategory]);

  return (
    <div ref={pageRef} className="blog-page-root">
      {/* ── 1. PROPORTIONAL BROADSHEET FRONT-PAGE HERO (NON-SPLIT) ── */}
      <section className="section blog-hero-monument" aria-label="Cardiology Insights & Articles">
        <SectionBackground variant="cardiac-chamber" theme="light" focalX={0.5} focalY={0.48} />

        <div className="container blog-z1 blog-hero-shell">
          <div className="blog-mast-header">
            <div className="blog-mast-kicker">
              Clinical Monograph &amp; Editorial Archive · Medanta Heart Institute
            </div>
            <SplitHeading as="h1" className="blog-hero-title" text="Comprehensive Cardiology Knowledge Base" />
            <p className="blog-hero-lead">
              Clinical guides authored by Padma Shri Dr. Praveen Chandra — covering TAVI aortic valves, MitraClip repair, Intravascular Lithotripsy (IVL), and preventive heart care.
            </p>
          </div>

          <div className="blog-mast-plate">
            <ResponsiveImage
              src="/images/publications/tavi-multidisciplinary-planning.webp"
              alt="TAVI and Structural Heart Clinical Publication"
              priority
              objectFit="cover"
              objectPosition="center"
              sizes="(max-width: 960px) 94vw, 960px"
            />
          </div>

          <div className="blog-hero-stats">
            <div className="blog-stat-box">
              <span className="blog-stat-num tabular-nums">{BLOG_POSTS.length}+</span>
              <span className="blog-stat-lbl">Clinical Articles</span>
            </div>
            <div className="blog-stat-box">
              <span className="blog-stat-num tabular-nums">30+ Yrs</span>
              <span className="blog-stat-lbl">Cath Lab Experience</span>
            </div>
            <div className="blog-stat-box">
              <span className="blog-stat-num tabular-nums">100%</span>
              <span className="blog-stat-lbl">Original Medical Prose</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TOPIC FILTER + ASYMMETRIC FEATURED CLINICAL MONOGRAPH ── */}
      <section className="section blog-featured-stage" aria-label="Featured Monograph">
        <SectionBackground variant="vascular-flow" theme="light" focalY={0.5} />

        <div className="container blog-z1">
          <div className="blog-filter-bar" role="tablist" aria-label="Filter articles by category">
            {categories.slice(0, 8).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`blog-filter-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {featuredPost && (
            <article className="blog-lead-feature">
              <div className="blog-lead-visual-duo">
                <div className="blog-lead-media">
                  <ResponsiveImage
                    src={featuredPost.image}
                    fallbackSrc="/images/publications/tavi-multidisciplinary-planning.webp"
                    alt={featuredPost.title}
                    objectFit="cover"
                    objectPosition="center"
                    sizes="(max-width: 960px) 92vw, 660px"
                  />
                </div>
                <div className="blog-lead-companion">
                  <ResponsiveImage
                    src={DOCTOR.images.cathLab}
                    alt="Dr. Praveen Chandra performing interventional procedure at Medanta Cath Lab"
                    objectFit="cover"
                    objectPosition="center 22%"
                    sizes="(max-width: 960px) 92vw, 380px"
                  />
                  <div className="blog-lead-companion-caption">
                    <span>Authored By Chairman</span>
                    <p>Padma Shri Dr. Praveen Chandra · Medanta Heart Institute</p>
                  </div>
                </div>
              </div>

              <div className="blog-lead-bar">
                <div className="blog-lead-copy">
                  <div className="blog-compact-meta">
                    <span className="blog-lead-tag">Featured Monograph</span>
                    <span>·</span>
                    {featuredPost.category && (
                      <>
                        <span className="blog-compact-cat-text">{featuredPost.category}</span>
                        <span>·</span>
                      </>
                    )}
                    <span>{featuredPost.date}</span>
                  </div>
                  <h2 className="blog-lead-title">
                    <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h2>
                </div>
                <Link to={`/blog/${featuredPost.slug}`} className="btn-clinical btn-clinical--primary">
                  Read Full Monograph →
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* ── 3. PAGINATED 6-CARD ARCHIVE DIRECTORY ── */}
      <section className="section blog-listing-stage" id="blog-articles" aria-label="All Blog Articles">
        <div className="container blog-z1">
          <div className="blog-dir-head">
            <div>
              <div className="section-kicker">Editorial Index</div>
              <SplitHeading as="h2" className="section-heading" text="Published Clinical Guides" />
            </div>
            <span className="blog-page-indicator tabular-nums">
              Page {currentPage} of {totalPages} ({listingSource.length} articles)
            </span>
          </div>

          <div className="blog-compact-grid">
            {currentPosts.map((post) => (
              <article key={post.id} className="blog-compact-card">
                <div className="blog-compact-thumb">
                  <ResponsiveImage
                    src={post.image}
                    fallbackSrc="/images/illustrations/coronary-stent-ivl.webp"
                    alt={post.title}
                    objectFit="cover"
                    objectPosition="center"
                    sizes="(max-width: 768px) 92vw, 380px"
                  />
                </div>

                <div className="blog-compact-body">
                  <div className="blog-compact-meta">
                    {post.category && (
                      <>
                        <span className="blog-compact-cat-text">{post.category}</span>
                        <span>·</span>
                      </>
                    )}
                    <span>{post.date}</span>
                  </div>
                  <h3 className="blog-compact-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <div className="blog-compact-action">
                    <Link to={`/blog/${post.slug}`} className="btn-read-full">
                      Read Full Article →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="blog-pagination" aria-label="Blog Pagination">
              <button
                type="button"
                className="pagination-btn"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  document.getElementById('blog-articles')?.scrollIntoView({ behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
              >
                ← Previous
              </button>

              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`pagination-num ${currentPage === num ? 'is-active' : ''}`}
                    onClick={() => {
                      setCurrentPage(num);
                      document.getElementById('blog-articles')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="pagination-btn"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  document.getElementById('blog-articles')?.scrollIntoView({ behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. CONSULTATION CALLOUT ── */}
      <section className="section blog-cta-ribbon" aria-label="Schedule Consultation">
        <HeartAnimation variant="ecg" color="#7dd3fc" />
        <SectionBackground variant="footer-horizon" theme="dark" />
        <div className="container blog-z1">
          <div className="blog-cta-center">
            <span className="section-kicker section-kicker--light">Medanta – The Medicity, Gurugram</span>
            <h2>Have Questions About a Complex Cardiac Condition?</h2>
            <p>Schedule an outpatient evaluation with Padma Shri Dr. Praveen Chandra at Medanta – The Medicity.</p>
            <a
              href={CONTACT_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clinical btn-clinical--white"
            >
              Book Consultation at Medanta ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
