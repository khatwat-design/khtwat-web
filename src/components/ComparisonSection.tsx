/* eslint-disable react/prop-types */
'use client';

import { Reveal, revealItemVariants } from '@/components/animations/Reveal';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

const ROWS = [
  {
    other: 'تخصص عام و محاولة تقديم جميع الخدمات مثل التسويق، الإنتاج الفني، البرمجة، ادارة صفحات التواصل الاجتماعي',
    steps: 'تخصص دقيق فقط التسويق بالاداء و الخدمات المرتبطة به',
  },
  {
    other: 'تستقطب مشاريع متنوعة',
    steps: 'فقط الذي يمتلك مخزون عالي من منتج واحد او مجموعة منتجات',
  },
  {
    other: 'غالباً الفريق من دولة وثقافة واحدة',
    steps: 'موظفي خطوات من 5 جنسيات عربية بثقافات مختلفة (العراق، مصر، سوريا، الاردن، فلسطين) مما يوفر ثقافات و خبرات متنوعة وسرعة حل المشكلات',
  },
  {
    other: 'تقارير بسيطة Likes، Reach، CTR',
    steps: 'تقارير متقدمة ROAS، CPA، Conversion Rate، نقاط الاختناق في مسار الشراء، واتخاذ قرارات استثمارية ذكية',
  },
  {
    other: 'نتائج قصيرة المدى، غالباً تزول بعد انتهاء الحملات',
    steps: 'بناء نظام نمو مستمر وتحسين مستمر، استقرار النتائج، تحويل كل دولار إلى قيمة حقيقية',
  },
];

const AUTO_ADVANCE_MS = 4200;

