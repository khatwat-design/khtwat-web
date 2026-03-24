/* eslint-disable react/prop-types */
'use client';

import { Reveal, revealItemVariants } from '@/components/animations/Reveal';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

const SERVICES = [
  {
    num: '01',
    title: 'البحث والتحليل',
    desc: 'نبدأ بدراسة السوق والمنافسين وسلوك العملاء لفهم الفرص الحقيقية لنمو المنتج. يساعدنا هذا التحليل على تحديد نقاط القوة في المنتج واكتشاف أفضل الزوايا التسويقية التي يمكن الاعتماد عليها لبناء حملات إعلانية ناجحة.',
  },
  {
    num: '02',
    title: 'استراتيجية التسويق بالأداء',
    desc: 'نقوم ببناء استراتيجية تسويق تعتمد على النتائج والأرقام، مع تحديد المنصات المناسبة والجمهور المستهدف وخطة اختبار الإعلانات. الهدف هو تحقيق أعلى عائد من الميزانية الإعلانية وزيادة المبيعات بشكل مستقر وقابل للتوسع.',
  },
  {
    num: '03',
    title: 'كتابة نصوص الحملات الإعلانية',
    desc: 'نكتب نصوصاً إعلانية مبنية على فهم نفسية العميل واحتياجاته، مع إبراز قيمة المنتج ومعالجة اعتراضات الشراء. الهدف هو تحويل الإعلان إلى رسالة بيع مؤثرة تدفع العميل لاتخاذ قرار الشراء بنفس اللحظة.',
  },
  {
    num: '04',
    title: 'صفحات الهبوط',
    desc: 'نصمم صفحات هبوط مخصصة للحملات الإعلانية تساعد على تحويل الزوار إلى عملاء. نركز على تحسين تجربة المستخدم وإبراز مزايا المنتج بطريقة واضحة تزيد من معدل التحويل.',
  },
  {
    num: '05',
    title: 'إدارة الحملات الإعلانية',
    desc: 'نقوم بإدارة الحملات الإعلانية على منصات مثل فيسبوك وإنستغرام وتيك توك وجوجل و تويتر، مع متابعة الأداء بشكل مستمر وتحسين النتائج واختبار الإعلانات المختلفة للوصول إلى أفضل أداء ممكن.',
  },
  {
    num: '06',
    title: 'إدارة علاقات صناع المحتوى (UGC / IGC)',
    desc: 'نقوم بالبحث عن صناع محتوى مناسبين للمنتج والتنسيق معهم لإنتاج محتوى إعلاني مؤثر. نتابع عملية التعاون من البداية حتى تسليم المحتوى بما يضمن توافقه مع أهداف الحملة الإعلانية.',
  },
  {
    num: '07',
    title: 'متابعة إنتاج المحتوى الإعلاني',
    desc: 'نحرص على متابعة تنفيذ المحتوى الإعلاني وفق السكربتات المتفق عليها، مع مراجعة جودة التصوير والرسائل التسويقية لضمان جاهزية المحتوى للاختبار وتحقيق أفضل نتائج في الحملات.',
  },
  {
    num: '08',
    title: 'تحليل الأداء والتوسع',
    desc: 'نقوم بتحليل نتائج الحملات بشكل مستمر من خلال مؤشرات مثل العائد على الإنفاق الإعلاني وتكلفة اكتساب العميل. ثم نعمل على توسيع الإعلانات الناجحة لتحقيق نمو مستدام في المبيعات.',
  },
];

/** صفحتان: 4 خدمات ثم 4 (نفس فكرة التنقّل في قسم المقارنة على الموبايل) */
const SERVICE_PAGES: (typeof SERVICES)[] = [SERVICES.slice(0, 4), SERVICES.slice(4, 8)];

const AUTO_ADVANCE_MS = 4200;

