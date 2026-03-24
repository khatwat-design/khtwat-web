/* eslint-disable react/prop-types */
'use client';

import { Reveal, revealItemVariants } from '@/components/animations/Reveal';
import { motion } from 'framer-motion';

const ABOUT_CARDS = [
  {
    num: '01',
    title: 'تركيزنا',
    text: 'احنا ما نركز على المشاهدات أو التفاعل كأرقام شكلية، لكن نركز على الشيء الأهم فعلاً: زيادة المبيعات وتحقيق عائد حقيقي من الإعلانات.',
  },
  {
    num: '02',
    title: 'من نعمل معهم',
    text: 'نشتغل مع المتاجر اللي تمتلك منتجات قوية ومخزون جاهز، ونبني إلهم نظام تسويق قائم على البحث والتحليل والاختبار والتوسع الذكي حتى نوصل إلى نتائج مستدامة، مو مجرد نتائج مؤقتة.',
  },
  {
    num: '03',
    title: 'فريقنا',
    text: 'يضم فريق خطوات خبراء من عدة دول عربية مثل العراق ومصر وسوريا والأردن وفلسطين، وهذا يعطينا فهم أعمق لسلوك المستهلك في الأسواق العربية، ويساعدنا نصنع رسائل تسويقية أقرب للناس وأكثر تأثير.',
  },
  {
    num: '04',
    title: 'رؤيتنا',
    text: 'احنا نؤمن أن النجاح في التجارة الإلكترونية ما يجي من حملة وحدة، لكن يجي من خطوات مدروسة تبدأ من فهم البيانات، وتمر بالاختبار والتحسين، وتنتهي بنمو حقيقي وواضح.',
  },
];

export default function AboutSection({ active }: { active: boolean }) {
  return (
    <section
      className="section about-section overflow-x-hidden bg-[var(--color-bg)]"
      id="section-5"
    >
      <div className="section-content about-section-inner flex w-full min-w-0 max-w-[920px] flex-col items-center px-2.5 pb-2 text-center max-sm:mx-auto max-sm:max-w-[min(100%,22rem)] sm:px-4 sm:pb-0">
        <Reveal active={active}>
          <h2 className="section-title block w-full max-w-full text-center max-sm:px-1">
            من نحن
          </h2>
        </Reveal>

        <Reveal active={active} delayMs={70}>
          <p className="mb-5 w-full max-w-[min(100%,640px)] rounded-xl border border-[var(--color-grey-light)] bg-white px-3 py-3 text-[0.88rem] leading-relaxed text-[var(--color-text)] shadow-sm sm:mb-6 sm:px-4 sm:text-[0.95rem]">
            نحن وكالة متخصصة في التسويق بالأداء للمتاجر الإلكترونية، ونساعد
            التجار على تحويل الإعلانات من مجرد صرف إلى مبيعات حقيقية ونمو قابل
            للتوسع.
          </p>
        </Reveal>

        <div className="grid w-full max-w-[900px] -translate-x-2 grid-cols-1 justify-items-center gap-3 sm:-translate-x-3 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))] sm:justify-items-stretch sm:gap-4">
          {ABOUT_CARDS.map((card, i) => (
            <Reveal key={card.num} active={active} delayMs={140 + i * 85}>
              <motion.div
                className="problem-card relative flex w-full max-w-[min(100%,20rem)] min-h-[100px] flex-col items-center justify-center rounded-xl border border-white/10 bg-black p-3 pb-4 pt-7 text-center shadow-md transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg sm:max-w-none sm:min-h-[120px]"
                variants={revealItemVariants}
                initial="hidden"
                animate={active ? 'visible' : 'hidden'}
                custom={i}
              >
                <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[0.65rem] font-bold text-orange sm:left-auto sm:right-3 sm:translate-x-0">
                  {card.num}
                </span>
                <h3 className="text-center text-[0.8rem] font-bold leading-snug text-white">
                  {card.title}
                </h3>
                <p className="mt-2 max-w-full text-center text-[0.72rem] font-normal leading-relaxed text-white/75 sm:text-[0.75rem]">
                  {card.text}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
