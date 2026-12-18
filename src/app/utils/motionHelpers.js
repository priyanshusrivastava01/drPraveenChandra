// motionHelpers.js – Unified GSAP ScrollTrigger choreography: curtain overlap, progressive sequence & scroll color shifts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates numeric values on elements containing a number (e.g. "30+", "15,000+", "100%").
 * Replayable on bidirectional scroll and preserves prefix/suffix/comma formatting.
 */
export function animateNumericCounters(elements, scrollTrigger = {}) {
  const list = gsap.utils.toArray(elements);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const { delay: baseDelay = 0, ...stOptions } = scrollTrigger;

  list.forEach((el, idx) => {
    const raw = (el.dataset.targetText || el.textContent || '').trim();
    el.dataset.targetText = raw;

    const match = raw.match(/^(.*?)(\d[\d,]*)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr.replace(/,/g, ''), 10);
    if (!Number.isFinite(target) || target <= 1 || /^(st|nd|rd|th)\b/i.test(suffix)) return;

    if (prefersReduced) {
      el.textContent = raw;
      return;
    }

    const useCommas = numStr.includes(',');
    const counter = { value: 0 };

    gsap.fromTo(
      counter,
      { value: 0 },
      {
        value: target,
        duration: 0.9,
        delay: baseDelay + idx * 0.06,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          once: true,
          toggleActions: 'play none none none',
          ...stOptions,
        },
        onUpdate: () => {
          const rounded = Math.round(counter.value);
          const formatted = useCommas ? rounded.toLocaleString('en-US') : String(rounded);
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
        onComplete: () => {
          el.textContent = raw;
        },
      }
    );
  });
}

/**
 * Progressive scroll-scrubbed reveal for section headers (kicker -> split-word heading -> lead -> CTA).
 * Bidirectional on scroll up/down and keeps text legible throughout transitions.
 */
export function animateProgressiveHeader(sectionEl, { start = 'top 92%', end = 'top 36%' } = {}) {
  if (!sectionEl) return null;
  sectionEl.dataset.progressiveHeader = '1';

  const kicker = sectionEl.querySelector('.section-kicker, .hero-editorial-kicker');
  const words = gsap.utils.toArray(sectionEl.querySelectorAll('.section-heading .split-word-inner, h2 .split-word-inner'));
  const lead = sectionEl.querySelector('.section-lead');
  const actions = gsap.utils.toArray(sectionEl.querySelectorAll('.stage-header-row .btn-clinical, .about-stage-header .btn-clinical, .trt-stage-header .trt-filter-tabs, .media-stage-header .media-filter-tabs, .blog-dir-head .btn-clinical, .blog-dir-head .blog-page-indicator'));

  if (!kicker && !words.length && !lead && !actions.length) return null;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start,
      end,
      scrub: 0.45,
      invalidateOnRefresh: true,
    },
  });

  if (kicker) {
    tl.fromTo(
      kicker,
      { x: -26, opacity: 0.3 },
      { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
      0
    );
  }

  if (words.length) {
    tl.fromTo(
      words,
      { yPercent: 105, scale: 0.96, opacity: 0.2 },
      { yPercent: 0, scale: 1, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out' },
      0.06
    );
  }

  if (lead) {
    tl.fromTo(
      lead,
      { y: 18, opacity: 0.3 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
      0.16
    );
  }

  if (actions.length) {
    tl.fromTo(
      actions,
      { y: 14, scale: 0.92, opacity: 0.3 },
      { y: 0, scale: 1, opacity: 1, duration: 0.38, stagger: 0.06, ease: 'power2.out' },
      0.22
    );
  }

  return tl;
}

/**
 * Scrubbed complementary background (solid or linear-gradient) & accent color shift linked to scroll position.
 */
export function applyScrollColorShift(
  sectionEl,
  {
    fromBg,
    toBg,
    fromGradient,
    toGradient,
    accentSelector,
    fromAccent,
    toAccent,
  }
) {
  if (!sectionEl) return null;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top 78%',
      end: 'bottom 22%',
      scrub: 0.55,
      invalidateOnRefresh: true,
    },
  });

  if (fromGradient && toGradient) {
    tl.fromTo(
      sectionEl,
      { backgroundImage: fromGradient },
      { backgroundImage: toGradient, ease: 'none', immediateRender: false },
      0
    );
  } else if (fromBg && toBg) {
    tl.fromTo(
      sectionEl,
      { backgroundColor: fromBg },
      { backgroundColor: toBg, ease: 'none', immediateRender: false },
      0
    );
  }

  if (accentSelector && fromAccent && toAccent) {
    const targets = sectionEl.querySelectorAll(accentSelector);
    if (targets.length) {
      tl.fromTo(
        targets,
        { color: fromAccent },
        { color: toAccent, ease: 'none', immediateRender: false },
        0
      );
    }
  }

  return tl;
}

