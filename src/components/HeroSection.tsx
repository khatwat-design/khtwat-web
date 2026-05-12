'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import HeroImpactDiagram from '@/components/charts/HeroImpactDiagram';

/** بعد انتهاء ظهور النص تقريباً — ثم يصعد الرسم من الأسفل */
const DIAGRAM_SLIDE_DELAY_S = 1.05;
/** بدء رسم الخط والنبض بعد بداية حركة الصعود قليلاً */
const DIAGRAM_DRAW_DELAY_MS = 1120;

export default function HeroSection({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [drawDiagram, setDrawDiagram] = useState(false);

  useEffect(() => {
    if (!active) {
      setDrawDiagram(false);
      return;
    }
    if (prefersReducedMotion) {
      setDrawDiagram(true);
      return;
    }
    const id = window.setTimeout(() => setDrawDiagram(true), DIAGRAM_DRAW_DELAY_MS);
    return () => clearTimeout(id);
  }, [active, prefersReducedMotion]);

  const title = 'انقل مبيعات متجرك من 20,000 إلى 80,000 دولار شهرياً';
  const subtitle =
    'نحن لا نركز على "إطلاق حملة" بل على بناء نظام مبيعات مستقر وقابل للتوسع';

  return (
    <section
      className="section hero-section active bg-[var(--color-bg-alt)] flex flex-col items-center justify-center"
      id="section-1"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] to-[var(--color-bg-alt)] opacity-60 pointer-events-none"
        initial={{ opacity: 0.0 }}
        animate={active ? { opacity: 0.65 } : { opacity: 0.0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Background particles removed for cleaner premium look */}

      <div className="section-content relative z-10 mx-auto flex w-full max-w-[min(92vw,780px)] flex-1 min-h-0 flex-col items-center justify-center text-center px-3 sm:px-4">
        <motion.h1
          className="mb-4 w-full max-w-[780px] text-[clamp(1.5rem,4.8vw,2.85rem)] font-extrabold leading-tight text-black"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14, clipPath: 'inset(0 0 100% 0)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : active
                ? { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }
                : { opacity: 0, y: 14, clipPath: 'inset(0 0 100% 0)' }
          }
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0 }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="mt-8 flex w-full max-w-[min(100%,420px)] -translate-x-3 justify-center sm:mt-10 sm:max-w-[min(100%,360px)] sm:-translate-x-5"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 52 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : active
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 52 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  delay: DIAGRAM_SLIDE_DELAY_S,
                  duration: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
        >
          <HeroImpactDiagram draw={drawDiagram} />
        </motion.div>

        <motion.p
          className="hero-subtitle mt-8 w-full max-w-[520px] text-[clamp(0.95rem,2vw,1.15rem)] font-normal leading-snug text-[var(--color-text-muted)] sm:mt-10"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? { opacity: 1 } : active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: 0.82,
            ease: [0.16, 1, 0.3, 1],
            delay: prefersReducedMotion ? 0 : DIAGRAM_SLIDE_DELAY_S + 0.45,
          }}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
