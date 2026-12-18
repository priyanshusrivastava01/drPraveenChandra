// SectionBackground.jsx – Purely scroll-controlled backdrop layer (large medical vectors + scrubbed media & ECG trace)
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollSceneCanvas from './ScrollSceneCanvas';
import './SectionBackground.css';

gsap.registerPlugin(ScrollTrigger);

export default function SectionBackground({
  variant = 'cardiac-chamber',
  theme = 'light',
  className = '',
  focalX = 0.5,
  focalY = 0.5,
  backdropImage = null,
  showEcgTrace = false,
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;

    const triggerEl = el.closest('section, footer') || el;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const mediaImg = el.querySelector('.sec-bg-cine-media img');
        if (mediaImg) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.14, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: triggerEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        }

        const ecgPath = el.querySelector('.sec-bg-ecg-path');
        if (ecgPath) {
          const len = ecgPath.getTotalLength?.() || 1200;
          ecgPath.style.strokeDasharray = `${len}`;
          ecgPath.style.strokeDashoffset = `${len}`;
          gsap.to(ecgPath, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 95%',
              end: 'bottom 15%',
              scrub: 0.65,
            },
          });
        }
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [backdropImage, showEcgTrace]);

  return (
    <div ref={hostRef} className={`sec-bg-layer sec-bg-layer--${theme} ${className}`.trim()} aria-hidden="true">
      {backdropImage && (
        <div className="sec-bg-cine-media">
          <img src={backdropImage} alt="" loading="lazy" />
        </div>
      )}

      <div className="sec-bg-gradient-drift" />

      <ScrollSceneCanvas
        variant={variant}
        theme={theme}
        focalX={focalX}
        focalY={focalY}
      />

      {showEcgTrace && (
        <svg viewBox="0 0 1200 120" className="sec-bg-ecg-svg" preserveAspectRatio="none">
          <path
            className="sec-bg-ecg-path"
            d="M0,64 L210,64 L232,52 L248,64 L290,64 L305,84 L323,22 L343,98 L361,56 L377,64 L740,64 L762,52 L778,64 L820,64 L835,84 L853,22 L873,98 L891,56 L907,64 L1200,64"
            fill="none"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
