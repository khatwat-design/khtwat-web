'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function FloatingCtaButton({
  onClick,
}: {
  onClick: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[1002]"
      animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 2.3, ease: 'easeInOut', repeat: Infinity }
      }
    >
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="انتقل إلى قسم تواصل معنا"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="group relative overflow-hidden rounded-full border border-white/15 bg-black/85 px-5 py-3 shadow-lg backdrop-blur transition-colors hover:bg-black/95"
      >
        <span className="relative z-10 flex items-center gap-2 text-sm sm:text-[0.95rem] font-extrabold text-white">
          <span className="inline-block">
            اطلب استشارة
          </span>
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-orange/90 transition group-hover:bg-orange"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </span>
        </span>

        {!prefersReducedMotion && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(234,88,12,0.35),transparent_55%)]"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.0, ease: 'easeInOut', repeat: Infinity }}
          />
        )}
      </motion.button>
    </motion.div>
  );
}

