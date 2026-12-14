/**
 * Applies per-element viewport reveal to content elements within a section.
 * Skips elements already controlled by GSAP progressive headers, interactive
 * buttons/controls, and Framer Motion AnimatePresence containers so two
 * animation systems never fight over the same element.
 * Returns a cleanup function that disconnects the observer and restores styles.
 */
export function applySectionReveal(
  sectionEl,
  {
    enterFrom = 'up',
    stagger = 0.05,
    threshold = 0.1,
    rootMargin = '0px 0px -10% 0px',
  } = {}
) {
  if (!sectionEl || typeof window === 'undefined') return () => {};

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return () => {};

  const baseTransform =
    enterFrom === 'scale'
      ? 'scale(0.92)'
      : enterFrom === 'fade'
        ? 'scale(1)'
        : enterFrom === 'left'
          ? 'translateX(-26px)'
          : enterFrom === 'right'
            ? 'translateX(26px)'
            : 'translateY(26px)';
  const baseFilter = enterFrom === 'fade' ? 'blur(10px)' : 'none';

  const hasProgressiveHeader = sectionEl.dataset.progressiveHeader === '1';
  const revealSelectors =
    'h1, h2, h3, h4, h5, h6, p, img, .section-kicker, .section-heading, .section-lead';

  const clearRevealStyles = (el) => {
    el.style.visibility = '';
    el.style.opacity = '';
    el.style.transform = '';
    el.style.filter = '';
    el.style.transition = '';
    delete el.dataset.revealDelay;
  };

  const shouldSkipElement = (el) => {
    if (el.closest('[data-no-reveal], button, [role="button"], [data-projection-id]')) {
      return true;
    }
    if (
      hasProgressiveHeader &&
      (el.matches('.section-kicker, .section-heading, .section-lead, .split-heading') ||
        el.closest('.stage-header-center, .stage-header-row, .about-stage-header, .trt-stage-header, .media-stage-header, .blog-dir-head, .split-heading'))
    ) {
      return true;
    }
    return false;
  };

  // Collect only unowned, non-interactive revealable elements
  const elements = Array.from(sectionEl.querySelectorAll(revealSelectors)).filter(
    (el) => !shouldSkipElement(el)
  );

  if (!elements.length) return () => {};

  // Strictly hide all before any render flash
  elements.forEach((el, idx) => {
    el.dataset.revealDelay = Math.min(idx * stagger, 0.36).toFixed(2);
    el.style.visibility = 'hidden';
    el.style.opacity = '0';
    el.style.transform = baseTransform;
    el.style.filter = baseFilter;
    el.style.transition = 'none';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        const delay = parseFloat(target.dataset.revealDelay || '0');

        if (entry.isIntersecting) {
          target.style.visibility = 'visible';
          target.style.opacity = '1';
          target.style.transform = 'translate3d(0, 0, 0) scale(1)';
          target.style.filter = 'none';
          target.style.transition = `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
        } else {
          target.style.visibility = 'hidden';
          target.style.opacity = '0';
          target.style.transform = baseTransform;
          target.style.filter = baseFilter;
          target.style.transition = 'none';
        }
      });
    },
    { threshold, rootMargin }
  );

  elements.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    elements.forEach(clearRevealStyles);
  };
}

export default applySectionReveal;
