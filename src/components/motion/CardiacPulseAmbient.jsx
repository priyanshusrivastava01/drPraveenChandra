import { useReducedMotion } from 'framer-motion';
import './CardiacPulseAmbient.css';

/**
 * Lightweight, GPU-accelerated (transform/opacity only) cardiology ambient layer.
 * Renders a subtle beating anatomical heart + coronary vector, continuous ECG trace,
 * and live BPM telemetry pill across all homepage sections.
 */
export default function CardiacPulseAmbient() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`cardiac-ambient-root ${prefersReduced ? 'is-reduced' : ''}`}
      aria-hidden="true"
    >
      {/* Subtle pulsing Heart + Coronary Silhouette in background */}
      <div className="cardiac-ambient-heart-wrap">
        <svg className="cardiac-ambient-heart-svg" viewBox="0 0 320 320" fill="none">
          <defs>
            <linearGradient id="ambientHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(14, 148, 160, 0.24)" />
              <stop offset="55%" stopColor="rgba(0, 91, 148, 0.2)" />
              <stop offset="100%" stopColor="rgba(240, 201, 117, 0.24)" />
            </linearGradient>
          </defs>
          {/* Outer pulse halo */}
          <circle
            cx="160"
            cy="160"
            r="134"
            stroke="rgba(14, 148, 160, 0.14)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="160" cy="160" r="106" stroke="rgba(240, 201, 117, 0.12)" strokeWidth="1" />
          {/* Anatomical Heart Contour */}
          <path
            d="M160 248 C108 212 66 168 68 118 C70 76 112 62 142 86 C152 94 157 104 160 112 C163 104 168 94 178 86 C208 62 250 76 252 118 C254 168 212 212 160 248 Z"
            stroke="url(#ambientHeartGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Coronary Artery Tree */}
          <path
            d="M160 112 C154 146 140 176 124 206 M156 142 C178 156 196 176 204 202 M146 162 C128 168 112 178 102 192"
            stroke="rgba(240, 201, 117, 0.26)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="156" cy="142" r="4" fill="rgba(240, 201, 117, 0.42)" />
        </svg>
      </div>

      {/* Continuous seamless ECG PQRST trace along the lower viewport edge */}
      <div className="cardiac-ecg-marquee">
        <svg
          className="cardiac-ecg-strip"
          viewBox="0 0 1200 64"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,36 L110,36 L126,28 L138,36 L168,36 L180,46 L194,10 L208,54 L220,36 L260,36 C274,24 292,24 304,36 L410,36 L426,28 L438,36 L468,36 L480,46 L494,10 L508,54 L520,36 L560,36 C574,24 592,24 604,36 L710,36 L726,28 L738,36 L768,36 L780,46 L794,10 L808,54 L820,36 L860,36 C874,24 892,24 904,36 L1010,36 L1026,28 L1038,36 L1068,36 L1080,46 L1094,10 L1108,54 L1120,36 L1200,36"
            stroke="rgba(14, 148, 160, 0.34)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="cardiac-ecg-strip"
          viewBox="0 0 1200 64"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,36 L110,36 L126,28 L138,36 L168,36 L180,46 L194,10 L208,54 L220,36 L260,36 C274,24 292,24 304,36 L410,36 L426,28 L438,36 L468,36 L480,46 L494,10 L508,54 L520,36 L560,36 C574,24 592,24 604,36 L710,36 L726,28 L738,36 L768,36 L780,46 L794,10 L808,54 L820,36 L860,36 C874,24 892,24 904,36 L1010,36 L1026,28 L1038,36 L1068,36 L1080,46 L1094,10 L1108,54 L1120,36 L1200,36"
            stroke="rgba(14, 148, 160, 0.34)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Subtle corner Heartbeat Monitor Badge (Lub-Dub pulse) */}
      <div className="cardiac-pulse-badge">
        <span className="cardiac-heart-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
        <span className="cardiac-pulse-bpm tabular-nums">72 BPM</span>
        <span className="cardiac-pulse-label">SINUS RHYTHM</span>
      </div>
    </div>
  );
}
