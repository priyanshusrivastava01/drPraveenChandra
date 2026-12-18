import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import ResponsiveImage from '../common/ResponsiveImage';
import './StickyDeviceStack.css';

function StackedViewportCard({ i, total, device, progress, prefersReduced, onSelect, isActive }) {
  const step = 1 / total;
  const enterStart = Math.max(0, (i - 0.85) * step);
  const enterEnd = i * step;
  const landY = i * 14;

  // Card 0 starts seated at 0px; cards 1..4 glide up from below and land 14px lower each so previous top edges peek out
  const y = useTransform(
    progress,
    i === 0 ? [0, 1] : [0, enterStart, enterEnd, 1],
    i === 0 ? [0, 0] : [460, 460, landY, landY]
  );

  const targetScale = Math.max(0.86, 1 - (total - i - 1) * 0.035);
  const scale = useTransform(
    progress,
    [enterEnd, 1],
    [1, targetScale]
  );

  return (
    <motion.div
      className={`pinned-img-card ${isActive ? 'is-mobile-active' : ''}`}
      style={{
        zIndex: i + 1,
        y: prefersReduced ? 0 : y,
        scale: prefersReduced ? 1 : scale,
        transformOrigin: 'top center',
      }}
      onClick={() => onSelect(i)}
    >
      <ResponsiveImage
        src={device.image}
        alt={device.name}
        objectFit="cover"
        sizes="(max-width: 960px) 96vw, 640px"
      />
      <div className="sticky-img-scrim" aria-hidden="true" />
      <span className="sticky-img-num tabular-nums" aria-hidden="true">
        0{i + 1} / 0{total}
      </span>
    </motion.div>
  );
}

/**
 * Full-section pinned Skiper16 showcase:
 * - Background, top heading ("Devices & Catheter Breakthroughs"), and right text stay pinned.
 * - Left image frame stays pinned while each device image glides up from below and stacks.
 * - Right text panel updates in place to match the currently visible top image.
 */
export default function StickyDeviceStack({ devices, sectionRef, activeIndex, onActiveChange }) {
  const localRef = useRef(null);
  const targetRef = sectionRef || localRef;
  const prefersReduced = useReducedMotion();
  const [internalIndex, setInternalIndex] = useState(0);

  const currentIdx = typeof activeIndex === 'number' ? activeIndex : internalIndex;
  const setIdx = onActiveChange || setInternalIndex;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const nextIdx = Math.min(devices.length - 1, Math.floor(clamped * devices.length));
    setIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const currentDevice = devices[currentIdx] || devices[0];

  const handleJump = (idx) => {
    setIdx(idx);
    const el = targetRef.current;
    if (!el || window.innerWidth <= 960 || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScroll = absTop + scrollable * ((idx + 0.15) / devices.length);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <div ref={localRef} className="pinned-split-root" data-no-reveal>
      {/* Left Column: Pinned Image Stage where cards glide up from below */}
      <div className="pinned-images-stage">
        {devices.map((device, i) => (
          <StackedViewportCard
            key={device.id}
            i={i}
            total={devices.length}
            device={device}
            progress={scrollYProgress}
            prefersReduced={Boolean(prefersReduced)}
            onSelect={handleJump}
            isActive={i === currentIdx}
          />
        ))}
      </div>

      {/* Right Column: Stationary Text Panel */}
      <div className="pinned-text-col">
        <div className="sticky-split-text-card">
          <div className="sticky-text-rail" aria-label="Technology progress">
            {devices.map((dev, idx) => (
              <button
                key={dev.id}
                type="button"
                onClick={() => handleJump(idx)}
                className={`sticky-rail-pill ${idx === currentIdx ? 'is-active' : ''}`}
                aria-label={`Show ${dev.name}`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentDevice.id}
              className="sticky-text-content"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="sticky-device-tag">{currentDevice.tag}</span>
              <h3 className="sticky-device-title">{currentDevice.name}</h3>
              <p className="sticky-device-mechanism">{currentDevice.mechanism}</p>
              <p className="sticky-device-benefit">
                <strong>Clinical Benefit:</strong> {currentDevice.benefit}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="sticky-device-footer">
            <Link to="/treatments" className="btn-clinical btn-clinical--secondary">
              Explore Procedure Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
