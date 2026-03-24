/* eslint-disable react/prop-types */
'use client';

import { Reveal, revealItemVariants } from '@/components/animations/Reveal';
import { motion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    title: 'تحليل البيانات',
    text: 'نبدأ بفهم عميق للبيانات الحالية لمتجرك وتحديد نقاط الضعف الفعلية في مسار الشراء.',
  },
  {
    num: '02',
    title: 'بناء الرسالة',
    text: 'نبني رسائل إعلانية مبنية على فهم سلوك المستهلك، لا على الشكل أو الجماليات فقط.',
  },
  {
    num: '03',
    title: 'الاختبار المنهجي',
    text: 'نطلق اختبارات منظمة لتحديد أفضل الإعلانات أداءً قبل ضخ الميزانية الكاملة.',
  },
  {
    num: '04',
    title: 'التوسع الذكي',
    text: 'بعد إثبات النتائج، نوسّع الحملات الرابحة بطريقة تحافظ على الكفاءة وتزيد المبيعات.',
  },
];

export default function SolutionSection({ active }: { active: boolean }) {
  return (
    <section
      className="section solution-section bg-[var(--color-bg)] text-[var(--color-text)]"
      id="section-3"
    >
      <div className="section-content solution-section-inner flex w-full max-w-[920px] flex-col items-center justify-center px-3 pb-2 text-center max-sm:mx-auto max-sm:max-w-[min(100%,22rem)] sm:px-4 sm:pb-0 -translate-y-2 sm:-translate-y-3">
        <Reveal active={active}>
          <h2 className="section-title block w-full max-w-full text-center max-sm:px-1">
            الحل
          </h2>
        </Reveal>
        <Reveal active={active} delayMs={80}>
          <p className="mb-5 w-full max-w-[min(100%,600px)] px-0.5 text-center text-[0.92rem] leading-relaxed text-[var(--color-text-muted)] sm:mb-8 sm:px-0 sm:text-[1rem]">
            نظام تسويق بالأداء مبني على أربع خطوات واضحة تحول إعلاناتك من مصروف إلى استثمار حقيقي
          </p>
        </Reveal>
        <div className="grid w-full max-w-[900px] -translate-x-2 grid-cols-1 justify-items-center gap-3 sm:-translate-x-3 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))] sm:justify-items-stretch">
          {STEPS.map((step) => (
            <Reveal key={step.num} active={active} delayMs={Math.max(0, Number(step.num) - 1) * 90}>
              <motion.div
                className="problem-card relative flex w-full max-w-[min(100%,20rem)] min-h-[100px] flex-col items-center justify-center rounded-xl border border-white/10 bg-black p-3 pb-4 pt-7 text-center shadow-md transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg sm:max-w-none sm:min-h-[118px]"
                variants={revealItemVariants}
                initial="hidden"
                animate={active ? 'visible' : 'hidden'}
                custom={Number(step.num) - 1}
              >
                <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[0.65rem] font-bold text-orange">
                  {step.num}
                </span>
                <h3 className="text-center text-[0.8rem] font-bold leading-snug text-white">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-full text-center text-[0.72rem] font-normal leading-relaxed text-white/75 sm:text-[0.75rem]">
                  {step.text}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
