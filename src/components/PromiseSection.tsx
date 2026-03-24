/* eslint-disable react/prop-types */
'use client';

import type { ComponentType } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import {
  ConversionUpChart,
  CostReductionChart,
  OrderDoubleChart,
  QualityRingChart,
} from '@/components/charts/PromiseStatsCharts';

const STATS: {
  label: string;
  Chart: ComponentType<{ active: boolean }>;
  highlight?: boolean;
}[] = [
  {
    label: 'تخفيض تكلفة المبيعة الواحدة حتى الى 40%',
    Chart: CostReductionChart,
  },
  {
    label: 'مضاعفة متوسط الطلب',
    Chart: OrderDoubleChart,
  },
  {
    label: 'رفع معدل التحويل عبر تحسين صفحات البيع ومتابعة فريق المبيعات',
    Chart: ConversionUpChart,
  },
  {
    label: 'تحسين جودة العملاء وليس فقط عددهم',
    Chart: QualityRingChart,
    highlight: true,
  },
];

export default function PromiseSection({ active }: { active: boolean }) {
  return (
    <section
      className="section promise-section bg-[#000000] text-white antialiased"
      id="section-4"
    >
      <div className="promise-section-shell">
      <div className="section-content promise-section-inner flex w-full min-w-0 max-w-[min(100%,920px)] flex-col items-center px-2.5 text-center sm:px-4">
        <Reveal active={active}>
          <h2 className="section-title section-title-light mb-5 max-sm:mb-4 sm:mb-10">
            أرقام تتحدث
          </h2>
        </Reveal>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
          {STATS.map((item, i) => (
            <Reveal key={item.label} active={active} delayMs={120 + i * 100}>
              <div
                className={`flex h-full min-w-0 flex-col items-center rounded-xl border px-3 pb-3.5 pt-3 transition-colors sm:rounded-2xl sm:px-4 sm:pb-5 sm:pt-4 ${
                  item.highlight
                    ? 'border-orange/35 bg-[rgba(234,88,12,0.08)] shadow-[0_0_28px_-14px_rgba(234,88,12,0.42)] sm:shadow-[0_0_40px_-12px_rgba(234,88,12,0.45)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]'
                }`}
              >
                <div className="relative w-full min-w-0 max-w-[min(100%,340px)] sm:max-w-[320px]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-1 opacity-40 sm:gap-1.5">
                    <span className="h-0.5 w-0.5 rounded-full bg-orange sm:h-1 sm:w-1" />
                    <span className="h-px min-w-0 flex-1 max-w-[100px] self-center bg-white/20 sm:max-w-[120px]" />
                    <span className="h-0.5 w-0.5 rounded-full bg-white/35 sm:h-1 sm:w-1" />
                  </div>
                  <div className="pt-3.5 sm:pt-5">
                    <item.Chart active={active} />
                  </div>
                </div>
                <p
                  className={`mt-2.5 w-full max-w-full px-0.5 text-[0.78rem] leading-relaxed sm:mt-4 sm:max-w-[340px] sm:px-0 sm:text-[0.85rem] sm:leading-snug ${
                    item.highlight ? 'text-white/95' : 'text-white/82'
                  }`}
                >
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
