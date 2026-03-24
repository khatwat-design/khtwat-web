/* eslint-disable react/prop-types */
'use client';

import { Reveal } from '@/components/animations/Reveal';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const STORY_PARAS = [
  'يوسف وصالح يديرون مشروع عائلي، وكانت مبيعات متجرهم تقريباً 17,500 دولار شهرياً. الأرقام كانت جيدة لكنهم كانوا يشعرون أن البراند لديه فرصة أكبر للنمو.',
  'لهذا قرروا العمل مع وكالة خطوات حتى يوسعوا مبيعاتهم عبر التسويق بالأداء. بعد مرحلة البحث والتحليل و اثناء مرحلة الاستراتيجية وضعنا هدف بسيط للشهر الأول: الوصول إلى 25,000 دولار مبيعات.',
  'الخطة كانت إطلاق حملة إعلانية مع 20 فيديو بيعي لاختبار عدة زوايا إعلانية، لكن بسبب ضيق الوقت يوسف وصالح تمكنوا من إنتاج 8 فيديوهات فقط. رغم ذلك بدأنا العمل بهذه الفيديوهات، ومع الاختبار والتحسين المستمر للحملات جاءت النتيجة.',
];

const paraVariants: any = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function StorySection({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = 0;
  }, [active]);

  return (
    <section
      className="section story-section relative flex min-h-0 flex-col overflow-hidden bg-[#000000] text-white antialiased"
      id="section-9"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-orange/12 to-transparent sm:h-44"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7 }}
      />

      <div className="section-content story-section-inner relative z-[1] flex min-h-0 w-full max-w-[min(100%,34rem)] flex-1 flex-col px-4 py-2 sm:max-w-[36rem] sm:px-6 sm:py-3">
        <Reveal active={active}>
          <h2 className="section-title section-title-light mb-2 block w-full px-1 text-center sm:mb-3">
            القصة كاملة
          </h2>
        </Reveal>
        <Reveal active={active} delayMs={50}>
          <p className="mb-6 text-center text-[0.8rem] font-medium tracking-wide text-white/45 sm:mb-8 sm:text-[0.85rem]">
            يوسف وصالح — رحلة مع خطوات
          </p>
        </Reveal>

        <div
          ref={scrollRef}
          id="story-section-scroll"
          className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-0.5 pb-10 pt-1 sm:px-1"
          role="region"
          aria-label="نص القصة"
        >
          <div className="min-h-[min(100%,calc(100dvh-260px))] space-y-7 text-right sm:space-y-9">
            {STORY_PARAS.map((text, i) =>
              prefersReducedMotion ? (
                <p
                  key={i}
                  className="text-[0.94rem] font-normal leading-[1.85] text-white/[0.88] sm:text-[1.02rem] sm:leading-[1.9]"
                >
                  {text}
                </p>
              ) : (
                <motion.p
                  key={i}
                  custom={i}
                  variants={paraVariants}
                  initial="hidden"
                  animate={active ? 'visible' : 'hidden'}
                  className="text-[0.94rem] font-normal leading-[1.85] text-white/[0.88] sm:text-[1.02rem] sm:leading-[1.9]"
                >
                  {text}
                </motion.p>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
