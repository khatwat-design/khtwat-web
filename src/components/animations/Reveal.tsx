/* eslint-disable react/prop-types */
'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMemo, useRef } from 'react';

type RevealProps = {
  active: boolean;
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Reveal wrapper that animates once when the section becomes active.
 * It avoids fighting with the existing section scroll/navigation logic.
 */
export function Reveal({ active, children, className, delayMs = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasRevealedRef = useRef(false);

  const shouldReveal = useMemo(() => {
    if (!active) return hasRevealedRef.current;
    hasRevealedRef.current = true;
    return true;
  }, [active]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{
        duration: 0.6,
        delay: delayMs / 1000,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  );
}

export const revealItemVariants: any = {
  hidden: (index: number) => ({ opacity: 0, y: 14, filter: 'blur(4px)' }),
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.45, delay: index * 0.08, ease: 'easeOut' },
  }),
};

export const staggerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

