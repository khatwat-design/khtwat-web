/* eslint-disable react/prop-types */
'use client';

import { Reveal } from '@/components/animations/Reveal';
import { motion, useReducedMotion } from 'framer-motion';

const MISSION_TEXT =
  'مهمتنا هي أن نساعد المتاجر الإلكترونية على بناء منظومة تسويق بالأداء تحقق مبيعات مستقرة وتدعم نمو البراند على المدى الطويل.';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.2 },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function MissionSection({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="section mission-section bg-[#000000] text-white antialiased"
      id="section-6"
    >
      <div className="section-content mission-section-inner relative flex w-full min-w-0 max-w-[640px] flex-col items-center justify-center px-3 text-center sm:px-6">
        <Reveal active={active}>
          <h2 className="section-title section-title-light relative z-[1] mb-6 block w-full text-center sm:mb-8">
            مهمتنا
          </h2>
        </Reveal>

        {prefersReducedMotion ? (
          <p className="relative z-[1] m-0 max-w-[min(100%,34rem)] text-[0.95rem] font-medium leading-relaxed text-white/88 sm:text-[1.05rem]">
            {MISSION_TEXT}
          </p>
        ) : (
          <div className="relative z-[1] flex w-full max-w-[min(100%,34rem)] flex-col items-center">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[40%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/25 blur-[64px] sm:h-56 sm:w-56"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={
                active
                  ? {
                      opacity: [0.28, 0.5, 0.28],
                      scale: [1, 1.1, 1],
                    }
                  : { opacity: 0, scale: 0.85 }
              }
              transition={{
                duration: 3.2,
                repeat: active ? Infinity : 0,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              className="flex w-full flex-col items-center"
              variants={containerVariants}
              initial="hidden"
              animate={active ? 'visible' : 'hidden'}
            >
              <motion.div
                variants={itemVariants}
                className="mb-5 h-1 w-12 rounded-full bg-gradient-to-l from-orange to-orange/40 sm:mb-6 sm:w-16"
              />

              <motion.p
                variants={itemVariants}
                className="m-0 text-[0.92rem] font-medium leading-relaxed text-white/90 sm:text-[1.05rem]"
              >
                {MISSION_TEXT}
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-6 flex items-center justify-center gap-1.5 sm:mt-8"
                aria-hidden
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-orange/90"
                    animate={
                      active
                        ? {
                            opacity: [0.35, 1, 0.35],
                            scale: [0.85, 1.15, 0.85],
                          }
                        : { opacity: 0.3, scale: 1 }
                    }
                    transition={{
                      duration: 1.8,
                      repeat: active ? Infinity : 0,
                      delay: i * 0.22,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
