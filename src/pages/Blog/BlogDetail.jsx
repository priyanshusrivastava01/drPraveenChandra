// BlogDetail.jsx – Vertical Reading Folio Hero, Clean Editorial Column & Proportional Related Shelf
import { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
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
import { DOCTOR, CONTACT_INFO } from '../../data/doctorData';
import './Blog.css';

gsap.registerPlugin(ScrollTrigger);

export default function BlogDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const post = BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug && p.id !== slug).slice(0, 3);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return undefined;

    const mm = gsap.matchMedia();
    const revealCleanups = [];
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        initSectionOverlapTransitions(scopeEl, ':scope > section');

        const headerMount = gsap.timeline({ defaults: { ease: 'power3.out' } });
        headerMount
          .fromTo('.blog-breadcrumbs', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0.02)
          .fromTo('.blog-detail-kicker', { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0.06)
          .fromTo(
            '.blog-detail-title .split-word-inner',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.036 },
            0.1
          )
          .fromTo('.blog-detail-meta-bar', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.2)
          .fromTo(
            '.blog-detail-specimen-card',
            { clipPath: 'inset(0 12% 0 12% round 20px)', scale: 0.96, opacity: 0 },
            { clipPath: 'inset(0 0% 0 0% round 20px)', scale: 1, opacity: 1, duration: 0.65 },
            0.14
          );

        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.blog-detail-hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          .to('.blog-detail-specimen-card', { scale: 0.94, y: 24, ease: 'none' }, 0);

        const bodySec = scopeEl.querySelector('.blog-detail-stage');
        applyScrollColorShift(bodySec, { fromBg: '#ffffff', toBg: '#f6fafd' });
        revealCleanups.push(applySectionReveal(bodySec, { enterFrom: 'up', stagger: 0.06 }));

        const relSec = scopeEl.querySelector('.blog-related-stage');
        animateProgressiveHeader(relSec);
        applyScrollColorShift(relSec, { fromBg: '#f6f4ef', toBg: '#eaf4fb' });
        revealCleanups.push(applySectionReveal(relSec, { enterFrom: 'up', stagger: 0.06 }));

        const ctaSec = scopeEl.querySelector('.blog-cta-ribbon');
        applyScrollColorShift(ctaSec, {
          fromGradient: 'linear-gradient(135deg, #094d7a 0%, #0a6394 55%, #0b6e80 100%)',
          toGradient: 'linear-gradient(135deg, #06395c 0%, #0a5875 55%, #0c787a 100%)',
        });
        revealCleanups.push(applySectionReveal(ctaSec, { enterFrom: 'up', stagger: 0.05 }));

      }, scopeEl);

      ScrollTrigger.refresh();
      return () => {
        revealCleanups.forEach((cleanup) => cleanup());
        revealCleanups.length = 0;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div ref={pageRef} className="blog-detail-root">
      {/* ── 1. VERTICAL READING FOLIO HERO (NON-SPLIT) ── */}
      <section className="section blog-detail-hero" aria-label={post.title}>
        <SectionBackground variant="vascular-flow" theme="dark" focalX={0.5} focalY={0.5} />

        <div className="container blog-z1">
          <div className="blog-detail-folio">
            <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/blog">Blog</Link>
              <span>/</span>
              <span>{post.category || 'Article'}</span>
            </nav>

            <div className="blog-detail-kicker">
              {post.category || 'Cardiology Clinical Monograph'}
            </div>
            <SplitHeading as="h1" className="blog-detail-title" text={post.title} />

            <div className="blog-detail-meta-bar">
              <div className="blog-author-chip">
                <img src={DOCTOR.images.profile} alt={DOCTOR.name} className="blog-author-avatar" />
                <div>
                  <div className="blog-author-name">{DOCTOR.name}</div>
                  <div className="blog-author-role">{DOCTOR.title}</div>
                </div>
              </div>

              <div className="blog-detail-pub-meta">
                <span>Published: {post.date}</span>
                <span>·</span>
                <span>Medanta – The Medicity, Gurugram</span>
              </div>
            </div>

            <div className="blog-detail-specimen-card">
              <ResponsiveImage
                src={post.image || '/images/illustrations/coronary-stent-ivl.webp'}
                fallbackSrc="/images/illustrations/coronary-stent-ivl.webp"
                alt={post.title}
                priority
                objectFit="cover"
                objectPosition="center"
                sizes="(max-width: 960px) 92vw, 960px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SINGLE-COLUMN READING PROSE (EXACT UNEDITED HTML) ── */}
      <section className="section blog-detail-stage">
        <div className="container blog-z1">
          <article className="blog-article-column">
            <div className="blog-exact-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

            <div className="blog-author-footer-card">
              <div>
                <h3>About {DOCTOR.name}</h3>
                <p>{DOCTOR.bio}</p>
              </div>
              <a
                href={CONTACT_INFO.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clinical btn-clinical--primary"
              >
                Book Consultation ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* ── 3. RELATED ARTICLES SHELF ── */}
      <section className="section blog-related-stage" aria-label="Related Articles">
        <div className="container blog-z1">
          <div className="blog-dir-head">
            <div>
              <div className="section-kicker">Continue Reading</div>
              <SplitHeading as="h2" className="section-heading" text="Related Clinical Guides" />
            </div>
            <Link to="/blog" className="btn-clinical btn-clinical--secondary">
              Browse All Articles →
            </Link>
          </div>

          <div className="blog-compact-grid">
            {otherPosts.map((op) => (
              <article key={op.id} className="blog-compact-card">
                <div className="blog-compact-thumb">
                  <ResponsiveImage
                    src={op.image}
                    fallbackSrc="/images/illustrations/coronary-stent-ivl.webp"
                    alt={op.title}
                    objectFit="cover"
                    objectPosition="center"
                    sizes="(max-width: 768px) 92vw, 380px"
                  />
                </div>
                <div className="blog-compact-body">
                  <div className="blog-compact-meta">
                    <span className="blog-compact-cat-text">{op.category}</span>
                    <span>·</span>
                    <span>{op.date}</span>
                  </div>
                  <h3 className="blog-compact-title">
                    <Link to={`/blog/${op.slug}`}>{op.title}</Link>
                  </h3>
                  <div className="blog-compact-action">
                    <Link to={`/blog/${op.slug}`} className="btn-read-full">
                      Read Full Article →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. BOTTOM CTA ── */}
      <section className="section blog-cta-ribbon" aria-label="Book Consultation">
        <HeartAnimation variant="ecg" color="#7dd3fc" />
        <SectionBackground variant="footer-horizon" theme="dark" />
        <div className="container blog-z1">
          <div className="blog-cta-center">
            <span className="section-kicker section-kicker--light">Medanta – The Medicity, Gurugram</span>
            <h2>Consult with Padma Shri Dr. Praveen Chandra</h2>
            <p>Specialist outpatient evaluations &amp; angiogram second opinions at Medanta – The Medicity.</p>
            <a
              href={CONTACT_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-clinical btn-clinical--white"
            >
              Schedule Consultation ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