function ServiceCard({
  svc,
  active,
  globalIndex,
}: {
  svc: (typeof SERVICES)[0];
  active: boolean;
  globalIndex: number;
}) {
  return (
    <Reveal active={active} delayMs={120 + globalIndex * 55}>
      <motion.div
        className="problem-card relative flex h-full min-h-[100px] w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-black p-2.5 pb-3.5 pt-6 text-center shadow-md transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg sm:min-h-[118px] sm:p-3 sm:pb-4 sm:pt-7"
        variants={revealItemVariants}
        initial="hidden"
        animate={active ? 'visible' : 'hidden'}
        custom={globalIndex}
      >
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[0.6rem] font-bold text-orange sm:text-[0.65rem]">
          {svc.num}
        </span>
        <h3 className="text-center text-[0.72rem] font-bold leading-snug text-white sm:text-[0.8rem]">
          {svc.title}
        </h3>
        <p className="mt-1.5 max-w-full text-center text-[0.62rem] font-normal leading-relaxed text-white/75 sm:mt-2 sm:text-[0.72rem] md:text-[0.75rem]">
          {svc.desc}
        </p>
      </motion.div>
    </Reveal>
  );
}

export default function ServicesSection({ active }: { active: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [activePage, setActivePage] = useState(0);

  const goTo = useCallback((i: number) => {
    setActivePage(((i % SERVICE_PAGES.length) + SERVICE_PAGES.length) % SERVICE_PAGES.length);
  }, []);

  useEffect(() => {
    if (!active) {
      setActivePage(0);
      return;
    }
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActivePage((p) => (p + 1) % SERVICE_PAGES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [active, prefersReducedMotion]);

  return (
    <section
      className="section services-section process-section overflow-x-hidden overflow-y-auto bg-[#000000] text-white"
      id="section-10"
    >
      <div className="section-content services-section-inner flex w-full max-w-[960px] flex-col items-center justify-center px-2.5 pb-4 text-center max-sm:mx-auto max-sm:max-w-[min(100%,22rem)] sm:px-4 sm:pb-8">
        <Reveal active={active}>
          <h2 className="section-title section-title-light mb-3 block w-full max-w-full px-1 sm:mb-4">
            خدماتنا
          </h2>
        </Reveal>

        <Reveal active={active} delayMs={70}>
          <div className="mb-5 w-full max-w-[min(100%,600px)] rounded-xl border border-orange/30 bg-white/[0.06] px-3 py-3 shadow-sm sm:mb-7 sm:px-4 sm:py-4">
            <p className="m-0 text-[0.86rem] leading-relaxed text-white/88 sm:text-[0.92rem]">
              وكالة خطوات تقدم فقط الخدمات المتعلقة بالتسويق بالأداء وتسير على المثل العراقي القائل &quot;انطي الخبز
              لخبازة&quot; وتشمل هذه الخدمات الآتي:
            </p>
          </div>
        </Reveal>

        {/* موبايل: 4 بطاقات ثم 4 مع نقاط وتبديل تلقائي (منطق قسم المقارنة) */}
        <div className="w-full max-w-[min(100%,22rem)] sm:max-w-[min(100%,36rem)] md:hidden">
          {prefersReducedMotion ? (
            <div className="flex flex-col gap-4">
              {SERVICE_PAGES.map((page, pi) => (
                <div key={pi} className="grid grid-cols-2 gap-2.5">
                  {page.map((svc, i) => (
                    <ServiceCard key={svc.num} svc={svc} active={active} globalIndex={pi * 4 + i} />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-2 gap-2.5"
                >
                  {SERVICE_PAGES[activePage].map((svc, i) => (
                    <ServiceCard
                      key={svc.num}
                      svc={svc}
                      active={active}
                      globalIndex={activePage * 4 + i}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>

              <div
                className="mt-4 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="تنقّل بين مجموعات الخدمات"
              >
                {SERVICE_PAGES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === activePage}
                    aria-label={`المجموعة ${i + 1} من ${SERVICE_PAGES.length} (أربع خدمات)`}
                    onClick={() => goTo(i)}
                    className="touch-manipulation rounded-full p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  >
                    <motion.span
                      className={`block rounded-full ${
                        i === activePage
                          ? 'h-2.5 w-2.5 bg-orange shadow-[0_0_0_3px_rgba(234,88,12,0.25)]'
                          : 'h-2 w-2 bg-white/35'
                      }`}
                      animate={
                        i === activePage && active ? { scale: [1, 1.12, 1] } : { scale: 1 }
                      }
                      transition={{
                        duration: 1.6,
                        repeat: active && i === activePage ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* من sm فما فوق: صفان — 4 أعمدة (4 ثم 4) */}
        <div className="hidden w-full max-w-[900px] grid-cols-4 gap-3 md:grid md:gap-4">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.num} svc={svc} active={active} globalIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
