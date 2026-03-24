'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, useRef } from 'react';

type GrowthChartProps = {
  active: boolean;
};

export default function GrowthChart({ active }: GrowthChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasRevealedRef = useRef(false);

  const shouldReveal = useMemo(() => {
    if (!active) return hasRevealedRef.current;
    hasRevealedRef.current = true;
    return true;
  }, [active]);

  const bar1 = 34; // relative height inside viewBox
  const bar2 = 86;

  if (prefersReducedMotion) return null;

  return (
    <div className="mx-auto w-full max-w-[620px] px-2 sm:px-0">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
          <span className="flex-1 h-[1px] bg-white/10" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-white/40" aria-hidden />
        </div>

        <motion.svg
          viewBox="0 0 300 120"
          className="mt-4 h-[120px] w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: shouldReveal ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* grid */}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1="18"
              x2="282"
              y1={20 + i * 16}
              y2={20 + i * 16}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* bars */}
          <motion.rect
            x="78"
            y={110 - bar1}
            width="42"
            height={bar1}
            rx="12"
            fill="rgba(234,88,12,0.85)"
            initial={{ scaleY: 0.15, transformOrigin: 'center bottom' }}
            animate={shouldReveal ? { scaleY: 1 } : { scaleY: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.rect
            x="156"
            y={110 - bar2}
            width="66"
            height={bar2}
            rx="12"
            fill="rgba(234,88,12,0.55)"
            initial={{ scaleY: 0.15, transformOrigin: 'center bottom' }}
            animate={shouldReveal ? { scaleY: 1 } : { scaleY: 0.15 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* animated connecting line */}
          <motion.path
            d="M99 92 C 122 70, 144 60, 178 54"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: shouldReveal ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          />
        </motion.svg>
      </div>
    </div>
  );
}