export default function ComparisonSection({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeRow, setActiveRow] = useState(0);

  const goTo = useCallback((i: number) => {
    setActiveRow(((i % ROWS.length) + ROWS.length) % ROWS.length);
  }, []);

  useEffect(() => {
    if (!active) {
      setActiveRow(0);
      return;
    }
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveRow((i) => (i + 1) % ROWS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [active, prefersReducedMotion]);

  return (
    <section
      className="section comparison-section overflow-x-hidden bg-[var(--color-bg)]"
      id="section-7"
    >
      <div className="section-content comparison-content flex w-full min-w-0 max-w-[880px] flex-col items-center px-2.5 text-center sm:px-4">
        <Reveal active={active}>
          <h2 className="section-title mx-auto mb-3 block max-w-[min(100%,36rem)] px-1 text-center sm:mb-4">
            ما الفرق بين وكالات التسويق و وكالة خطوات
          </h2>
        </Reveal>

        {/* موبايل: بطاقة + نقاط */}
        <div className="w-full max-w-[min(100%,22rem)] sm:hidden">
          {prefersReducedMotion ? (
            <div className="flex flex-col gap-3">
              {ROWS.map((row, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl border border-[var(--color-grey-light)] bg-white text-right shadow-sm"
                >
                  <div className="border-b border-[var(--color-grey-light)] bg-zinc-50 px-3 py-2.5">
                    <span className="mb-1 block text-[0.65rem] font-bold text-[var(--color-text-muted)]">
                      وكالات التسويق
                    </span>
                    <p className="m-0 text-[0.82rem] leading-relaxed text-[var(--color-text)]">
                      {row.other}
                    </p>
                  </div>
                  <div className="bg-[var(--color-orange-light)] px-3 py-2.5">
                    <span className="mb-1 block text-[0.65rem] font-bold text-orange">
                      وكالة خطوات
                    </span>
                    <p className="m-0 text-[0.82rem] font-medium leading-relaxed text-[var(--color-text)]">
                      {row.steps}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeRow}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden rounded-xl border border-[var(--color-grey-light)] bg-white text-right shadow-md"
                >
                  <div className="border-b border-[var(--color-grey-light)] bg-zinc-50 px-3 py-3">
                    <span className="mb-1.5 block text-[0.65rem] font-bold text-[var(--color-text-muted)]">
                      وكالات التسويق
                    </span>
                    <p className="m-0 text-[0.84rem] leading-relaxed text-[var(--color-text)]">
                      {ROWS[activeRow].other}
                    </p>
                  </div>
                  <div className="bg-[var(--color-orange-light)] px-3 py-3">
                    <span className="mb-1.5 block text-[0.65rem] font-bold text-orange">
                      وكالة خطوات
                    </span>
                    <p className="m-0 text-[0.84rem] font-medium leading-relaxed text-[var(--color-text)]">
                      {ROWS[activeRow].steps}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div
                className="mt-4 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="تنقّل بين نقاط المقارنة"
              >
                {ROWS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === activeRow}
                    aria-label={`نقطة المقارنة ${i + 1} من ${ROWS.length}`}
                    onClick={() => goTo(i)}
                    className="touch-manipulation rounded-full p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  >
                    <motion.span
                      className={`block rounded-full ${
                        i === activeRow
                          ? 'h-2.5 w-2.5 bg-orange shadow-[0_0_0_3px_rgba(234,88,12,0.25)]'
                          : 'h-2 w-2 bg-zinc-300'
                      }`}
                      animate={
                        i === activeRow && active
                          ? { scale: [1, 1.12, 1] }
                          : { scale: 1 }
                      }
                      transition={{
                        duration: 1.6,
                        repeat: active && i === activeRow ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* سطح المكتب: جدول + عمود نقاط في الوسط */}
        <div className="hidden w-full max-w-full sm:block">
          <div className="comparison-table-wrap overflow-x-auto rounded-xl border border-[var(--color-grey-light)] shadow-md">
            <table className="comparison-table w-full min-w-[560px] border-collapse text-[0.88rem] md:text-[0.9rem]">
              <thead>
                <tr>
                  <th className="border border-[var(--color-grey-light)] bg-[var(--color-text-muted)] p-2.5 text-right font-bold text-white md:p-3">
                    وكالات التسويق
                  </th>
                  <th
                    className="w-11 min-w-[2.75rem] border border-[var(--color-grey-light)] bg-zinc-100 p-1 text-center text-[0.65rem] font-semibold text-zinc-500 md:w-14 md:min-w-[3.5rem]"
                    aria-hidden
                  >
                    <span className="flex flex-col items-center gap-0.5 leading-none">
                      <span className="text-orange">●</span>
                      <span className="scale-75 text-zinc-400">⋯</span>
                    </span>
                  </th>
                  <th className="border border-[var(--color-grey-light)] bg-black p-2.5 text-right font-bold text-white md:p-3">
                    وكالة خطوات
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <motion.tr
                    key={i}
                    variants={revealItemVariants}
                    initial="hidden"
                    animate={active ? 'visible' : 'hidden'}
                    custom={i}
                    className={i === activeRow && active ? 'bg-orange/[0.04]' : ''}
                  >
                    <td className="border border-[var(--color-grey-light)] p-2.5 text-right align-middle even:bg-gray-50 md:p-3">
                      <span className="block leading-relaxed">{row.other}</span>
                    </td>
                    <td className="relative border border-[var(--color-grey-light)] bg-zinc-50/90 p-1 align-middle md:p-1.5">
                      <div className="flex min-h-[2.5rem] items-center justify-center md:min-h-[3rem]">
                        <motion.button
                          type="button"
                          aria-label={`الانتقال إلى نقطة المقارنة ${i + 1}`}
                          aria-current={i === activeRow ? 'true' : undefined}
                          onClick={() => goTo(i)}
                          className="flex touch-manipulation items-center justify-center rounded-full p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                          animate={
                            i === activeRow && active && !prefersReducedMotion
                              ? { scale: [1, 1.08, 1] }
                              : { scale: 1 }
                          }
                          transition={{
                            duration: 1.5,
                            repeat:
                              active && i === activeRow && !prefersReducedMotion
                                ? Infinity
                                : 0,
                            ease: 'easeInOut',
                          }}
                        >
                          <span
                            className={`block rounded-full transition-colors duration-300 ${
                              i === activeRow
                                ? 'h-3 w-3 bg-orange shadow-[0_0_0_4px_rgba(234,88,12,0.2)]'
                                : 'h-2 w-2 bg-zinc-300 hover:bg-zinc-400'
                            }`}
                          />
                        </motion.button>
                      </div>
                    </td>
                    <td className="border border-[var(--color-grey-light)] bg-[var(--color-orange-light)] p-2.5 text-right align-middle font-medium text-[var(--color-text)] md:p-3">
                      <span className="block leading-relaxed">{row.steps}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
