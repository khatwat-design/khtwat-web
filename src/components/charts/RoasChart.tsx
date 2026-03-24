'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, useRef } from 'react';

type RoasChartProps = {
  active: boolean;
};

export default function RoasChart({ active }: RoasChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasRevealedRef = useRef(false);

  const shouldReveal = useMemo(() => {
    if (!active) return hasRevealedRef.current;
    hasRevealedRef.current = true;
    return true;
  }, [active]);

  if (prefersReducedMotion) return null;

  // Values are only used for drawing (no text output) to keep content unchanged.
  const points = [
    { x: 18, y: 74 },
    { x: 112, y: 52 },
    { x: 206, y: 30 },
  ];

  const path = `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y}`;

  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
        <span className="flex-1 h-[1px] bg-white/10" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-white/40" aria-hidden />
      </div>

      <motion.svg
        viewBox="0 0 260 110"
        className="mt-3 h-[110px] w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: shouldReveal ? 1 : 0 }}
        transition={{ duration: 0.45 }}
      >
        {/* subtle background grid */}
        {Array.from({ length: 4 }).map((_, i) => (
          <line
            key={i}
            x1="16"
            x2="244"
            y1={26 + i * 18}
            y2={26 + i * 18}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        ))}

        {/* area fill */}
        <motion.path
          d={`${path} L ${points[2].x} 96 L ${points[0].x} 96 Z`}
          fill="rgba(234,88,12,0.18)"
          initial={{ opacity: 0 }}
          animate={{ opacity: shouldReveal ? 1 : 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        />

        {/* line */}
        <motion.path
          d={path}
          fill="none"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: shouldReveal ? 1 : 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="5"
            fill="rgba(234,88,12,0.85)"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: shouldReveal ? 1 : 0.2, opacity: shouldReveal ? 1 : 0 }}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.15 }}
          />
        ))}
      </motion.svg>
    </div>
  );
}

