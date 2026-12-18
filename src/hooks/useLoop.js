import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Reusable loop hook inspired by Skiper62 (`useLoop`), enhanced with
 * viewport visibility awareness, hover pause, and `prefers-reduced-motion`.
 */
export function useLoop(delay = 2800, { containerRef = null, onTick = null } = {}) {
  const [key, setKey] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const onTickRef = useRef(onTick);

  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    if (prefersReduced || !isVisible || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setKey((prev) => prev + 1);
      if (onTickRef.current) onTickRef.current();
    }, delay);

    return () => window.clearInterval(timer);
  }, [delay, prefersReduced, isVisible, isPaused]);

  const pauseHandlers = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onFocusCapture: () => setIsPaused(true),
    onBlurCapture: () => setIsPaused(false),
  };

  return { key, isPaused, pauseHandlers };
}
