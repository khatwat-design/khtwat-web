'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function YousefSalihTraderPage() {
  useEffect(() => {
    const fbq = (window as any).fbq;
    if (typeof fbq !== 'function') return;
    fbq('trackCustom', 'Landing2TraderShown', { source: 'landing2', slug: 'yousef-salih' });
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 text-zinc-100 flex items-center justify-center p-6" dir="rtl">
      <section className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 text-right">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold">يوسف وصالح</h1>
          <span className="text-xs font-extrabold text-orange rounded-full border border-orange/30 px-3 py-1">ROAS 11.9</span>
        </div>

        <p className="mt-4 text-zinc-400 leading-relaxed">
          تفاصيل التجربة (placeholder): عرض الفيديو + رأي التاجر + ملخص أرقام المبيعات خلال الشهر الأول.
        </p>

        <div className="mt-6 rounded-2xl border border-zinc-800 bg-black/30 p-4">
          <div className="text-sm font-extrabold text-white">أبرز النتائج</div>
          <ul className="mt-3 space-y-2 text-zinc-300 text-sm">
            <li>مبيعات: 17,500 الى 38,500 دولار</li>
            <li>ROAS: 11.9</li>
            <li>إنفاق تسويقي: 3,225.82 دولار</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/landing2"
            className="inline-flex items-center justify-center rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c2410c]"
          >
            العودة لصفحة الهبوط
          </Link>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-white/5 px-6 py-3 text-sm font-bold text-zinc-100 border border-zinc-700"
          >
            الصفحة الرئيسية
          </a>
        </div>
      </section>
    </main>
  );
}
