'use client';

import { useCallback, useEffect, useRef } from 'react';

type Props = { currentSection: number };

const PROBLEMS = [
  { num: '01', text: 'تركيز مفرط على شكل الإعلان لا على الرسالة' },
  { num: '02', text: 'الاعتماد على إعلان واحد ناجح ثم استنزافه' },
  { num: '03', text: 'ضعف في فهم سلوك المستهلك' },
  { num: '04', text: 'إدارة عشوائية للميزانية' },
  { num: '05', text: 'غياب نظام اختبار منهجي' },
  {
    num: '06',
    text: 'يتم ربط نمو المتاجر فقط بزيادة الميزانية الإعلانية وهذا غير صحيح',
  },
];

export default function ProblemsSection({ currentSection }: Props & { active?: boolean }) {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const animatedRef = useRef(false);

  useEffect(() => {
    PROBLEMS.forEach((_, i) => {
      const el = cardsRef.current[i];
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
      }
    });
  }, []);

  const runAnimation = useCallback(() => {
    if (animatedRef.current) return;
    animatedRef.current = true;
    PROBLEMS.forEach((_, index) => {
      const el = cardsRef.current[index];
      if (!el) return;
      setTimeout(() => {
        el.style.transition = 'all 0.6s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        for (let i = 0; i < index; i++) {
          const prev = cardsRef.current[i];
          if (prev) prev.style.opacity = '0.5';
        }
      }, index * 300);
    });
  }, []);

  useEffect(() => {
    if (currentSection === 2) runAnimation();
  }, [currentSection, runAnimation]);

  return (
    <section
      className="section problems-section bg-[var(--color-bg)]"
      id="section-2"
    >
      <div className="section-content problems-section-inner flex w-full flex-col items-center justify-center text-center max-sm:mx-auto max-sm:max-w-[min(100%,22rem)]">
        <h2 className="section-title max-sm:block max-sm:w-full max-sm:px-1 max-sm:text-center">
          لماذا أغلب المتاجر لا تنمو رغم الميزانيات الكبيرة؟
        </h2>
        <div className="grid w-full max-w-[900px] grid-cols-1 justify-items-center gap-3 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))] sm:justify-items-stretch">
          {PROBLEMS.map((item, i) => (
            <div
              key={item.num}
              ref={(r) => {
                if (r) cardsRef.current[i] = r;
              }}
              className="problem-card relative flex w-full max-w-[min(100%,20rem)] min-h-[90px] flex-col items-center justify-center rounded-xl border border-white/10 bg-black p-3 pt-7 text-center shadow-md transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg sm:max-w-none"
            >
              <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[0.65rem] font-bold text-orange sm:left-auto sm:right-3 sm:translate-x-0">
                {item.num}
              </span>
              <h3 className="text-[0.8rem] font-bold leading-snug text-white max-sm:text-center">
                {item.text}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
