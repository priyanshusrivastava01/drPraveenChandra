import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Footer from './components/Footer';
import { PATIENT_FORM_URL } from './data/adaData';
import Home from './pages/Home/Home';
import {
  AboutPage,
  TechnologyPage,
  TreatmentsPage,
  ServiceDetailPage,
  ContactPage,
  BlogsPage,
  BlogDetailPage,
} from './pages/SubPages';

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      ScrollTrigger.refresh();
    });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (pathname === '/') return undefined;
    const root = document.querySelector('.ada-subpage');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      const hero = root.querySelector('.ada-sub-hero');
      if (hero) {
        const intro = gsap.timeline({
          scrollTrigger: {
            trigger: hero, start: 'top top', end: '+=48%', pin: true,
            scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
          },
        });
        intro.to(hero.querySelector('.ada-container'), { yPercent: -10, scale: 0.96, opacity: 0.68, ease: 'none' });
      }
      root.querySelectorAll('.ada-sub-section').forEach((section) => {
        const images = section.querySelectorAll('.ada-sub-team-img, .ada-sub-tech-img, .ada-article-image');
        const cards = section.querySelectorAll('.ada-sub-team-card, .ada-sub-tech-row, .ada-article-card, .ada-career-row');
        if (images.length) gsap.fromTo(images, { clipPath: 'inset(12% 0 12% 0)', scale: 0.94 }, {
          clipPath: 'inset(0% 0 0% 0)', scale: 1, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 88%', end: 'top 30%', scrub: 0.6 },
        });
        if (cards.length) gsap.fromTo(cards, { y: 42, opacity: 0.35 }, {
          y: 0, opacity: 1, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 75%', end: 'center 45%', scrub: 0.55 },
        });
      });
    }, root);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [pathname]);

  const openMedantaBooking = () => {
    window.open(PATIENT_FORM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <ScrollToTop />
      <Header onOpenBookModal={openMedantaBooking} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/treatments" element={<TreatmentsPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/laboratory" element={<TechnologyPage />} />
          <Route path="/blogs" element={<BlogsPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/blog" element={<BlogsPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/service/:slug" element={<ServiceDetailPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="/contact" element={<ContactPage onOpenBookModal={openMedantaBooking} />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
