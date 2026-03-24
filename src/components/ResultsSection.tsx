'use client';

import { Reveal } from '@/components/animations/Reveal';

type Props = {
  active: boolean;
  /** الانتقال لقسم القصة (القسم التالي المخصص) */
  onOpenStory: () => void;
};

export default function ResultsSection({ active, onOpenStory }: Props) {
  return (
    <section
      className="section dashboard-section flex w-full min-h-0 flex-col items-stretch overflow-y-auto bg-[var(--color-bg)]"
      id="section-8"
    >
      <div className="section-content results-content mx-auto flex w-full max-w-[720px] flex-col px-1 py-1 text-right sm:px-2">
        <Reveal active={active}>
          <h2 className="section-title text-center">نتائج وآراء التجار</h2>
        </Reveal>
        <Reveal active={active} delayMs={80}>
          <p className="results-intro mb-2 text-center text-[0.82rem] text-[var(--color-text-muted)] sm:mb-3 sm:text-[0.9rem]">
            قصة يوسف وصالح — مشروع عائلي حقق قفزة في المبيعات مع خطوات.
          </p>
        </Reveal>
        <Reveal active={active} delayMs={120}>
          <div className="case-study-video reels-frame mx-auto mb-2 aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-xl bg-black shadow-md sm:mb-3 sm:max-w-[260px]">
            <video
              className="h-full w-full object-cover"
              src="/assets/videos/yosef.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label="فيديو يوسف + صالح"
            />
          </div>
        </Reveal>

        <Reveal active={active} delayMs={160}>
          <div className="case-study-metrics mb-3 grid grid-cols-3 gap-1">
            <div className="results-metric-card rounded-lg border border-black/10 bg-[var(--color-bg-alt)] p-1.5 text-center shadow-sm sm:p-2">
              <span className="block text-[0.6rem] text-[var(--color-text-muted)] sm:text-[0.65rem]">
                المبيعات الشهر الأول
              </span>
              <span className="text-[0.82rem] font-bold text-orange sm:text-[0.95rem]">
                38,500 دولار
              </span>
            </div>
            <div className="results-metric-card rounded-lg border border-black/10 bg-[var(--color-bg-alt)] p-1.5 text-center shadow-sm sm:p-2">
              <span className="block text-[0.6rem] text-[var(--color-text-muted)] sm:text-[0.65rem]">
                الإنفاق الإعلاني
              </span>
              <span className="text-[0.82rem] font-bold text-[var(--color-text)] sm:text-[0.95rem]">
                3,225.82 دولار
              </span>
            </div>
            <div className="results-metric-card highlight rounded-lg border border-orange/20 bg-[var(--color-orange-light)] p-1.5 text-center shadow-sm sm:p-2">
              <span className="block text-[0.6rem] text-[var(--color-text-muted)] sm:text-[0.65rem]">
                ROAS
              </span>
              <span className="text-[0.95rem] font-bold text-orange sm:text-[1.05rem]">
                11.9
              </span>
            </div>
            <p className="col-span-3 mt-0.5 text-center text-[0.68rem] text-[var(--color-text-muted)]">
              أي أن كل دولار إعلانات جلب حوالي 11.9 دولار مبيعات
            </p>
          </div>
        </Reveal>

        <div className="mb-4 text-center">
          <button
            type="button"
            className="inline-block cursor-pointer rounded-lg border border-orange/35 bg-[var(--color-orange-light)] px-5 py-2.5 text-[0.9rem] font-semibold text-orange shadow-sm transition-all hover:bg-orange/20"
            onClick={onOpenStory}
          >
            عرض القصة والكلام
          </button>
        </div>
      </div>
    </section>
  );
}