/**
 * Unified Scroll-Overlap Curtain Architecture:
 * Every consecutive section rises smoothly to cover the previous section as the user scrolls down,
 * while the covered section sinks slightly backward, scales into depth, and darkens behind the incoming curtain.
 * Reverses cleanly on upward scroll with zero premature fade-out before the next section arrives.
 */
export function initSectionOverlapTransitions(rootEl, selector = ':scope > section') {
  if (!rootEl) return;

  const stages = gsap.utils.toArray(rootEl.querySelectorAll(selector)).filter((el) => el.offsetHeight > 0);
  if (!stages.length) return;

  stages.forEach((sec, idx) => {
    sec.classList.add('overlap-stage');
    if (idx > 0) sec.classList.add('overlap-stage--incoming');
    gsap.set(sec, { zIndex: idx + 1, position: 'relative', '--overlap-veil': 0 });
  });

  // Pairwise overlap between consecutive sections (Hero -> S1 -> S2 -> ... -> LastSection)
  for (let i = 0; i < stages.length - 1; i += 1) {
    const prevSec = stages[i];
    const nextSec = stages[i + 1];
    const prevContent = prevSec.querySelector(':scope > .container');

    const overlapTl = gsap.timeline({
      scrollTrigger: {
        trigger: nextSec,
        start: 'top 98%',
        end: 'top 10%',
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    // Incoming section bevel glides upward and flattens cleanly over previous section
    overlapTl.fromTo(
      nextSec,
      { borderTopLeftRadius: 30, borderTopRightRadius: 30 },
      { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none', immediateRender: false },
      0
    );

    // Outgoing section darkens softly behind incoming curtain
    overlapTl.fromTo(
      prevSec,
      { '--overlap-veil': 0 },
      { '--overlap-veil': 1, ease: 'none', immediateRender: false },
      0
    );

    // Outgoing foreground sinks gently & scales back behind incoming section (never vanishes early)
    if (prevContent) {
      overlapTl.fromTo(
        prevContent,
        { y: 0, scale: 1, opacity: 1, transformOrigin: 'center center' },
        { y: 108, scale: 0.94, opacity: 0.2, ease: 'none', immediateRender: false },
        0
      );
    }
  }

  // Final section overlaps cleanly under the rising Footer curtain (z-index: 20)
  const footer = document.querySelector('.site-footer');
  const lastSec = stages[stages.length - 1];
  if (footer && lastSec) {
    const lastContent = lastSec.querySelector(':scope > .container');
    const footTl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: 'top 98%',
        end: 'top 42%',
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    footTl.fromTo(
      footer,
      { borderTopLeftRadius: 30, borderTopRightRadius: 30 },
      { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none', immediateRender: false },
      0
    );

    footTl.fromTo(
      lastSec,
      { '--overlap-veil': 0 },
      { '--overlap-veil': 0.95, ease: 'none', immediateRender: false },
      0
    );

    if (lastContent) {
      footTl.fromTo(
        lastContent,
        { y: 0, scale: 1, opacity: 1, transformOrigin: 'center center' },
        { y: 84, scale: 0.95, opacity: 0.24, ease: 'none', immediateRender: false },
        0
      );
    }
  }
}

/**
 * Entry-based reveal animation for every individual element inside a section.
 * Elements start hidden (opacity: 0, slightly offset), then animate in one by one
 * as they enter the viewport. Reverses on scroll up and replays on re-entry.
 * Uses toggleActions: 'play reverse play reverse' so it never stays stuck visible.
 */
export function animateSectionContent(
  sectionEl,
  {
    selectors =
      '.section-kicker, .section-heading, .split-word-inner, .section-lead, p, .btn-clinical, .card, .box, .item, .tile, .row, .chip, .tab, .stat-box, .fact-box, img, ResponsiveImage, .action, .meta, .label, .value, .desc, .copy, .visual, .frame, .container > *',
    start = 'top 88%',
    end = 'bottom 35%',
    stagger = 0.045,
    fromY = 28,
    fromX = 0,
    fromScale = 0.94,
    fromOpacity = 0,
  } = {}
) {
  if (!sectionEl) return null;

  const targets = gsap.utils.toArray(sectionEl.querySelectorAll(selectors));
  if (!targets.length) return null;

  gsap.set(targets, { opacity: fromOpacity, y: fromY, x: fromX, scale: fromScale });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start,
      end,
      toggleActions: 'play reverse play reverse',
    },
  });

  tl.fromTo(
    targets,
    { opacity: fromOpacity, y: fromY, x: fromX, scale: fromScale },
    { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.65, stagger, ease: 'power3.out' },
    0
  );

  return tl;
}
