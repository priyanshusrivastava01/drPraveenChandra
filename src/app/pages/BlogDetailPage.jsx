import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../components/AdaImage';
import { DOCTOR_PROFILE } from '../data/adaData';
import { FULL_BLOG_POSTS } from '../data/blogsData';
import './BlogDetailPage.css';

gsap.registerPlugin(ScrollTrigger);

export default function BlogDetailPage({ onOpenBookModal }) {
  const { slug } = useParams();
  const post = FULL_BLOG_POSTS.find((b) => b.slug === slug) || FULL_BLOG_POSTS[0];
  const otherPosts = FULL_BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 3);
  const headings = post.blocks.filter((b) => b.type === 'h2').slice(0, 6);

  const pageRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.bdet-enter',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        const heroImg = root.querySelector('.bdet-hero-img img');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.06 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.bdet-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.55,
              },
            }
          );
        }
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [post.slug]);

  return (
    <div ref={pageRef} className="ada-bdet-page">
      <div className="bdet-scroll-bar" aria-hidden="true">
        <motion.span style={reducedMotion ? undefined : { scaleX: barScaleX }} />
      </div>

      {/* ── 1. ARTICLE HERO ── */}
      <section className="bdet-hero" aria-label={post.title}>
        <div className="ada-container">
          <div className="bdet-breadcrumb bdet-enter">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blogs">Blogs</Link>
            <span aria-hidden="true">/</span>
            <span>{post.category}</span>
          </div>

          <div className="bdet-hero-meta bdet-enter">
            <span className="bdet-cat-pill">{post.category}</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{DOCTOR_PROFILE.name}</span>
          </div>

          <h1 className="ada-serif bdet-title bdet-enter">{post.title}</h1>

          <div className="bdet-hero-img bdet-enter">
            <AdaImage src={post.image} alt={post.title} loading="eager" />
          </div>
        </div>
      </section>

      {/* ── 2. ARTICLE CONTENT + SIDEBAR ── */}
      <section className="bdet-body-section" aria-label="Article content">
        <div className="ada-container bdet-layout">
          <article className="bdet-prose">
            {post.blocks.map((block, i) => {
              if (block.type === 'h2') {
                return (
                  <h2 key={i} className="ada-serif bdet-h2">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'h3' || block.type === 'h4') {
                return (
                  <h3 key={i} className="bdet-h3">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === 'li') {
                return (
                  <p key={i} className="bdet-li">
                    <span aria-hidden="true">•</span>
                    <span>{block.text}</span>
                  </p>
                );
              }
              return (
                <p key={i} className="bdet-p">
                  {block.text}
                </p>
              );
            })}
          </article>

          <aside className="bdet-sidebar">
            {headings.length > 0 && (
              <div className="bdet-toc-card">
                <span className="bdet-side-kicker">In This Article</span>
                <ul>
                  {headings.map((h, i) => (
                    <li key={i}>{h.text}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bdet-consult-card">
              <span className="bdet-side-kicker">Clinical Consultation</span>
              <h3 className="ada-serif">{DOCTOR_PROFILE.name}</h3>
              <p>
                {DOCTOR_PROFILE.title} · {DOCTOR_PROFILE.hospital}, Gurugram.
              </p>
              <button
                type="button"
                className="ada-pill-btn ada-pill-btn--dark"
                onClick={onOpenBookModal}
              >
                <span>Book Appointment</span>
                <span className="ada-pill-icon">→</span>
              </button>
              <Link to="/blogs" className="bdet-back-link">
                ← Back to All Blogs
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ── 3. MORE ARTICLES ── */}
      <section className="bdet-more-section" aria-label="More clinical articles">
        <div className="ada-container">
          <div className="bdet-more-head">
            <div>
              <span className="ada-meta-kicker">Continue Reading</span>
              <h2 className="ada-serif bdet-more-h2">
                More Clinical <em>Articles</em>
              </h2>
            </div>
            <Link to="/blogs" className="ada-pill-btn">
              <span>All Blogs</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>

          <div className="bdet-more-grid">
            {otherPosts.map((item) => (
              <Link key={item.id} to={`/blogs/${item.slug}`} className="bdet-more-card">
                <div className="bdet-more-img">
                  <AdaImage src={item.image} alt={item.title} />
                </div>
                <span className="bdet-more-cat">{item.category} · {item.readTime}</span>
                <h3 className="ada-serif">{item.title}</h3>
                <span className="bdet-more-link">Read Article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
