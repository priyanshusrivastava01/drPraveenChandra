import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import './ScrollSvgPathway.css';

const DEFAULT_STAGES = [
  {
    id: '01',
    phase: 'Phase 01 · Signal & Rhythm',
    title: 'Physiology-Guided Assessment',
    detail:
      'Every complex coronary intervention begins by reading electrical rhythm and intravascular pressure gradients before any stent is chosen.',
    range: [0.02, 0.34],
  },
  {
    id: '02',
    phase: 'Phase 02 · Coronary Navigation',
    title: 'Precision Arterial Mapping',
    detail:
      'High-definition angiography and intravascular imaging trace bifurcations, calcified segments, and side-branch ostia down to the millimeter.',
    range: [0.3, 0.66],
  },
  {
    id: '03',
    phase: 'Phase 03 · Structural Restoration',
    title: 'Minimally Invasive Deployment',
    detail:
      'Catheter-based valve and coronary therapies restore physiological blood flow without open-chest surgery, shortening recovery.',
    range: [0.62, 0.96],
  },
];

function PathwayStageCard({ stage, scrollYProgress, prefersReduced, isActive }) {
  const [start, end] = stage.range;
  const fadeInEnd = Math.min(start + 0.1, end);
  const fadeOutStart = Math.max(end - 0.08, fadeInEnd);

  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.06), fadeInEnd, fadeOutStart, Math.min(1, end + 0.08)],
    [0.32, 1, 1, 0.42]
  );
  const y = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.06), fadeInEnd],
    [18, 0]
  );

  return (
    <motion.article
      className={`pathway-stage-card ${isActive ? 'is-active' : ''}`}
      style={prefersReduced ? undefined : { opacity, y }}
    >
      <div className="pathway-stage-meta">
        <span className="pathway-stage-index">{stage.id}</span>
        <span className="pathway-stage-phase">{stage.phase}</span>
      </div>
      <h3 className="pathway-stage-title">{stage.title}</h3>
      <p className="pathway-stage-detail">{stage.detail}</p>
    </motion.article>
  );
}

/**
 * Reusable scroll-progress-driven SVG storytelling component.
 * Uses Framer Motion `useScroll`, `useTransform`, and `motion.path` `pathLength`
 * so stroke drawing pauses when scrolling stops and reverses smoothly on scroll up.
 */
