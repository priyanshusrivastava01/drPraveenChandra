import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AdaImage from '../components/AdaImage';
import { DOCTOR_PROFILE } from '../data/adaData';
import { FULL_BLOG_POSTS } from '../data/blogsData';
import './BlogsPage.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'TAVI & Valves', 'Complex PCI', 'Diagnostics', 'Heart Care'];
const PAGE_SIZE = 9;

export default function BlogsPage({ onOpenBookModal }) {
  const pageRef = useRef(null);
  const gridSectionRef = useRef(null);
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FULL_BLOG_POSTS.filter((b) => {
      const catMatch = selectedCat === 'All' || b.category === selectedCat;
      if (!catMatch) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q);
    });
  }, [selectedCat, searchQuery]);

  const showFeatured = currentPage === 1 && !searchQuery.trim() && filteredBlogs.length > 0;
  const leadBlog = showFeatured ? filteredBlogs[0] : null;
  const poolForGrid = showFeatured ? filteredBlogs.slice(1) : filteredBlogs;
  const totalPages = Math.max(1, Math.ceil(poolForGrid.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const gridBlogs = poolForGrid.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCategoryChange = (cat) => {
    setSelectedCat(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const goToPage = (p) => {
    setCurrentPage(p);
    if (gridSectionRef.current) {
      gridSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.blogs-enter',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );

        const featImg = root.querySelector('.blogs-featured-img');
        if (featImg) {
          gsap.fromTo(
            featImg,
            { clipPath: 'inset(8% 0% 8% 0% round 16px)', scale: 0.97 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.blogs-featured-card',
                start: 'top 86%',
                end: 'top 38%',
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
  }, [selectedCat, safePage]);

  return (
    <div ref={pageRef} className="ada-blogs-page">
      <div className="blogs-scroll-bar" aria-hidden="true">
        <motion.span style={reducedMotion ? undefined : { scaleX: barScaleX }} />
      </div>

      {/* ── 1. EDITORIAL JOURNAL HEADER ── */}
      <section className="blogs-hero-section" aria-label="Dr. Praveen Chandra Blogs">
        <div className="ada-container">
          <div className="blogs-breadcrumb blogs-enter">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Clinical Blogs</span>
          </div>

          <div className="blogs-hero-top">
            <div>
              <span className="ada-meta-kicker blogs-enter">
                Clinical Journal &amp; Insights · {DOCTOR_PROFILE.name}
              </span>
              <h1 className="ada-serif blogs-hero-title blogs-enter">
                Heart Care <em>Blogs</em> &amp;<br />Clinical Perspectives
              </h1>
            </div>
            <p className="blogs-hero-lead blogs-enter">
              Complete archive of {FULL_BLOG_POSTS.length} articles on TAVI valve replacement, complex coronary angioplasty, cardiovascular risk assessment, and diagnostic cardiology.
            </p>
          </div>

          <div className="blogs-filter-bar blogs-enter">
            <div className="blogs-filter-pills" role="tablist" aria-label="Filter blogs by topic">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCat === cat}
                  className={`blogs-filter-btn ${selectedCat === cat ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="blogs-controls-right">
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="blogs-search-input"
              />
              <span className="blogs-count">
                {filteredBlogs.length} {filteredBlogs.length === 1 ? 'Article' : 'Articles'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. FEATURED LEAD ARTICLE ── */}
      {leadBlog && (
        <section className="blogs-featured-section" aria-label="Featured article">
          <div className="ada-container">
            <article className="blogs-featured-card">
              <Link
                to={`/blogs/${leadBlog.slug}`}
                className="blogs-featured-img"
              >
                <AdaImage src={leadBlog.image} alt={leadBlog.title} loading="eager" />
              </Link>
              <div className="blogs-featured-copy">
                <div className="blogs-meta-line">
                  <span className="blogs-cat-tag">{leadBlog.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadBlog.readTime}</span>
                </div>
                <h2 className="ada-serif">{leadBlog.title}</h2>
                <p>{leadBlog.summary}</p>
                <Link
                  to={`/blogs/${leadBlog.slug}`}
                  className="ada-pill-btn ada-pill-btn--light"
                >
                  <span>Read Full Article</span>
                  <span className="ada-pill-icon">→</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ── 3. ARTICLES EDITORIAL GRID + PAGINATION ── */}
      <section ref={gridSectionRef} className="blogs-grid-section" aria-label="Clinical articles">
        <div className="ada-container">
          {gridBlogs.length > 0 ? (
            <>
              <div className="blogs-grid">
                {gridBlogs.map((blog, idx) => {
                  const globalNum = (showFeatured ? 2 : 1) + (safePage - 1) * PAGE_SIZE + idx;
                  return (
                    <article key={blog.id} className="blogs-card">
                      <Link
                        to={`/blogs/${blog.slug}`}
                        className="blogs-card-img"
                      >
                        <AdaImage src={blog.image} alt={blog.title} />
                        <span className="blogs-card-idx">
                          {String(globalNum).padStart(2, '0')}
                        </span>
                      </Link>
                      <div className="blogs-card-body">
                        <div className="blogs-meta-line blogs-meta-line--dark">
                          <span className="blogs-cat-tag blogs-cat-tag--dark">{blog.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{blog.readTime}</span>
                        </div>
                        <h3 className="ada-serif">{blog.title}</h3>
                        <p>{blog.summary}</p>
                        <Link
                          to={`/blogs/${blog.slug}`}
                          className="blogs-read-link"
                        >
                          Read Full Article →
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav className="blogs-pagination" aria-label="Blog pages">
                  <button
                    type="button"
                    className="blogs-page-btn"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(safePage - 1)}
                  >
                    ← Prev
                  </button>
                  <div className="blogs-page-nums">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        aria-current={safePage === p ? 'page' : undefined}
                        className={`blogs-page-num ${safePage === p ? 'is-active' : ''}`}
                        onClick={() => goToPage(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="blogs-page-btn"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(safePage + 1)}
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="blogs-empty">
              <p>No articles matched your search. Try another keyword or clear filters.</p>
              <button
                type="button"
                className="ada-pill-btn"
                onClick={() => {
                  setSelectedCat('All');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
              >
                <span>Show All {FULL_BLOG_POSTS.length} Articles</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 4. CONSULTATION CTA ── */}
      <section className="blogs-cta-section" aria-label="Appointments">
        <div className="ada-container blogs-cta-inner">
          <div>
            <span className="ada-meta-kicker ada-meta-kicker--light">Medanta · Interventional Cardiology</span>
            <h2 className="ada-serif">
              Need personalized cardiac<br />
              <em>guidance for your reports?</em>
            </h2>
          </div>
          <div className="blogs-cta-actions">
            <button
              type="button"
              className="ada-pill-btn ada-pill-btn--light"
              onClick={onOpenBookModal}
            >
              <span>Book Consultation</span>
              <span className="ada-pill-icon">→</span>
            </button>
            <Link to="/treatments" className="ada-pill-btn ada-pill-btn--outline-light">
              <span>Explore Procedures</span>
              <span className="ada-pill-icon">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
