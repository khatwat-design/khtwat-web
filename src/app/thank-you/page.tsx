'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function ThankYouPage() {
  useEffect(() => {
    const fbq = (window as any).fbq;
    if (typeof fbq !== 'function') return;
    // حدث مخصص لتمييز ظهور صفحة الشكر في Events Manager
    fbq('trackCustom', 'ThankYouPageShown', { source: 'contact' });
  }, []);

  return (
    <main
      className="min-h-screen bg-neutral-950 text-zinc-100 flex items-center justify-center p-6"
      dir="rtl"
    >
      <section className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center shadow-xl">
        <div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10"
          aria-hidden
        >
          <svg
            className="h-8 w-8 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="mb-3 text-2xl sm:text-3xl font-extrabold text-white">شكراً لثقتك بخطوات</h1>
        <p className="mx-auto max-w-md text-zinc-400 leading-relaxed">
          تم استلام طلبك بنجاح. سيتواصل فريقنا معك خلال 24-48 ساعة عبر البريد أو الواتساب.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c2410c]"
          >
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </section>
    </main>
  );
}