export default function ScrollSvgPathway({
  id = 'cardiac-pathway',
  kicker = 'Interactive Clinical Flow',
  heading = 'Scroll-Guided Coronary & Rhythm Pathway',
  subheading = 'Scroll through the sequence to trace how electrical rhythm, coronary arterial mapping, and catheter intervention align in real time.',
  stages = DEFAULT_STAGES,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  // Coordinated scroll-linked pathLength transforms across distinct scroll ranges
  const ecgPathLength = useTransform(scrollYProgress, [0.02, 0.45], [0, 1]);
  const mainArteryLength = useTransform(scrollYProgress, [0.16, 0.68], [0, 1]);
  const collateralBranchLength = useTransform(scrollYProgress, [0.36, 0.82], [0, 1]);
  const heartContourLength = useTransform(scrollYProgress, [0.42, 0.9], [0, 1]);
  const targetRingLength = useTransform(scrollYProgress, [0.64, 0.96], [0, 1]);

  // Subtle background & scale coordination
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.22, 0.72, 0.4]);
  const svgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.02, 1]);
  const pulseNodeOpacity = useTransform(scrollYProgress, [0.6, 0.78], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setProgressPercent(Math.round(clamped * 100));
    if (clamped < 0.34) {
      setActiveStageIdx(0);
    } else if (clamped < 0.66) {
      setActiveStageIdx(1);
    } else {
      setActiveStageIdx(2);
    }
  });

  return (
    <section
      ref={containerRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="pathway-scroll-section"
    >
      <motion.div
        className="pathway-ambient-glow"
        aria-hidden="true"
        style={prefersReduced ? undefined : { opacity: glowOpacity }}
      />

      <div className="container pathway-inner">
        <div className="pathway-header">
          <div className="pathway-header-copy">
            <span className="section-kicker section-kicker--light">{kicker}</span>
            <h2 id={`${id}-heading`} className="pathway-heading">
              {heading}
            </h2>
            <p className="pathway-subheading">{subheading}</p>
          </div>

          <div className="pathway-telemetry" aria-label="Scroll animation progress">
            <div className="pathway-telemetry-row">
              <span className="pathway-telemetry-label">Pathway Sync</span>
              <span className="pathway-telemetry-value">
                {prefersReduced ? '100%' : `${String(progressPercent).padStart(2, '0')}%`}
              </span>
            </div>
            <div className="pathway-progress-track" aria-hidden="true">
              <motion.div
                className="pathway-progress-fill"
                style={prefersReduced ? { scaleX: 1 } : { scaleX: scrollYProgress }}
              />
            </div>
          </div>
        </div>

        <div className="pathway-grid">
          {/* Sticky / Prominent Scroll-Drawn SVG Canvas */}
          <div className="pathway-canvas-column">
            <motion.div
              className="pathway-svg-frame"
              style={prefersReduced ? undefined : { scale: svgScale }}
            >
              <div className="pathway-frame-bar" aria-hidden="true">
                <span className="pathway-frame-tag">
                  ECG · CORONARY TREE · CATHETER TARGET
                </span>
                <span className="pathway-frame-stage">
                  Stage {stages[activeStageIdx]?.id ?? '01'} / 0{stages.length}
                </span>
              </div>

              <svg
                viewBox="0 0 960 640"
                className="pathway-svg"
                role="img"
                aria-label="Scroll-synchronized cardiology ECG waveform, anatomical heart contour, and coronary artery pathway illustration"
              >
                <defs>
                  <linearGradient id="pathwayGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f0c975" />
                    <stop offset="55%" stopColor="#ffdca8" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                  <linearGradient id="pathwayTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="60%" stopColor="#2dd4bf" />
                    <stop offset="100%" stopColor="#f0c975" />
                  </linearGradient>
                  <linearGradient id="pathwayHeartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0.92)" />
                    <stop offset="100%" stopColor="rgba(126, 200, 240, 0.72)" />
                  </linearGradient>
                </defs>

                {/* Subtle clinical reference grid */}
                <g className="pathway-grid-lines" aria-hidden="true">
                  <line x1="60" y1="160" x2="900" y2="160" />
                  <line x1="60" y1="320" x2="900" y2="320" />
                  <line x1="60" y1="480" x2="900" y2="480" />
                  <line x1="240" y1="60" x2="240" y2="580" />
                  <line x1="480" y1="60" x2="480" y2="580" />
                  <line x1="720" y1="60" x2="720" y2="580" />
                </g>

                {/* Ghost guide paths so layout reads cleanly before scroll completes */}
                <path
                  d="M 70 160 L 185 160 L 210 140 L 232 160 L 265 160 L 284 185 L 308 72 L 332 232 L 352 160 L 408 160 C 425 134 452 134 468 160 L 575 160 L 598 142 L 620 160 L 652 160 L 672 184 L 696 76 L 720 228 L 740 160 L 890 160"
                  className="pathway-ghost-stroke"
                />
                <path
                  d="M 480 218 C 430 158 318 166 292 256 C 266 348 352 444 480 532 C 608 444 694 348 668 256 C 642 166 530 158 480 218 Z"
                  className="pathway-ghost-stroke"
                />
                <path
                  d="M 120 520 C 210 515 268 454 328 386 C 378 328 424 274 482 276 C 546 278 588 338 564 410 C 546 462 496 492 480 514"
                  className="pathway-ghost-stroke"
                />

                {/* 1. ECG / PQRST Heartbeat Waveform (progress 0.02 -> 0.45) */}
                <motion.path
                  d="M 70 160 L 185 160 L 210 140 L 232 160 L 265 160 L 284 185 L 308 72 L 332 232 L 352 160 L 408 160 C 425 134 452 134 468 160 L 575 160 L 598 142 L 620 160 L 652 160 L 672 184 L 696 76 L 720 228 L 740 160 L 890 160"
                  fill="none"
                  stroke="url(#pathwayGoldGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: prefersReduced ? 1 : ecgPathLength }}
                />

                {/* 2. Anatomical Heart Silhouette (progress 0.42 -> 0.90) */}
                <motion.path
                  d="M 480 218 C 430 158 318 166 292 256 C 266 348 352 444 480 532 C 608 444 694 348 668 256 C 642 166 530 158 480 218 Z"
                  fill="none"
                  stroke="url(#pathwayHeartGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: prefersReduced ? 1 : heartContourLength }}
                />

                {/* 3. Primary Interventional Catheter & Coronary Artery Pathway (progress 0.16 -> 0.68) */}
                <motion.path
                  d="M 120 520 C 210 515 268 454 328 386 C 378 328 424 274 482 276 C 546 278 588 338 564 410 C 546 462 496 492 480 514"
                  fill="none"
                  stroke="url(#pathwayTealGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  style={{ pathLength: prefersReduced ? 1 : mainArteryLength }}
                />

                {/* 4. Secondary Coronary Branches (progress 0.36 -> 0.82) */}
                <motion.path
                  d="M 416 298 C 384 326 364 366 376 416 M 532 294 C 584 304 622 342 618 394 M 482 276 C 482 238 498 202 528 178"
                  fill="none"
                  stroke="#7ec8f0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  style={{ pathLength: prefersReduced ? 1 : collateralBranchLength }}
                />

                {/* 5. Target Valve / Stent Deployment Rings (progress 0.64 -> 0.96) */}
                <motion.circle
                  cx="482"
                  cy="276"
                  r="26"
                  fill="none"
                  stroke="#f0c975"
                  strokeWidth="2.4"
                  strokeDasharray="6 4"
                  style={{ pathLength: prefersReduced ? 1 : targetRingLength }}
                />
                <motion.circle
                  cx="482"
                  cy="276"
                  r="8"
                  fill="#f0c975"
                  style={{ opacity: prefersReduced ? 1 : pulseNodeOpacity }}
                />

                {/* Anatomical Callouts */}
                <g className="pathway-svg-labels" aria-hidden="true">
                  <text x="72" y="128">
                    SINUS RHYTHM · 72 BPM
                  </text>
                  <text x="120" y="556">
                    RADIAL / FEMORAL ACCESS
                  </text>
                  <text x="530" y="266">
                    CORONARY / VALVE TARGET
                  </text>
                </g>
              </svg>
            </motion.div>
          </div>

          {/* Synchronized Editorial Milestones */}
          <div className="pathway-stages-column">
            {stages.map((stage, idx) => (
              <PathwayStageCard
                key={stage.id}
                stage={stage}
                scrollYProgress={scrollYProgress}
                prefersReduced={Boolean(prefersReduced)}
                isActive={idx === activeStageIdx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
