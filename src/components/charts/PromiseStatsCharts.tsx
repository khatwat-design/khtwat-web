'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId, useMemo, useRef } from 'react';

function useShouldReveal(active: boolean) {
  const prefersReducedMotion = useReducedMotion();
  const hasRevealedRef = useRef(false);
  return useMemo(() => {
    if (prefersReducedMotion) return true;
    if (!active) return hasRevealedRef.current;
    hasRevealedRef.current = true;
    return true;
  }, [active, prefersReducedMotion]);
}

const ease = [0.16, 1, 0.3, 1] as const;

/** تخفيض تكلفة المبيعة — شريط يتقلص ليعكس −40٪ تقريباً */
export function CostReductionChart({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const reveal = useShouldReveal(active);
  const fullW = 232;

  if (prefersReducedMotion) {
    return (
      <svg viewBox="0 0 280 96" className="h-[84px] w-full min-w-0 sm:h-[100px]" aria-hidden>
        <rect x="24" y="22" width={fullW} height="14" rx="7" fill="rgba(255,255,255,0.1)" />
        <rect x="24" y="48" width={fullW * 0.6} height="20" rx="9" fill="rgba(234,88,12,0.9)" />
        <text x="140" y="88" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="11">
          أقل تكلفة
        </text>
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 280 96"
      className="h-[84px] w-full min-w-0 sm:h-[100px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: reveal ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden
    >
      <text x="24" y="14" fill="rgba(255,255,255,0.4)" fontSize="10">
        قبل
      </text>
      <rect x="24" y="22" width={fullW} height="14" rx="7" fill="rgba(255,255,255,0.1)" />
      <text x="24" y="44" fill="rgba(255,255,255,0.4)" fontSize="10">
        بعد
      </text>
      <motion.rect
        x="24"
        y="48"
        height="20"
        rx="9"
        fill="rgba(234,88,12,0.92)"
        initial={{ width: fullW }}
        animate={{ width: reveal ? fullW * 0.6 : fullW * 0.25 }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
      />
      <motion.text
        x="140"
        y="88"
        textAnchor="middle"
        fill="rgba(234,88,12,0.85)"
        fontSize="12"
        fontWeight="700"
        initial={{ opacity: 0 }}
        animate={{ opacity: reveal ? 1 : 0 }}
        transition={{ delay: 0.85, duration: 0.35 }}
      >
        −40%
      </motion.text>
    </motion.svg>
  );
}

/** مضاعفة متوسط الطلب — عمودان 1× و 2× */
export function OrderDoubleChart({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const reveal = useShouldReveal(active);
  const h1 = 36;
  const h2 = 72;
  const baseY = 88;

  if (prefersReducedMotion) {
    return (
      <svg viewBox="0 0 280 100" className="h-[90px] w-full min-w-0 sm:h-[104px]" aria-hidden>
        <rect x="52" y={baseY - h1} width="44" height={h1} rx="10" fill="rgba(255,255,255,0.15)" />
        <rect x="184" y={baseY - h2} width="44" height={h2} rx="10" fill="rgba(234,88,12,0.75)" />
        <text x="74" y="98" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11">
          1×
        </text>
        <text x="206" y="98" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11">
          2×
        </text>
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 280 100"
      className="h-[90px] w-full min-w-0 sm:h-[104px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: reveal ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden
    >
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="32"
          x2="248"
          y1={24 + i * 18}
          y2={24 + i * 18}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      <motion.rect
        x="52"
        y={baseY - h1}
        width="44"
        height={h1}
        rx="10"
        fill="rgba(255,255,255,0.18)"
        initial={{ scaleY: 0.2, opacity: 0.4 }}
        style={{ transformOrigin: `74px ${baseY}px` }}
        animate={reveal ? { scaleY: 1, opacity: 1 } : { scaleY: 0.2, opacity: 0.4 }}
        transition={{ duration: 0.65, ease, delay: 0.05 }}
      />
      <motion.rect
        x="184"
        y={baseY - h2}
        width="44"
        height={h2}
        rx="10"
        fill="rgba(234,88,12,0.88)"
        initial={{ scaleY: 0.15, opacity: 0.5 }}
        style={{ transformOrigin: `206px ${baseY}px` }}
        animate={reveal ? { scaleY: 1, opacity: 1 } : { scaleY: 0.15, opacity: 0.5 }}
        transition={{ duration: 0.85, ease, delay: 0.2 }}
      />
      <motion.path
        d="M 96 58 Q 140 42, 172 48"
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: reveal ? 1 : 0 }}
        transition={{ duration: 0.7, ease, delay: 0.25 }}
      />
      <text x="74" y="98" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontWeight="600">
        1×
      </text>
      <text x="206" y="98" textAnchor="middle" fill="rgba(234,88,12,0.9)" fontSize="11" fontWeight="700">
        2×
      </text>
    </motion.svg>
  );
}

/** رفع التحويل — منحنى صاعد */
export function ConversionUpChart({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const reveal = useShouldReveal(active);
  const path = 'M 28 78 C 72 72, 96 48, 132 38 S 208 22, 252 18';

  if (prefersReducedMotion) {
    return (
      <svg viewBox="0 0 280 96" className="h-[84px] w-full min-w-0 sm:h-[100px]" aria-hidden>
        <path
          d={`${path} L 252 88 L 28 88 Z`}
          fill="rgba(234,88,12,0.12)"
        />
        <path d={path} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 238 14 L 252 18 L 246 32" fill="none" stroke="rgba(234,88,12,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 280 96"
      className="h-[84px] w-full min-w-0 sm:h-[100px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: reveal ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden
    >
      <motion.path
        d={`${path} L 252 88 L 28 88 Z`}
        fill="rgba(234,88,12,0.14)"
        initial={{ opacity: 0 }}
        animate={{ opacity: reveal ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: reveal ? 1 : 0 }}
        transition={{ duration: 1.15, ease }}
      />
      <motion.path
        d="M 238 14 L 252 18 L 246 32"
        fill="none"
        stroke="rgba(234,88,12,0.95)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: reveal ? 1 : 0, opacity: reveal ? 1 : 0 }}
        transition={{ duration: 0.35, delay: 0.95 }}
      />
    </motion.svg>
  );
}

const R_OUT = 40;
const C_OUT = 2 * Math.PI * R_OUT;

/** جودة العملاء — حلقة + علامة صح مرسومة + نبض */
export function QualityRingChart({ active }: { active: boolean }) {
  const glowId = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const reveal = useShouldReveal(active);
  const cx = 140;
  const cy = 72;
  const checkPath = `M ${cx - 18} ${cy} L ${cx - 6} ${cy + 14} L ${cx + 22} ${cy - 18}`;

  if (prefersReducedMotion) {
    return (
      <svg viewBox="0 0 280 120" className="h-[92px] w-full min-w-0 sm:h-[104px]" aria-hidden>
        <circle
          cx={cx}
          cy={cy}
          r={R_OUT}
          fill="none"
          stroke="rgba(234,88,12,0.45)"
          strokeWidth="3"
        />
        <circle cx={cx} cy={cy} r="32" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <path
          d={checkPath}
          fill="none"
          stroke="rgba(234,88,12,0.95)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 280 120"
      className="h-[92px] w-full min-w-0 sm:h-[104px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: reveal ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden
    >
      <defs>
        <filter id={`promise-glow-${glowId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.circle
        transform={`rotate(-90 ${cx} ${cy})`}
        cx={cx}
        cy={cy}
        r={R_OUT}
        fill="none"
        stroke="rgba(234,88,12,0.5)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={C_OUT}
        initial={{ strokeDashoffset: C_OUT, opacity: 0.4 }}
        animate={{
          strokeDashoffset: reveal ? 0 : C_OUT,
          opacity: reveal ? 1 : 0.4,
        }}
        transition={{ duration: 0.95, ease, delay: 0.05 }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r="32"
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
        initial={{ scale: 0.88, opacity: 0 }}
        animate={reveal ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.45, delay: 0.12 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      <motion.path
        d={checkPath}
        fill="none"
        stroke="rgba(234,88,12,0.98)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#promise-glow-${glowId})`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: reveal ? 1 : 0 }}
        transition={{ duration: 0.55, ease, delay: 0.45 }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r="3"
        fill="rgba(234,88,12,0.55)"
        initial={{ opacity: 0, scale: 0 }}
        animate={reveal ? { opacity: [0, 0.75, 0], scale: [0.4, 2.4, 3] } : { opacity: 0, scale: 0 }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.55, delay: 1 }}
      />
    </motion.svg>
  );
}
