'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ARAB_COUNTRIES,
  DIAL_OPTIONS,
  dialForCountry,
  whatsappPlaceholderForCountry,
} from '@/lib/arabCountries';

type SlideId = 1 | 2 | 3 | 4 | 5 | 6;
const SLIDES: SlideId[] = [1, 2, 3, 4, 5, 6];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function trackCustom(eventName: string, params?: Record<string, unknown>) {
  const fbq = (window as any)?.fbq;
  if (typeof fbq !== 'function') return;
  try {
    if (params) fbq('trackCustom', eventName, params);
    else fbq('trackCustom', eventName);
  } catch {
    // ignore
  }
}

function trackLead() {
  const fbq = (window as any)?.fbq;
  if (typeof fbq !== 'function') return;
  try {
    fbq('track', 'Lead');
  } catch {
    // ignore
  }
}

function trackLanding2Lead() {
  const fbq = (window as any)?.fbq;
  if (typeof fbq !== 'function') return;
  try {
    fbq('track', 'Lead');
    fbq('trackCustom', 'Landing2Lead', { source: 'landing2' });
  } catch {
    // ignore
  }
}

export default function Landing2Page() {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const isLockedRef = useRef(false);

  const slideId = SLIDES[slideIndex];

  useEffect(() => {
    // حدث عند ظهور كل سلايد (للتتبّع)
    trackCustom('Landing2SlideShown', { slide: slideId });
  }, [slideId]);

  useEffect(() => {
    const lock = () => {
      if (isLockedRef.current) return false;
      isLockedRef.current = true;
      window.setTimeout(() => {
        isLockedRef.current = false;
      }, 900);
      return true;
    };

    const go = (dir: -1 | 1) => {
      if (!lock()) return;
      setSlideIndex((i) => clamp(i + dir, 0, SLIDES.length - 1));
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 25) return;
      if (e.deltaY > 0) go(1);
      else go(-1);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') go(1);
      if (e.key === 'ArrowUp') go(-1);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      // eslint-disable-next-line prefer-destructuring
      (window as any).__landing2_touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const startY = (window as any).__landing2_touchStartY as number | undefined;
      if (!startY) return;
      if (e.changedTouches.length !== 1) return;
      const endY = e.changedTouches[0].clientY;
      const deltaY = startY - endY;
      if (Math.abs(deltaY) < 60) return;
      if (deltaY > 0) go(1);
      else go(-1);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  const transition = useMemo(
    () => ({
      duration: prefersReducedMotion ? 0 : 0.65,
    }),
    [prefersReducedMotion]
  );

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden bg-[var(--color-bg-alt)]"
      dir="rtl"
    >
      <div className="fixed left-4 right-4 top-4 z-[100]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <a href="/" aria-label="وكالة خطوات - الرئيسية" className="flex items-center">
              <img
                src="/assets/img/logo.png"
                alt="وكالة خطوات"
                className="h-9 w-auto max-w-[130px] object-contain"
                onError={(e) => {
                  const t = e.currentTarget;
                  t.style.display = 'none';
                }}
              />
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-black/70">
            <span>{slideId}/6</span>
          </div>
        </div>
        <div className="mt-3 h-2 rounded-full bg-black/10 overflow-hidden">
          <div
            className="h-full bg-orange"
            style={{
              width: `${((slideIndex + 1) / SLIDES.length) * 100}%`,
              transition: 'width 450ms ease',
            }}
          />
        </div>
      </div>

      <AnimatePresence initial={false} mode="wait">
        <motion.section
          key={slideId}
          className="min-h-screen w-full flex items-center justify-center px-4 py-20"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          transition={transition}
        >
          {slideId === 1 && <Slide1 />}
          {slideId === 2 && <Slide2 />}
          {slideId === 3 && <Slide3 />}
          {slideId === 4 && <Slide4 />}
          {slideId === 5 && <Slide5 />}
          {slideId === 6 && <Slide6 />}
        </motion.section>
      </AnimatePresence>
    </main>
  );
}

function useInViewOnce<T extends HTMLElement>(
  rootMargin = '0px 0px -10% 0px'
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView];
}

