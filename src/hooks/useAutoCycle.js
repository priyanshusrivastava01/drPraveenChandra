// useAutoCycle.js – Viewport-aware, pauseable automatic + manual cycling hook
import { useState, useEffect, useCallback, useRef } from 'react';

export function useAutoCycle(length, intervalMs = 5500, options = {}) {
  const { paused = false, containerRef = null, threshold = 0.15 } = options;

  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [manualResetToken, setManualResetToken] = useState(0);
  const [isInView, setIsInView] = useState(() => !containerRef);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const timerRef = useRef(null);

  const selectIndex = useCallback(
    (nextIndex) => {
      if (length <= 0) return;
      const normalized = ((nextIndex % length) + length) % length;
      setActiveIndex(normalized);
      setCycleKey((k) => k + 1);
      setManualResetToken((t) => t + 1);
    },
    [length]
  );

  const next = useCallback(() => {
    if (length <= 0) return;
    setActiveIndex((prev) => (prev + 1) % length);
    setCycleKey((k) => k + 1);
    setManualResetToken((t) => t + 1);
  }, [length]);

  const prev = useCallback(() => {
    if (length <= 0) return;
    setActiveIndex((prevIdx) => (prevIdx - 1 + length) % length);
    setCycleKey((k) => k + 1);
    setManualResetToken((t) => t + 1);
  }, [length]);

  // Pause cycling when containerRef is outside the viewport
  useEffect(() => {
    const el = containerRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef, threshold]);

  // Pause cycling when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVisibilityChange = () => setIsDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const isPaused = paused || !isInView || isInteracting || isDocHidden || prefersReduced || length <= 1;

  useEffect(() => {
    if (isPaused) return undefined;

    timerRef.current = window.setInterval(() => {
      setActiveIndex((prevIdx) => (prevIdx + 1) % length);
      setCycleKey((k) => k + 1);
    }, intervalMs);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [length, intervalMs, isPaused, manualResetToken]);

  const pauseHandlers = {
    onMouseEnter: () => setIsInteracting(true),
    onMouseLeave: () => setIsInteracting(false),
    onFocusCapture: () => setIsInteracting(true),
    onBlurCapture: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setIsInteracting(false);
      }
    },
  };

  return { activeIndex, cycleKey, isPaused, selectIndex, next, prev, pauseHandlers };
}

export default useAutoCycle;
