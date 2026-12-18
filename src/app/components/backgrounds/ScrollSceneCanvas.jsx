// ScrollSceneCanvas.jsx – Purely scroll-controlled large architectural medical vector scenes (no idle particles)
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const THEME_PALETTES = {
  light: {
    primary: '0, 91, 148',
    secondary: '9, 124, 124',
    accent: '184, 130, 28',
    strokeBase: 0.2,
    fillBase: 0.08,
    glowBase: 0.18,
  },
  dark: {
    primary: '126, 200, 240',
    secondary: '56, 206, 198',
    accent: '240, 201, 117',
    strokeBase: 0.28,
    fillBase: 0.1,
    glowBase: 0.24,
  },
};

export default function ScrollSceneCanvas({
  variant = 'cardiac-chamber',
  theme = 'light',
  className = '',
  focalX = 0.5,
  focalY = 0.5,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const triggerEl = canvas.closest('section, footer, .sec-bg-host') || canvas.parentElement;
    if (!triggerEl) return undefined;

    const ctx2d = canvas.getContext('2d', { alpha: true });
    if (!ctx2d) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const palette = THEME_PALETTES[theme] || THEME_PALETTES.light;
    const state = {
      width: 1,
      height: 1,
      dpr: 1,
      progress: 0.25,
      smoothProgress: 0.25,
      settled: true,
      rafId: null,
    };

    const resize = () => {
      const rect = triggerEl.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const maxDpr = window.innerWidth <= 768 ? 1.25 : 1.5;
      const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      if (nextWidth === state.width && nextHeight === state.height && nextDpr === state.dpr) {
        return false;
      }
      state.width = nextWidth;
      state.height = nextHeight;
      state.dpr = nextDpr;
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      ctx2d.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      return true;
    };

    // 1. GIANT ANATOMICAL HEART CHAMBER, AORTIC ARCH & CORONARY PULSE RINGS
    const drawCardiacChamber = (p, w, h) => {
      const cx = w * focalX;
      const cy = h * focalY;
      const baseScale = Math.min(w, h) * 0.42;
      const expand = 0.8 + Math.sin(p * Math.PI) * 0.28;
      const tilt = (p - 0.5) * 0.22;

      // Ambient large atmospheric halo
      const halo = ctx2d.createRadialGradient(cx, cy, baseScale * 0.08, cx, cy, baseScale * 1.45 * expand);
      halo.addColorStop(0, `rgba(${palette.primary}, ${(palette.glowBase * 1.1).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(${palette.secondary}, ${(palette.glowBase * 0.45).toFixed(3)})`);
      halo.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = halo;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(tilt);

      // Large concentric anatomical pulse waves
      for (let i = 0; i < 3; i += 1) {
        const ringR = baseScale * (0.58 + i * 0.24) * expand;
        ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.strokeBase * (0.95 - i * 0.22)).toFixed(3)})`;
        ctx2d.lineWidth = i === 0 ? 2.4 : 1.5;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx2d.stroke();
      }

      // Large stylized anatomical heart silhouette + aortic root curve
      const s = baseScale * 0.72 * expand;
      ctx2d.fillStyle = `rgba(${palette.primary}, ${(palette.fillBase * 0.85).toFixed(3)})`;
      ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.strokeBase * 1.35).toFixed(3)})`;
      ctx2d.lineWidth = 2.6;
      ctx2d.beginPath();
      ctx2d.moveTo(0, s * 0.88);
      ctx2d.bezierCurveTo(-s * 1.15, s * 0.22, -s * 1.05, -s * 0.75, -s * 0.36, -s * 0.76);
      ctx2d.bezierCurveTo(-s * 0.06, -s * 0.76, 0, -s * 0.48, 0, -s * 0.34);
      ctx2d.bezierCurveTo(0, -s * 0.48, s * 0.08, -s * 0.76, s * 0.36, -s * 0.76);
      ctx2d.bezierCurveTo(s * 1.05, -s * 0.75, s * 1.15, s * 0.22, 0, s * 0.88);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();

      // Ascending aorta arch & branching vessel geometry rotating with scroll
      const traceFrac = Math.min(1, 0.25 + p * 0.85);
      ctx2d.strokeStyle = `rgba(${palette.accent}, ${(palette.strokeBase * 1.35).toFixed(3)})`;
      ctx2d.lineWidth = 3;
      ctx2d.setLineDash([s * 3.5 * traceFrac, s * 3.5]);
      ctx2d.beginPath();
      ctx2d.moveTo(-s * 0.08, -s * 0.32);
      ctx2d.bezierCurveTo(-s * 0.14, -s * 0.98, s * 0.32, -s * 1.12, s * 0.46, -s * 0.62);
      ctx2d.moveTo(-s * 0.05, -s * 0.12);
      ctx2d.quadraticCurveTo(s * 0.36, s * 0.06, s * 0.56, s * 0.34);
      ctx2d.moveTo(-s * 0.08, 0);
      ctx2d.quadraticCurveTo(-s * 0.4, s * 0.18, -s * 0.44, s * 0.48);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      ctx2d.restore();
    };

    // 2. GIANT 3-LEAFLET TRANSCATHETER AORTIC VALVE APERTURE
    const drawValveHarmonics = (p, w, h) => {
      const cx = w * focalX;
      const cy = h * focalY;
      const R = Math.min(w, h) * 0.4;
      const valveOpen = 0.12 + Math.sin(p * Math.PI) * 0.44;
      const stentRot = p * Math.PI * 0.45;

      const glow = ctx2d.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.35);
      glow.addColorStop(0, `rgba(${palette.secondary}, ${(palette.glowBase * 1.15).toFixed(3)})`);
      glow.addColorStop(0.6, `rgba(${palette.primary}, ${(palette.glowBase * 0.4).toFixed(3)})`);
      glow.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = glow;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(stentRot);

      // Outer TAVI metallic crown frame (18-strut precision diamond perimeter)
      const outerR = R * (0.86 + valveOpen * 0.14);
      const innerCrownR = outerR * 0.78;
      const struts = 18;
      ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.strokeBase * 1.1).toFixed(3)})`;
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      for (let i = 0; i < struts; i += 1) {
        const a0 = (i / struts) * Math.PI * 2;
        const aMid = ((i + 0.5) / struts) * Math.PI * 2;
        const a1 = ((i + 1) / struts) * Math.PI * 2;
        ctx2d.moveTo(Math.cos(a0) * innerCrownR, Math.sin(a0) * innerCrownR);
        ctx2d.lineTo(Math.cos(aMid) * outerR, Math.sin(aMid) * outerR);
        ctx2d.lineTo(Math.cos(a1) * innerCrownR, Math.sin(a1) * innerCrownR);
      }
      ctx2d.stroke();

      // Annulus structural circles
      ctx2d.strokeStyle = `rgba(${palette.secondary}, ${(palette.strokeBase * 1.2).toFixed(3)})`;
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.arc(0, 0, innerCrownR, 0, Math.PI * 2);
      ctx2d.stroke();

      // Three anatomical valve cusps separating smoothly with scroll progress
      for (let k = 0; k < 3; k += 1) {
        const ang = (k * Math.PI * 2) / 3;
        ctx2d.save();
        ctx2d.rotate(ang);
        ctx2d.fillStyle = `rgba(${palette.secondary}, ${(palette.fillBase * 1.1).toFixed(3)})`;
        ctx2d.strokeStyle = `rgba(${palette.accent}, ${(palette.strokeBase * 1.4).toFixed(3)})`;
        ctx2d.lineWidth = 2.6;
        const inset = valveOpen * innerCrownR * 0.42;
        ctx2d.beginPath();
        ctx2d.moveTo(0, -innerCrownR * 0.92);
        ctx2d.quadraticCurveTo(innerCrownR * 0.56, -inset * 0.7, inset, inset * 0.55);
        ctx2d.quadraticCurveTo(-innerCrownR * 0.56, -inset * 0.7, 0, -innerCrownR * 0.92);
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.restore();
      }

      ctx2d.restore();
    };

    // 3. LARGE SWEEPING ARTERIAL CONDUITS & STENT WIREFRAME LATTICE
    const drawVascularFlow = (p, w, h) => {
      const midY = h * focalY;
      const dilation = 0.75 + Math.sin(p * Math.PI) * 0.35;
      const bands = [
        { offsetY: -h * 0.24, amp: 52, width: 34 * dilation, tone: palette.secondary, alpha: 0.14 },
        { offsetY: 0, amp: 74, width: 58 * dilation, tone: palette.primary, alpha: 0.17 },
        { offsetY: h * 0.24, amp: 48, width: 30 * dilation, tone: palette.secondary, alpha: 0.13 },
      ];

      bands.forEach((b, idx) => {
        const phaseShift = (p - 0.5) * Math.PI * (1.2 + idx * 0.35);
        ctx2d.strokeStyle = `rgba(${b.tone}, ${b.alpha})`;
        ctx2d.lineWidth = b.width;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        const steps = 28;
        for (let s = 0; s <= steps; s += 1) {
          const t = s / steps;
          const x = t * w;
          const y = midY + b.offsetY + Math.sin(t * Math.PI * 2 + phaseShift) * b.amp;
          if (s === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();

        // Crisp center catheter lumen guide line
        ctx2d.strokeStyle = `rgba(${idx === 1 ? palette.accent : b.tone}, ${(palette.strokeBase * 1.15).toFixed(3)})`;
        ctx2d.lineWidth = 2;
        ctx2d.stroke();
      });

      // Repeating expanded stent diamond cells sliding & unfolding across the middle arterial conduit
      const stentCount = 12;
      const stentSpan = w * 0.76;
      const startX = w * 0.12 + (p - 0.5) * 90;
      const cellW = stentSpan / stentCount;
      const cellH = 44 * dilation;

      ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.strokeBase * 1.25).toFixed(3)})`;
      ctx2d.lineWidth = 1.8;
      ctx2d.beginPath();
      for (let i = 0; i < stentCount; i += 1) {
        const cx = startX + (i + 0.5) * cellW;
        const normX = cx / w;
        const cy = midY + Math.sin(normX * Math.PI * 2 + (p - 0.5) * Math.PI * 1.55) * 74;
        ctx2d.moveTo(cx - cellW * 0.45, cy);
        ctx2d.lineTo(cx, cy - cellH * 0.5);
        ctx2d.lineTo(cx + cellW * 0.45, cy);
        ctx2d.lineTo(cx, cy + cellH * 0.5);
        ctx2d.closePath();
      }
      ctx2d.stroke();
    };

    // 4. OVERSIZED ARCHITECTURAL CINEMA APERTURE & CALIBRATION RINGS
    const drawCineReel = (p, w, h) => {
      const cx = w * focalX;
      const cy = h * focalY;
      const R = Math.min(w, h) * (0.44 + Math.sin(p * Math.PI) * 0.16);

      const spot = ctx2d.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.5);
      spot.addColorStop(0, `rgba(${palette.primary}, ${(palette.glowBase * 1.25).toFixed(3)})`);
      spot.addColorStop(0.65, `rgba(${palette.secondary}, ${(palette.glowBase * 0.45).toFixed(3)})`);
      spot.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = spot;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(p * 0.65);

      ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.strokeBase * 1.15).toFixed(3)})`;
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.arc(0, 0, R, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = `rgba(${palette.accent}, ${palette.strokeBase.toFixed(3)})`;
      ctx2d.setLineDash([28, 18]);
      ctx2d.beginPath();
      ctx2d.arc(0, 0, R * 0.72, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      // 4 Large geometric aperture blades framing center
      const bracketLen = R * 0.28;
      ctx2d.lineWidth = 3;
      ctx2d.strokeStyle = `rgba(${palette.secondary}, ${(palette.strokeBase * 1.3).toFixed(3)})`;
      for (let c = 0; c < 4; c += 1) {
        ctx2d.save();
        ctx2d.rotate((c * Math.PI) / 2);
        ctx2d.beginPath();
        ctx2d.moveTo(R * 0.48 - bracketLen, -R * 0.48);
        ctx2d.lineTo(R * 0.48, -R * 0.48);
        ctx2d.lineTo(R * 0.48, -R * 0.48 + bracketLen);
        ctx2d.stroke();
        ctx2d.restore();
      }
      ctx2d.restore();
    };

    // 5. SWEEPING CATHEDRAL HORIZON ARCH & SCULPTURAL ECG WAVE (FOOTER & CTA)
    const drawFooterHorizon = (p, w, h) => {
      const unfold = Math.min(1, 0.22 + p * 0.9);
      const baseY = h * 0.62;

      const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.15, 30, w * 0.5, h * 0.35, Math.max(w, h) * 0.7);
      grad.addColorStop(0, `rgba(${palette.primary}, ${(palette.glowBase * unfold).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      // Sweeping multi-tiered horizon arcs
      for (let i = 0; i < 3; i += 1) {
        ctx2d.strokeStyle = `rgba(${i === 1 ? palette.secondary : palette.primary}, ${(palette.strokeBase * (1 - i * 0.2)).toFixed(3)})`;
        ctx2d.lineWidth = i === 0 ? 2.6 : 1.6;
        ctx2d.beginPath();
        const r = Math.max(w * 0.65, 640) * (0.72 + i * 0.18) * (0.78 + unfold * 0.24);
        ctx2d.arc(w * 0.5, h + r * 0.68 - i * 32, r, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
      }

      // Large crisp QRS waveform across footer horizon
      ctx2d.strokeStyle = `rgba(${palette.accent}, ${(palette.strokeBase * 1.35).toFixed(3)})`;
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.moveTo(0, baseY);
      const qrsCenter = w * 0.5;
      ctx2d.lineTo(qrsCenter - 120, baseY);
      ctx2d.lineTo(qrsCenter - 85, baseY - 22 * unfold);
      ctx2d.lineTo(qrsCenter - 55, baseY);
      ctx2d.lineTo(qrsCenter - 32, baseY + 34 * unfold);
      ctx2d.lineTo(qrsCenter, baseY - 110 * unfold);
      ctx2d.lineTo(qrsCenter + 32, baseY + 56 * unfold);
      ctx2d.lineTo(qrsCenter + 60, baseY - 18 * unfold);
      ctx2d.lineTo(qrsCenter + 92, baseY);
      ctx2d.lineTo(w, baseY);
      ctx2d.stroke();
    };

    const renderFrame = () => {
      const { width: w, height: h } = state;
      ctx2d.clearRect(0, 0, w, h);
      const p = state.smoothProgress;

      if (variant === 'vascular-flow') {
        drawVascularFlow(p, w, h);
      } else if (variant === 'valve-harmonics') {
        drawValveHarmonics(p, w, h);
      } else if (variant === 'cine-reel') {
        drawCineReel(p, w, h);
      } else if (variant === 'footer-horizon') {
        drawFooterHorizon(p, w, h);
      } else {
        drawCardiacChamber(p, w, h);
      }
    };

    // Interpolate ONLY while catching up to scroll position; stops idle loop completely!
    const stepTowardScroll = () => {
      const diff = state.progress - state.smoothProgress;
      if (Math.abs(diff) < 0.0012) {
        state.smoothProgress = state.progress;
        renderFrame();
        state.rafId = null;
        return;
      }
      state.smoothProgress += diff * 0.22;
      renderFrame();
      state.rafId = window.requestAnimationFrame(stepTowardScroll);
    };

    const scheduleStep = () => {
      if (prefersReduced) {
        state.smoothProgress = 0.5;
        renderFrame();
        return;
      }
      if (!state.rafId) {
        state.rafId = window.requestAnimationFrame(stepTowardScroll);
      }
    };

    resize();
    renderFrame();

    const ro = new ResizeObserver(() => {
      if (resize()) renderFrame();
    });
    ro.observe(triggerEl);

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        state.progress = self.progress;
        scheduleStep();
      },
    });

    return () => {
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
      st.kill();
      ro.disconnect();
    };
  }, [variant, theme, focalX, focalY]);

  return (
    <canvas
      ref={canvasRef}
      className={`scroll-scene-canvas ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