function Slide1() {
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="w-full max-w-4xl">
      <motion.h1
        className={`mx-auto max-w-[900px] text-[clamp(1.7rem,5.2vw,3.2rem)] font-extrabold leading-tight text-black text-center transform-gpu transition-all duration-700 ease-out ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        شلون ممكن نحول متجرك إلى{' '}
        <span className="relative inline-block align-baseline">
          <span className="absolute inset-0 -z-10 blur-xl bg-gradient-to-r from-orange-500/35 to-orange-300/30 rounded-full" />
          <span
            className={`bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-orange-400 ${
              inView ? 'hero-shimmer' : ''
            }`}
          >
            آلة مبيعات
          </span>
        </span>{' '}
        لا تتوقف
      </motion.h1>

      <div className="relative mt-8 rounded-[28px] border border-orange-100/70 bg-orange-50/70 p-3 sm:p-5">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_20%,rgba(251,146,60,0.15),transparent_40%),linear-gradient(120deg,rgba(17,24,39,0.03)_1px,transparent_1px)] [background-size:100%_100%,24px_24px]" />

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Right card */}
          <motion.div
            className={`rounded-2xl border border-black/5 bg-white p-5 sm:p-6 shadow-xl shadow-orange-100/70 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-slate-800 font-extrabold text-[1.02rem] sm:text-[1.08rem]">
              في وكالة خطوات ما نقدم خدمات متفرقة.
            </h3>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              نشتغل ضمن نظام تسويقي متكامل هدفه زيادة مبيعات متجرك وتحقيق أفضل
              عائد من التسويق وهذا يتم ضمن اشتراك واحد.
            </p>
          </motion.div>

          {/* Left card + timeline */}
          <motion.div
            className={`rounded-2xl border border-white/50 bg-gradient-to-br from-orange-100/90 to-orange-200/85 p-5 sm:p-6 shadow-xl shadow-orange-200/50 backdrop-blur-md transform-gpu transition-all duration-700 ease-out ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="absolute inset-0 rounded-full blur-xl bg-orange-300/50" />
                <div
                  className={`relative h-20 w-20 rounded-full border border-white/70 bg-white/70 shadow-[0_0_30px_rgba(251,146,60,0.4)] flex items-center justify-center ${
                    inView ? 'gear-enter' : 'scale-0 opacity-0'
                  }`}
                >
                  <div className="relative">
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-9 w-9 text-orange-600 ${inView ? 'gear-spin-slow' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.7 1.7 0 0 0 .33 1.82l.04.04a2 2 0 1 1-2.83 2.83l-.04-.04A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.06a1.7 1.7 0 0 0-.4-1.1 1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.82.33l-.04.04a2 2 0 1 1-2.83-2.83l.04-.04A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2.94a2 2 0 1 1 0-4H3a1.7 1.7 0 0 0 1.1-.4 1.7 1.7 0 0 0 .6-1A1.7 1.7 0 0 0 4.37 6.4l-.04-.04a2 2 0 1 1 2.83-2.83l.04.04A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2.94a2 2 0 1 1 4 0V3a1.7 1.7 0 0 0 .4 1.1 1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.82-.33l.04-.04a2 2 0 1 1 2.83 2.83l-.04.04A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.06a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.1.4 1.7 1.7 0 0 0-.5 1.2Z" />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-orange-500 absolute -bottom-2 -left-2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 1v6h-6" />
                      <path d="M3 11a8 8 0 0 1 13.66-5.66L17 7" />
                      <path d="M7 23v-6h6" />
                      <path d="M21 13a8 8 0 0 1-13.66 5.66L7 17" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="text-orange-600 text-xs font-bold">النقطة الأساسية</div>
              <div className="mt-1 text-zinc-900 font-extrabold text-xl sm:text-2xl">
                نظام + قياس + تحسين
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 sm:gap-3">
              {['تحليل', 'تنفيذ', 'تحسين'].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full bg-white px-4 py-1.5 text-[0.78rem] sm:text-sm font-bold text-zinc-800 shadow-md shadow-black/10 border border-black/5 transform-gpu transition-all duration-300 ease-out ${
                    inView ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                  }`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <div className="relative flex items-center justify-center gap-7 sm:gap-10">
                <svg
                  aria-hidden
                  className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 w-[calc(100%-1rem)] h-12 text-orange-300/80"
                  viewBox="0 0 360 48"
                  preserveAspectRatio="none"
                >
                  <path
                    pathLength={1}
                    className={inView ? 'timeline-draw' : ''}
                    d="M10,24 C55,4 105,44 180,24 C255,4 305,44 350,24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>

                {[1, 2, 3].map((n, idx) => {
                  return (
                    <div
                      key={n}
                      className={`relative z-10 transform-gpu transition-all duration-500 ease-out ${
                        inView ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                      }`}
                      style={{ transitionDelay: `${600 + idx * 100}ms` }}
                    >
                      <span className="absolute -top-2 -right-1.5 h-5 min-w-5 rounded-full bg-orange-500 text-white text-[10px] font-extrabold flex items-center justify-center px-1 shadow">
                        {n}
                      </span>
                      <div className="h-14 w-14 rounded-full border-2 border-orange-300 bg-white shadow-[0_0_18px_rgba(251,146,60,0.35)] flex items-center justify-center">
                        {n === 1 && (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                          </svg>
                        )}
                        {n === 2 && (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.4-3.4a6 6 0 0 1-7.7 7.7l-6.8 6.8a2 2 0 1 1-2.8-2.8l6.8-6.8a6 6 0 0 1 7.7-7.7z" />
                          </svg>
                        )}
                        {n === 3 && (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m22 7-8.5 8.5-5-5L2 17" />
                            <path d="M16 7h6v6" />
                          </svg>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Slide2() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>();
  const services = [
    {
      title: 'البحث والتحليل',
      desc: 'نبدأ بفهم السوق بشكل عميق، ندرس المنافسين وسلوك العملاء لاكتشاف الزوايا التسويقية الأقوى.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      ),
    },
    {
      title: 'بناء استراتيجية التسويق بالأداء',
      desc: 'نحدد القنوات والجمهور وخطة الاختبارات والتحسين المستمر للوصول لأعلى عائد من الميزانية.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19h16" />
          <path d="M6 15l3-3 3 2 5-5" />
          <path d="M15 9h2v2" />
        </svg>
      ),
    },
    {
      title: 'كتابة نصوص الحملات الإعلانية',
      desc: 'نصوص بيع مبنية على فهم العميل، إبراز قيمة المنتج، ومعالجة الاعتراضات لرفع التحويل.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z" />
        </svg>
      ),
    },
    {
      title: 'إنشاء صفحات الهبوط',
      desc: 'نصمم صفحات واضحة ومقنعة مع تجربة استخدام محسنة لتحويل الزوار إلى عملاء.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M7 9h10M7 13h6" />
        </svg>
      ),
    },
    {
      title: 'إدارة الحملات الإعلانية',
      desc: 'إدارة يومية على ميتا وتيك توك وجوجل مع اختبار مستمر للإعلانات وتحسين النتائج.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
        </svg>
      ),
    },
    {
      title: 'إدارة التعاون مع صناع المحتوى',
      desc: 'نختار صناع محتوى مناسبين وندير التعاون لإنتاج محتوى إعلاني واقعي يزيد الثقة.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 11a4 4 0 1 0-8 0v7h8z" />
          <path d="M6 18h12" />
          <path d="M12 4v3" />
        </svg>
      ),
    },
    {
      title: 'متابعة إنتاج المحتوى الإعلاني',
      desc: 'نراجع جودة التنفيذ والرسائل البصرية والنصية لضمان جاهزية المحتوى للحملات.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="m10 9 5 3-5 3z" />
        </svg>
      ),
    },
    {
      title: 'تحليل الأداء والتوسع',
      desc: 'نراقب CAC وROAS وCVR، ثم نوسع الإعلانات الناجحة لتحقيق نمو مستمر في المبيعات.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m4 16 5-5 3 3 7-7" />
          <path d="M16 7h3v3" />
        </svg>
      ),
    },
  ];

  const scrollToMobileCard = (index: number) => {
    const container = mobileCarouselRef.current;
    if (!container) return;
    const cards = container.children;
    const target = cards[index] as HTMLElement | undefined;
    if (!target) return;
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  };

  useEffect(() => {
    const container = mobileCarouselRef.current;
    if (!container || isCarouselPaused) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % services.length;
        return next;
      });
    }, 3000);

    return () => window.clearInterval(id);
  }, [isCarouselPaused, services.length]);

  useEffect(() => {
    if (!mobileCarouselRef.current) return;
    scrollToMobileCard(activeIndex);
  }, [activeIndex]);

  return (
    <div ref={sectionRef} className="w-full max-w-6xl relative">
      <motion.h2
        className={`text-[clamp(1.3rem,4.4vw,2.4rem)] font-extrabold text-black text-right drop-shadow-[0_10px_28px_rgba(251,146,60,0.18)] transform-gpu transition-all duration-700 ease-out ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        خدمات وكالة خطوات لزيادة{' '}
        <span className="relative inline-block">
          <span className="absolute -bottom-1 left-0 right-0 h-1.5 rounded-full bg-orange-300/60" />
          <span className="relative text-orange-700">مبيعات متجرك</span>
        </span>
      </motion.h2>

      <div className="relative mt-7 rounded-[26px] border border-orange-100/70 bg-orange-50/50 p-3 sm:p-4 md:p-5">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(circle_at_10%_20%,rgba(251,146,60,0.18),transparent_45%),linear-gradient(120deg,rgba(15,23,42,0.03)_1px,transparent_1px)] [background-size:100%_100%,24px_24px]" />

        {/* خطوط ربط متوهجة (أوضح على الهاتف) */}
        <div className="pointer-events-none absolute inset-x-7 top-20 bottom-10 md:hidden">
          <div className="h-full w-px bg-gradient-to-b from-orange-300/0 via-orange-300/60 to-orange-300/0 mx-auto" />
        </div>

        {/* Mobile: horizontal swipe carousel */}
        <div
          ref={mobileCarouselRef}
          className="relative md:hidden flex flex-row gap-3 overflow-x-auto px-0.5 pb-2 snap-x snap-mandatory touch-pan-x scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onTouchStart={() => setIsCarouselPaused(true)}
          onTouchEnd={() => setIsCarouselPaused(false)}
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
          onScroll={(e) => {
            const el = e.currentTarget;
            const children = Array.from(el.children) as HTMLElement[];
            if (!children.length) return;
            const containerRect = el.getBoundingClientRect();
            const centerX = containerRect.left + containerRect.width / 2;
            let closestIndex = 0;
            let minDistance = Number.POSITIVE_INFINITY;
            children.forEach((child, i) => {
              const r = child.getBoundingClientRect();
              const childCenter = r.left + r.width / 2;
              const distance = Math.abs(centerX - childCenter);
              if (distance < minDistance) {
                minDistance = distance;
                closestIndex = i;
              }
            });
            setActiveIndex(closestIndex);
          }}
        >
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className={`min-w-[85vw] snap-center rounded-2xl border border-white/80 bg-white/90 backdrop-blur-sm p-4 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${100 + i * 100}ms` }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="font-extrabold text-[0.92rem] leading-snug text-zinc-900">
                  {s.title}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center shadow-[0_0_18px_rgba(251,146,60,0.45)]">
                    {i + 1}
                  </div>
                  <div
                    className={`h-7 w-7 rounded-full border border-white/70 bg-white/80 text-orange-600 flex items-center justify-center shadow-[0_0_12px_rgba(251,146,60,0.25)] ${
                      inView ? 'ring-pulse-once' : ''
                    }`}
                    style={{ animationDelay: `${100 + i * 100}ms` }}
                  >
                    {s.icon}
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-[0.78rem] leading-relaxed text-zinc-600">
                {s.desc}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="md:hidden mt-3 flex items-center justify-center gap-1.5">
          {services.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === activeIndex ? 'w-5 bg-orange-500' : 'w-1.5 bg-orange-200'
              }`}
            />
          ))}
        </div>

        {/* Tablet & desktop: grid */}
        <div className="relative hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-1">
          {services.map((s, i) => (
            <motion.article
              key={`${s.title}-grid`}
              className={`rounded-2xl border border-white/80 bg-white/90 backdrop-blur-sm p-4 shadow-md shadow-orange-100/30 transition duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-orange-200/40 transform-gpu ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${100 + i * 100}ms` }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="font-extrabold text-[0.95rem] leading-snug text-zinc-900">
                  {s.title}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center shadow-[0_0_18px_rgba(251,146,60,0.45)]">
                    {i + 1}
                  </div>
                  <div
                    className={`h-7 w-7 rounded-full border border-white/70 bg-white/80 text-orange-600 flex items-center justify-center shadow-[0_0_12px_rgba(251,146,60,0.25)] ${
                      inView ? 'ring-pulse-once' : ''
                    }`}
                    style={{ animationDelay: `${100 + i * 100}ms` }}
                  >
                    {s.icon}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-[0.76rem] lg:text-[0.78rem] leading-relaxed text-zinc-600">
                {s.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide3() {
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>();
  const [mobileIndex, setMobileIndex] = useState(0);

  const cards = [
    {
      no: 1,
      header: 'التاجر الأول',
      icon: 'basket',
      metrics: [
        { label: 'الطلبات', value: 3000, prefix: 'أكثر من ', suffix: ' طلب' },
        { label: 'سعر المنتج', value: 25, suffix: ' دولار' },
        { label: 'CAC', value: 1.08, prefix: ' = ' },
        { label: 'ROAS', value: 23, prefix: ' = ' },
      ],
      body: 'التاجر الثالث قرر اطلاق منتج جديد بالتعاون مع وكالة خطوات. خلال شهر، تم تحقيق أكثر من 3000 طلب.',
      mediaLabel: 'فيديو 30 ثانية + رأي',
      mediaType: 'video',
    },
    {
      no: 2,
      header: 'التاجر الثاني',
      icon: 'chart',
      metrics: [
        { label: 'المبيعات', custom: '17,500 ← 38,500 دولار' },
        { label: 'ROAS', value: 11.9, prefix: ' = ' },
      ],
      body: 'يوسف وصالح يديران مشروعاً عائلياً. بعد التعاون، زادت مبيعات المتجر الشهرية من 17,500 إلى 38,500 دولار.',
      mediaLabel: 'سكرين شوت مبيعات روكلس',
      mediaType: 'screen',
    },
    {
      no: 3,
      header: 'التاجر الثالث',
      icon: 'store',
      metrics: [
        { label: 'أكثر من', value: 3000, suffix: ' طلب' },
        { label: 'سعر المنتج', value: 25, suffix: ' دولار' },
        { label: 'CAC', value: 1.08, prefix: ' = ' },
        { label: 'ROAS', value: 23, prefix: ' = ' },
      ],
      body: 'التاجر الثالث قرر اطلاق منتج جديد بالتعاون مع وكالة خطوات. خلال شهر، تم تحقيق أكثر من 3000 طلب.',
      mediaLabel: 'مكالمة هاتفية موثقة',
      mediaType: 'call',
    },
  ] as const;

  return (
    <div ref={sectionRef} className="w-full max-w-6xl relative">
      <motion.h2
        className={`text-[clamp(1.25rem,4.2vw,2.35rem)] font-extrabold text-black text-center transform-gpu transition-all duration-700 ease-out ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        3 نتائج وآراء لتجار يعملون مع{' '}
        <span className="text-orange-700 drop-shadow-[0_8px_18px_rgba(251,146,60,0.35)]">
          وكالة خطوات
        </span>{' '}
        بالوقت الحالي
      </motion.h2>

      <div className="relative mt-7 rounded-[26px] border border-orange-100/70 bg-orange-50/50 p-3 sm:p-4 md:p-5">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(circle_at_10%_20%,rgba(251,146,60,0.16),transparent_45%),linear-gradient(120deg,rgba(15,23,42,0.03)_1px,transparent_1px)] [background-size:100%_100%,24px_24px]" />

        {/* line connector desktop */}
        <svg
          className="hidden md:block pointer-events-none absolute inset-x-10 top-1/2 -translate-y-1/2 h-14 w-[calc(100%-5rem)] text-orange-300/70"
          viewBox="0 0 1000 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            pathLength={1}
            className={inView ? 'timeline-draw' : ''}
            d="M10,40 C160,6 300,74 500,40 C700,6 840,74 990,40"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* mobile carousel */}
        <div
          className="md:hidden flex gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory pb-2"
          onScroll={(e) => {
            const el = e.currentTarget;
            const children = Array.from(el.children) as HTMLElement[];
            if (!children.length) return;
            const centerX = el.getBoundingClientRect().left + el.clientWidth / 2;
            let idx = 0;
            let min = Number.POSITIVE_INFINITY;
            children.forEach((ch, i) => {
              const r = ch.getBoundingClientRect();
              const d = Math.abs(centerX - (r.left + r.width / 2));
              if (d < min) {
                min = d;
                idx = i;
              }
            });
            setMobileIndex(idx);
          }}
        >
          {cards.map((card, i) => (
            <div key={card.header} className="min-w-[85vw] snap-center sm:min-w-[320px]">
              <ResultCard
                inView={inView}
                delay={100 + i * 100}
                no={card.no}
                header={card.header}
                icon={card.icon}
                metrics={card.metrics}
                body={card.body}
                mediaLabel={card.mediaLabel}
                mediaType={card.mediaType}
              />
            </div>
          ))}
        </div>

        {/* desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <ResultCard
              key={`${card.header}-desk`}
              inView={inView}
              delay={100 + i * 100}
              no={card.no}
              header={card.header}
              icon={card.icon}
              metrics={card.metrics}
              body={card.body}
              mediaLabel={card.mediaLabel}
              mediaType={card.mediaType}
            />
          ))}
        </div>

        {/* mobile pagination */}
        <div className="md:hidden mt-3 flex items-center justify-center gap-1.5">
          {cards.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === mobileIndex ? 'w-5 bg-orange-500 shadow-[0_0_10px_rgba(251,146,60,0.5)]' : 'w-1.5 bg-orange-200'
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

function ResultCard({
  inView,
  delay,
  no,
  header,
  icon,
  metrics,
  body,
  mediaLabel,
  mediaType,
}: {
  inView: boolean;
  delay: number;
  no: number;
  header: string;
  icon: 'basket' | 'chart' | 'store';
  metrics: readonly { label: string; value?: number; prefix?: string; suffix?: string; custom?: string }[];
  body: string;
  mediaLabel: string;
  mediaType: 'video' | 'screen' | 'call';
}) {
  return (
    <motion.div
      className={`rounded-2xl border border-white/80 bg-white/90 backdrop-blur-sm p-4 shadow-md shadow-orange-100/30 overflow-hidden transform-gpu transition-all duration-700 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="font-extrabold text-black text-[1.05rem]">{header}</div>
        <div className="flex items-center gap-1.5">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center shadow-[0_0_16px_rgba(251,146,60,0.45)]">
            {no}
          </div>
          <div className="h-7 w-7 rounded-full border border-white/80 bg-white text-orange-600 flex items-center justify-center result-icon-3d ring-pulse-once">
            {icon === 'basket' && (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 10h14l-1.5 9h-11z" />
                <path d="M9 10 12 4l3 6" />
              </svg>
            )}
            {icon === 'chart' && (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19h16" />
                <path d="m6 15 3-3 3 2 5-5" />
                <path d="M15 9h2v2" />
              </svg>
            )}
            {icon === 'store' && (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10h16l-1 9H5z" />
                <path d="M3 10 6 4h12l3 6" />
              </svg>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-2 text-black/85 text-[0.86rem] leading-relaxed">
        {metrics.map((m) => (
          <div key={`${m.label}-${m.custom ?? m.value ?? ''}`} className="flex items-center justify-between gap-2">
            <span className="text-zinc-700 font-semibold text-[0.82rem]">{m.label}:</span>
            <span className="font-extrabold text-zinc-900">
              {m.custom ? (
                m.custom
              ) : (
                <>
                  {m.prefix ?? ''}
                  {m.value !== undefined ? <CountUpNumber value={m.value} inView={inView} /> : ''}
                  {m.suffix ?? ''}
                </>
              )}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-zinc-700 text-sm leading-relaxed">{body}</p>

      <div className="mt-4 rounded-2xl border border-white/80 bg-white/70 p-3 shadow-md shadow-orange-100/40">
        {mediaType === 'video' && (
          <div className="mx-auto w-full max-w-[240px] aspect-[9/16] overflow-hidden rounded-xl border border-orange-100 bg-black/80">
            <video
              className="w-full h-full object-cover"
              src="/assets/videos/yosef.mp4"
              controls
              muted
              playsInline
              preload="metadata"
            />
          </div>
        )}

        {mediaType === 'screen' && (
          <div className="overflow-hidden rounded-xl border border-orange-100 bg-white">
            <img
              src="/assets/img/results-screenshot-placeholder.svg"
              alt="سكرين شوت مبيعات روكلس"
              className="h-32 w-full object-cover transition duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
        )}

        {mediaType === 'call' && (
          <div className="rounded-xl border border-orange-100 bg-gradient-to-br from-orange-50 to-orange-100/60 p-3">
            <audio
              controls
              className="w-full"
              preload="none"
            >
              متصفحك لا يدعم مشغل الصوت.
            </audio>
          </div>
        )}
        <div className="mt-2 text-xs font-extrabold text-black/70 text-center">{mediaLabel}</div>
      </div>
    </motion.div>
  );
}

function CountUpNumber({ value, inView }: { value: number; inView: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    const isFloat = !Number.isInteger(value);
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const next = value * progress;
      setDisplay(next);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  if (!inView) return <>{value.toLocaleString('en-US')}</>;
  return (
    <>
      {Number.isInteger(value)
        ? Math.round(display).toLocaleString('en-US')
        : display.toFixed(2)}
    </>
  );
}

function Slide4() {
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>();
  const reasons = [
    {
      title: 'التخصص الدقيق',
      body: 'وكالة خطوات متخصصة بنوع دقيق من التسويق وهو التسويق بالأداء، وما تحاول تعمل كل شيء مثل بعض وكالات التسويق.',
    },
    {
      title: 'فريق وكالة خطوات',
      body: 'غالبية أفراد فريق وكالة خطوات بخبرة من 4 الى 13 سنة ومن 5 دول عربية (وبغالبية عراقية)، مما يوفر ثقافات وخبرات متنوعة وسرعة حل المشكلات.',
    },
    {
      title: 'التركيز على المبيعات',
      body: 'هدفنا ليس إطلاق حملات إعلانية فقط، بل زيادة مبيعات المتجر وتحقيق نتائج واضحة يمكن قياسها بالأرقام.',
    },
    {
      title: 'عمل مبني على الأرقام',
      body: 'كل قرار تسويقي يعتمد على تحليل السوق ونتائج الحملات، وليس على التوقعات أو التجربة العشوائية.',
    },
    {
      title: 'فريق متخصص في بيع المنتجات',
      body: 'نشتغل بشكل أساسي مع التجار الذين يمتلكون منتجات؛ نفهم التحديات ونحوّل التسويق إلى مبيعات.',
    },
  ];

  return (
    <div ref={sectionRef} className="w-full max-w-6xl relative">
      <motion.h2
        className={`text-[clamp(1.28rem,4.2vw,2.3rem)] font-extrabold text-black text-center transform-gpu transition-all duration-700 ease-out ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        ليش وكالة خطوات{' '}
        <span className="text-orange-700 drop-shadow-[0_8px_18px_rgba(251,146,60,0.35)]">
          خيار مثالي
        </span>{' '}
        الك كشريك عمل ؟
      </motion.h2>

      <div className="relative mt-7 rounded-[26px] border border-orange-100/70 bg-orange-50/50 p-3 sm:p-4 md:p-5">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(circle_at_10%_20%,rgba(251,146,60,0.16),transparent_45%),linear-gradient(120deg,rgba(15,23,42,0.03)_1px,transparent_1px)] [background-size:100%_100%,24px_24px]" />

        {/* Mobile: vertical timeline (RTL) */}
        <div className="md:hidden relative pl-1 pr-6">
          <div className="absolute right-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-orange-300/20 via-orange-400/80 to-orange-300/20 rounded-full">
            <div className={`absolute top-0 right-0 w-full bg-orange-400 rounded-full ${inView ? 'timeline-vertical-draw' : ''}`} />
          </div>

          <div className="space-y-3">
            {reasons.map((r, i) => (
              <article
                key={`m-line-${r.title}`}
                className={`relative rounded-2xl border border-orange-200/50 bg-white/90 backdrop-blur-sm p-4 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
                  inView ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                }`}
                style={{ transitionDelay: `${100 + i * 100}ms` }}
              >
                <span className="absolute -right-[1.05rem] top-5 h-3.5 w-3.5 rounded-full border border-orange-200 bg-white shadow-[0_0_14px_rgba(251,146,60,0.5)]" />
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-extrabold text-zinc-900 text-[0.98rem]">{r.title}</h3>
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{r.body}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet: asymmetrical bento layout */}
        <div className="hidden md:grid grid-cols-3 auto-rows-[minmax(140px,auto)] gap-4">
          {/* Feature box: 2x2 */}
          <article
            className={`col-span-2 row-span-2 rounded-2xl border border-orange-200/50 bg-white/85 backdrop-blur-md p-6 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="mb-4 h-16 w-16 rounded-2xl border border-orange-200/60 bg-gradient-to-br from-orange-100 to-orange-200/70 text-orange-600 shadow-[0_0_24px_rgba(251,146,60,0.4)] flex items-center justify-center result-icon-3d ring-pulse-once">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="text-xl font-extrabold text-zinc-900">{reasons[0].title}</h3>
              <p className="mt-3 text-zinc-600 leading-relaxed max-w-[85%]">{reasons[0].body}</p>
            </div>
          </article>

          {/* Card 2 */}
          <article
            className={`rounded-2xl border border-orange-200/50 bg-white/90 backdrop-blur-sm p-5 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-extrabold text-zinc-900">{reasons[1].title}</h3>
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center">2</div>
            </div>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{reasons[1].body}</p>
          </article>

          {/* Card 3 */}
          <article
            className={`rounded-2xl border border-orange-200/50 bg-white/90 backdrop-blur-sm p-5 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-extrabold text-zinc-900">{reasons[2].title}</h3>
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center">3</div>
            </div>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{reasons[2].body}</p>
          </article>

          {/* Card 4: wide */}
          <article
            className={`col-span-2 rounded-2xl border border-orange-200/50 bg-white/90 backdrop-blur-sm p-5 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-extrabold text-zinc-900">{reasons[3].title}</h3>
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center">4</div>
            </div>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{reasons[3].body}</p>
          </article>

          {/* Card 5: wide */}
          <article
            className={`col-span-3 rounded-2xl border border-orange-200/50 bg-white/90 backdrop-blur-sm p-5 shadow-md shadow-orange-100/30 transform-gpu transition-all duration-700 ease-out ${
              inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-extrabold text-zinc-900">{reasons[4].title}</h3>
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 text-white text-xs font-extrabold flex items-center justify-center">5</div>
            </div>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{reasons[4].body}</p>
          </article>
        </div>
      </div>
    </div>
  );
}

function Slide5() {
  const prefersReducedMotion = useReducedMotion();
  const [sectionRef, inView] = useInViewOnce<HTMLDivElement>();

  // شعارات العملاء الحالية من public/assets/img/clinte/drive-download-20260331T143729Z-1-001
  const clientLogos = useMemo(
    () => [
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/تالين بيوتي.jpg',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/الشعار ذهبي.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/الكوثر قروب.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/Smar Zone logo.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/KASKO logo.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/الاطرقجي.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/إبشار_.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/Blex logo.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/عبو.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/نقشة هوم(1).png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/إبشار_.png',
      '/assets/img/clinte/drive-download-20260331T143729Z-1-001/نقشة هوم.png',
    ],
    []
  );

  return (
    <div
      ref={sectionRef}
      className="w-full max-w-6xl touch-pan-y"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2
          className={`text-[clamp(1.4rem,4vw,2.3rem)] font-extrabold text-slate-900 leading-tight transform-gpu transition-all duration-700 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          ليش نشتغل ويا عدد محدود من المتاجر؟
        </h2>
        <p
          className={`mt-4 text-[clamp(0.96rem,2vw,1.08rem)] text-slate-600 leading-relaxed transform-gpu transition-all duration-700 delay-100 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          في وكالة خطوات ما نشتغل ويا عدد كبير من المتاجر بوقت واحد. نفضل نركز على عدد محدود من
          المتاجر حتى نكدر:
        </p>

        <div className="mt-6 max-w-2xl mx-auto space-y-3 text-right">
          {[
            'نفهم كل متجر بشكل أعمق',
            'نحلل البيانات بدقة',
            'ونشتغل على تحسين النتائج بشكل مستمر',
          ].map((point, idx) => (
            <div
              key={point}
              className={`flex items-center justify-end gap-3 transform-gpu transition-all duration-700 ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${180 + idx * 90}ms` }}
            >
              <p className="text-slate-800 font-medium">{point}</p>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-orange-500/10 border border-orange-300/60">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-orange-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12.2l4.2 4.2L19 7.4" />
                </svg>
              </span>
            </div>
          ))}
        </div>

        <p
          className={`mt-6 text-[clamp(1rem,2.2vw,1.2rem)] font-extrabold text-slate-900 transform-gpu transition-all duration-700 delay-500 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          ولهذا السبب، يتم قبول عدد محدود من المتاجر للعمل ويانا
        </p>
      </div>

      <div
        className={`mt-10 w-full overflow-hidden rounded-2xl bg-orange-50/30 py-6 sm:py-8 transform-gpu transition-opacity duration-700 delay-600 ${
          inView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="text-center text-sm text-black/50 font-semibold tracking-wide">عملاء وكالة خطوات</p>
        <div className="mt-4 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div
            className={`flex w-max flex-nowrap whitespace-nowrap items-center gap-12 sm:gap-16 px-2 will-change-transform ${
              prefersReducedMotion ? '' : 'animate-[marquee-single_20s_linear_infinite]'
            }`}
            dir="ltr"
          >
            {clientLogos.map((logo, idx) => (
              <div
                key={`${logo}-${idx}`}
                className="h-14 sm:h-16 w-[120px] sm:w-[150px] flex items-center justify-center shrink-0"
              >
                <img
                  src={encodeURI(logo)}
                  alt="شعار عميل"
                  loading="lazy"
                  className="max-h-14 sm:max-h-16 w-auto max-w-[115px] sm:max-w-[145px] object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Slide6() {
  const [country, setCountry] = useState('السعودية');
  const [phoneCode, setPhoneCode] = useState('');
  const [customPhoneCode, setCustomPhoneCode] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const waPlaceholder = useMemo(
    () => whatsappPlaceholderForCountry(country),
    [country]
  );

  useEffect(() => {
    const d = dialForCountry(country);
    if (d) {
      setPhoneCode(d);
      setCustomPhoneCode('');
      return;
    }
    setPhoneCode('__other__');
  }, [country]);

  const wantsCustom = phoneCode === '__other__';

  const resolvePhoneCode = () => {
    if (!phoneCode) return null;
    if (phoneCode !== '__other__') return phoneCode;

    let custom = customPhoneCode.replace(/\s/g, '').trim();
    if (!custom) return null;
    if (!custom.startsWith('+')) custom = `+${custom}`;
    return custom;
  };

  const onSubmit = async (formData: FormData) => {
    setSubmitError(null);
    const phone_code = resolvePhoneCode();
    if (!phone_code) {
      setSubmitError('اختر مفتاح الدولة أو أدخله يدوياً.');
      return;
    }

    const payload = {
      fullname: String(formData.get('fullname') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      country: String(country ?? '').trim(),
      phone_code,
      whatsapp: String(formData.get('whatsapp') ?? '').replace(/\s/g, ''),
      store_url: String(formData.get('store_url') ?? '').trim(),
      product_category: String(formData.get('product_category') ?? '').trim(),
      store_age: String(formData.get('store_age') ?? '').trim(),
      orders_monthly: String(formData.get('orders_monthly') ?? '').trim(),
      aov: String(formData.get('aov') ?? '').trim(),
      has_campaigns: String(formData.get('has_campaigns') ?? '').trim(),
      platforms: formData.getAll('platform').map((x) => String(x)),
      main_problem: String(formData.get('main_problem') ?? '').trim(),
      budget: String(formData.get('budget') ?? '').trim(),
      goal_90: String(formData.get('goal_90') ?? '').trim(),
      why_us: String(formData.get('why_us') ?? '').trim(),
      extra_info: String(formData.get('extra_info') ?? '').trim(),
    };

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'فشل الإرسال');

      trackLanding2Lead();
      trackCustom('Landing2FormSubmitted', { country: payload.country });

      // reload لتفادي نظام الأقسام في الصفحة الرئيسية
      window.location.href = '/landing2/thank-you';
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'تعذّر الإرسال';
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-5xl">
      <motion.h2
        className="text-[clamp(1.35rem,4.2vw,2.3rem)] font-extrabold text-black text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        شلون تكون أحد تجار وكالة خطوات
      </motion.h2>

      <div className="mt-6 rounded-3xl border border-black/10 bg-white/70 backdrop-blur p-6 shadow-sm">
        <p className="text-black/80 text-sm sm:text-base leading-relaxed">
          فقط قم بتعبئة نموذج التواصل في الاسفل و فريقنا راح يراجع معلومات مشروعك.
          إذا شفنا أكو فرصة حقيقية لتطوير النتائج راح نتواصل وياك حتى نتكلم عن الخطوات الجاية.
        </p>

        {submitError && (
          <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-800 text-sm font-bold">
            {submitError}
          </div>
        )}

        <form
          className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            onSubmit(fd);
          }}
        >
          <div className="md:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div className="font-extrabold text-black">أولاً: معلومات أساسية</div>
              <div className="text-xs font-extrabold text-orange">إرسال خلال 24-48 ساعة</div>
            </div>
          </div>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">الاسم الكامل *</div>
            <input
              name="fullname"
              required
              placeholder="الاسم الكامل"
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">البريد الإلكتروني *</div>
            <input
              type="email"
              name="email"
              required
              placeholder="example@domain.com"
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">الدولة / السوق المستهدف *</div>
            <select
              name="country"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              {ARAB_COUNTRIES.map((c) => (
                <option key={c.ar} value={c.ar}>
                  {c.ar}
                </option>
              ))}
            </select>
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              رقم التواصل (واتساب) *
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <select
                required
                value={phoneCode}
                onChange={(e) => setPhoneCode(e.target.value)}
                className="w-full sm:w-[200px] px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
              >
                <option value="">مفتاح الدولة</option>
                {DIAL_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>

              {wantsCustom ? (
                <input
                  value={customPhoneCode}
                  onChange={(e) => setCustomPhoneCode(e.target.value)}
                  required
                  name="custom_phone_code"
                  placeholder="مثال: +964"
                  dir="ltr"
                  className="flex-1 px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
                />
              ) : (
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  placeholder={waPlaceholder}
                  inputMode="numeric"
                  className="flex-1 px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
                />
              )}
            </div>
            {!wantsCustom && (
              <div className="mt-2 text-xs text-black/60">
                سيتم الإرسال مع المفتاح: <span className="font-extrabold text-black">{phoneCode}</span>
              </div>
            )}
          </label>

          <div className="md:col-span-2">
            <div className="mt-2 font-extrabold text-black">ثانياً: معلومات المتجر</div>
          </div>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              رابط المتجر الإلكتروني
            </div>
            <input
              name="store_url"
              placeholder="https://..."
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              ما هو المنتج أو الفئة الرئيسية التي تبيعها؟
            </div>
            <textarea
              name="product_category"
              rows={3}
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">
              منذ متى بدأ المتجر بالعمل؟
            </div>
            <select
              name="store_age"
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              <option value="">اختر</option>
              <option value="أقل من 3 أشهر">أقل من 3 أشهر</option>
              <option value="3 – 12 شهر">3 – 12 شهر</option>
              <option value="أكثر من سنة">أكثر من سنة</option>
            </select>
          </label>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">
              متوسط عدد الطلبات الشهري حالياً؟
            </div>
            <select
              name="orders_monthly"
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              <option value="">اختر</option>
              <option value="أقل من 100 طلب">أقل من 100 طلب</option>
              <option value="100 – 500 طلب">100 – 500 طلب</option>
              <option value="500 – 2000 طلب">500 – 2000 طلب</option>
              <option value="أكثر من 2000 طلب">أكثر من 2000 طلب</option>
            </select>
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              متوسط قيمة الطلب (AOV) تقريباً؟
            </div>
            <input
              name="aov"
              placeholder="بالدولار أو العملة المحلية"
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <div className="md:col-span-2">
            <div className="mt-2 font-extrabold text-black">ثالثاً: الإعلانات والتسويق</div>
          </div>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">
              هل سبق أن أطلقت حملات إعلانية؟
            </div>
            <select
              name="has_campaigns"
              required
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              <option value="">اختر</option>
              <option value="نعم">نعم</option>
              <option value="لا">لا</option>
            </select>
          </label>

          <label className="block">
            <div className="text-sm font-semibold text-black mb-1">إذا نعم، ما هي المنصات؟</div>
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-black/10 bg-white/60 p-3">
              {['ميتا', 'تيك توك', 'سناب', 'جوجل', 'أخرى'].map((pl) => (
                <label key={pl} className="inline-flex items-center gap-2 text-sm text-black/80">
                  <input type="checkbox" name="platform" value={pl} className="w-4 h-4 accent-orange" />
                  {pl}
                </label>
              ))}
            </div>
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              ما هي أكبر مشكلة تواجهك حالياً؟
            </div>
            <select
              name="main_problem"
              required
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              <option value="">اختر</option>
              <option value="تكلفة اكتساب مرتفعة">تكلفة اكتساب مرتفعة</option>
              <option value="مبيعات غير مستقرة">مبيعات غير مستقرة</option>
              <option value="ضعف معدل التحويل">ضعف معدل التحويل</option>
              <option value="صعوبة في التوسع">صعوبة في التوسع</option>
              <option value="مشاكل في المحتوى">مشاكل في المحتوى</option>
              <option value="أخرى">أخرى</option>
            </select>
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              ما هي ميزانيتك الإعلانية الشهرية المتاحة؟
            </div>
            <select
              name="budget"
              required
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            >
              <option value="">اختر</option>
              <option value="أقل من 1,500">أقل من 1,500</option>
              <option value="من 2,000 الى 4,000">من 2,000 الى 4,000</option>
              <option value="اكثر من 5,000">اكثر من 5,000</option>
            </select>
          </label>

          <div className="md:col-span-2">
            <div className="mt-2 font-extrabold text-black">رابعاً: الأهداف</div>
          </div>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              ما هو هدفك خلال الـ 90 يوم القادمة؟
            </div>
            <textarea
              name="goal_90"
              rows={3}
              required
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              لماذا تريد العمل معنا تحديداً؟
            </div>
            <textarea
              name="why_us"
              rows={3}
              required
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <label className="block md:col-span-2">
            <div className="text-sm font-semibold text-black mb-1">
              معلومات إضافية عن مشروعك
            </div>
            <textarea
              name="extra_info"
              rows={3}
              className="w-full px-3 py-2.5 border border-black/10 rounded-xl bg-white/80 focus:border-orange focus:ring-2 focus:ring-orange/15 outline-none"
            />
          </label>

          <div className="md:col-span-2">
            <div className="mt-2 rounded-2xl border border-orange/20 bg-orange/5 p-4 text-black/80 text-sm leading-relaxed">
              <strong>تنويه مهم:</strong> نحن نختار المشاريع التي نؤمن بإمكانية تطويرها فعلياً.
              في حال تم قبول طلبك، سيتم تحديد جلسة استراتيجية أولية لدراسة مشروعك بعمق.
            </div>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-3 rounded-2xl bg-orange text-white font-extrabold px-6 py-3 shadow-lg hover:bg-[#c2410c] transition disabled:opacity-70"
            >
              {submitting ? 'جاري الإرسال...' : 'إرسال الطلب و دعنا نبدأ برحلة النمو معاً'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

