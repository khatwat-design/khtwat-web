'use client';

import { useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';

const COUNTRIES = ['السعودية', 'الإمارات', 'الكويت', 'قطر', 'البحرين', 'عُمان', 'أخرى'];
const PHONE_CODES = [
  { value: '+966', label: '+966 السعودية' }, { value: '+971', label: '+971 الإمارات' },
  { value: '+965', label: '+965 الكويت' }, { value: '+974', label: '+974 قطر' },
  { value: '+973', label: '+973 البحرين' }, { value: '+968', label: '+968 عُمان' },
  { value: '+964', label: '+964 العراق' }, { value: '+962', label: '+962 الأردن' },
  { value: '+963', label: '+963 سوريا' }, { value: '+970', label: '+970 فلسطين' },
  { value: '+20', label: '+20 مصر' }, { value: 'أخرى', label: 'أخرى' },
];

export default function ContactSection({ active }: { active: boolean }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const goNext = () => {
    const form = document.getElementById('contactForm') as HTMLFormElement;
    const stepEl = document.querySelector(`[data-step="${step}"]`);
    const required = stepEl?.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[required]');
    let valid = true;
    required?.forEach((f) => { if (!f?.value?.trim()) valid = false; });
    if (valid && step < 4) setStep(step + 1);
    else if (!valid) required?.forEach((f) => f?.reportValidity());
  };

  if (submitted) {
    return (
      <section className="section contact-section overflow-y-auto bg-[var(--color-bg-alt)] py-12" id="section-11">
        <Reveal active={active}>
          <div className="section-content contact-content max-w-[620px] w-[94%] mx-auto">
            <h2 className="section-title">تواصل معنا</h2>
            <p className="mt-4 rounded-xl border border-green/30 bg-green/10 px-4 py-3 text-center font-semibold text-green-800" role="alert">
              تم إرسال طلبك بنجاح. سنتواصل معك خلال 24–48 ساعة.
            </p>
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section className="section contact-section overflow-y-auto bg-[var(--color-bg-alt)] py-12" id="section-11">
      <Reveal active={active}>
        <div className="section-content contact-content max-w-[620px] w-[94%] mx-auto text-right">
          <h2 className="section-title">تواصل معنا</h2>
          <p className="contact-intro text-[0.95rem] leading-relaxed mb-4 text-[var(--color-text)]">
            إذا كنت تمتلك متجر وتبحث عن طريقة واضحة لزيادة المبيعات وتحسين أداء الإعلانات، يشرفنا التواصل معك. في وكالة خطوات نعمل مع المتاجر التي تمتلك منتجات قوية ومخزون جاهز وتريد بناء منظومة تسويق بالأداء تساعدها على تحقيق نمو حقيقي في المبيعات.
          </p>
          <div className="form-instruction-wrap rounded-xl border border-orange/20 bg-[var(--color-orange-light)] p-4 mb-8">
            <p className="form-instruction text-[0.88rem] leading-relaxed m-0 text-[var(--color-text)]">
              املأ النموذج التالي وسيقوم فريقنا بمراجعة المعلومات والتواصل معك لمناقشة فرص النمو في متجرك. يرجى تعبئة النموذج بدقة وسيتم التواصل معك خلال 24–48 ساعة.
            </p>
          </div>
          <form id="contactForm" className="contact-form bg-white p-4 sm:p-8 rounded-2xl shadow-md border border-[var(--color-grey-light)] text-right" onSubmit={handleSubmit} noValidate>
          <div className="form-steps-indicator flex justify-center gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <span key={s} className={`w-2.5 h-2.5 rounded-full transition-all ${step === s ? 'bg-orange scale-125' : 'bg-[var(--color-grey-light)]'}`} aria-hidden />
            ))}
          </div>

          {step === 1 && (
            <div className="form-step" data-step="1">
              <div className="form-row mb-4">
                <label htmlFor="fullname" className="block text-sm font-semibold mb-1 text-[var(--color-text)]">الاسم الكامل <span className="text-orange">*</span></label>
                <input type="text" id="fullname" name="fullname" required placeholder="الاسم الكامل" autoComplete="name" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg font-sans text-[var(--color-text)] focus:border-orange focus:ring-2 focus:ring-orange/15" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="email" className="block text-sm font-semibold mb-1">البريد الإلكتروني <span className="text-orange">*</span></label>
                <input type="email" id="email" name="email" required placeholder="example@domain.com" autoComplete="email" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange focus:ring-2 focus:ring-orange/15" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="country" className="block text-sm font-semibold mb-1">الدولة / السوق المستهدف <span className="text-orange">*</span></label>
                <select id="country" name="country" required className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange focus:ring-2 focus:ring-orange/15">
                  <option value="">اختر الدولة</option>
                  {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-row mb-4">
                <label htmlFor="whatsapp" className="block text-sm font-semibold mb-1">رقم الواتساب <span className="text-orange">*</span></label>
                <div className="flex gap-2">
                  <select name="phone_code" required aria-label="مفتاح الدولة" className="w-[100px] shrink-0 px-2 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange text-[0.8rem] sm:w-[130px] sm:px-3 sm:text-sm">
                    <option value="">مفتاح</option>
                    {PHONE_CODES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                  </select>
                  <input type="tel" id="whatsapp" name="whatsapp" required placeholder="5xxxxxxxx" className="flex-1 min-w-0 px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" inputMode="numeric" pattern="[0-9]*" />
                </div>
              </div>
              <div className="form-step-actions flex justify-end gap-3 mt-6">
                <button type="button" onClick={goNext} className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] transition-all text-[0.9rem]">التالي</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-step" data-step="2">
              <div className="form-row mb-4">
                <label htmlFor="store_url" className="block text-sm font-semibold mb-1">رابط المتجر الإلكتروني</label>
                <input type="url" id="store_url" name="store_url" placeholder="https://..." className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="product_category" className="block text-sm font-semibold mb-1">ما هو المنتج أو الفئة الرئيسية التي تبيعها؟</label>
                <textarea id="product_category" name="product_category" rows={3} placeholder="وصف المنتج أو الفئة" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="store_age" className="block text-sm font-semibold mb-1">منذ متى بدأ المتجر بالعمل؟</label>
                <select id="store_age" name="store_age" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange">
                  <option value="">اختر</option>
                  <option value="أقل من 3 أشهر">أقل من 3 أشهر</option>
                  <option value="3 – 12 شهر">3 – 12 شهر</option>
                  <option value="أكثر من سنة">أكثر من سنة</option>
                </select>
              </div>
              <div className="form-row mb-4">
                <label htmlFor="orders_monthly" className="block text-sm font-semibold mb-1">متوسط عدد الطلبات الشهري حالياً؟</label>
                <select id="orders_monthly" name="orders_monthly" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange">
                  <option value="">اختر</option>
                  <option value="أقل من 100 طلب">أقل من 100 طلب</option>
                  <option value="100 – 500 طلب">100 – 500 طلب</option>
                  <option value="500 – 2000 طلب">500 – 2000 طلب</option>
                  <option value="أكثر من 2000 طلب">أكثر من 2000 طلب</option>
                </select>
              </div>
              <div className="form-row mb-4">
                <label htmlFor="aov" className="block text-sm font-semibold mb-1">متوسط قيمة الطلب (AOV) تقريباً؟</label>
                <input type="text" id="aov" name="aov" placeholder="بالدولار أو العملة المحلية" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-step-actions flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setStep(1)} className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange cursor-pointer hover:bg-[var(--color-orange-light)] text-[0.9rem]">السابق</button>
                <button type="button" onClick={goNext} className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] text-[0.9rem]">التالي</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step" data-step="3">
              <div className="form-row mb-4">
                <label htmlFor="has_campaigns" className="block text-sm font-semibold mb-1">هل سبق أن أطلقت حملات إعلانية؟</label>
                <select id="has_campaigns" name="has_campaigns" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange">
                  <option value="">اختر</option>
                  <option value="نعم">نعم</option>
                  <option value="لا">لا</option>
                </select>
              </div>
              <div className="form-row mb-4">
                <span className="block text-sm font-semibold mb-1">ما هي المنصات المستخدمة؟</span>
                <div className="grid grid-cols-2 gap-2">
                  {['ميتا', 'تيك توك', 'سناب', 'جوجل', 'أخرى'].map((pl) => (
                    <label key={pl} className="inline-flex items-center gap-2 cursor-pointer text-sm">
                      <input type="checkbox" name="platform" value={pl} className="w-4 h-4 accent-orange" />
                      {pl}
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-row mb-4">
                <label htmlFor="main_problem" className="block text-sm font-semibold mb-1">ما هي أكبر مشكلة تواجهك حالياً؟</label>
                <select id="main_problem" name="main_problem" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange">
                  <option value="">اختر</option>
                  <option value="تكلفة اكتساب مرتفعة">تكلفة اكتساب مرتفعة</option>
                  <option value="مبيعات غير مستقرة">مبيعات غير مستقرة</option>
                  <option value="ضعف معدل التحويل">ضعف معدل التحويل</option>
                  <option value="صعوبة في التوسع">صعوبة في التوسع</option>
                  <option value="مشاكل في المحتوى">مشاكل في المحتوى</option>
                  <option value="أخرى">أخرى</option>
                </select>
              </div>
              <div className="form-row mb-4">
                <label htmlFor="budget" className="block text-sm font-semibold mb-1">ما هي ميزانيتك الإعلانية الشهرية المتاحة؟</label>
                <select id="budget" name="budget" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange">
                  <option value="">اختر</option>
                  <option value="أقل من 1,500">أقل من 1,500</option>
                  <option value="من 2,000 الى 4,000">من 2,000 الى 4,000</option>
                  <option value="اكثر من 5,000">اكثر من 5,000</option>
                </select>
              </div>
              <div className="form-step-actions flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setStep(2)} className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange hover:bg-[var(--color-orange-light)] text-[0.9rem]">السابق</button>
                <button type="button" onClick={goNext} className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl hover:bg-[#c2410c] text-[0.9rem]">التالي</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="form-step" data-step="4">
              <div className="form-row mb-4">
                <label htmlFor="goal_90" className="block text-sm font-semibold mb-1">ما هو هدفك خلال الـ 90 يوم القادمة؟</label>
                <textarea id="goal_90" name="goal_90" rows={3} placeholder="اكتب هدفك" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="why_us" className="block text-sm font-semibold mb-1">لماذا تريد العمل معنا تحديداً؟</label>
                <textarea id="why_us" name="why_us" rows={3} placeholder="سبب رغبتك بالعمل مع خطوات" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-row mb-4">
                <label htmlFor="extra_info" className="block text-sm font-semibold mb-1">معلومات إضافية عن مشروعك</label>
                <textarea id="extra_info" name="extra_info" rows={3} placeholder="أي معلومات إضافية" className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange" />
              </div>
              <div className="form-notice rounded-xl border border-orange/25 bg-[var(--color-orange-light)] p-4 my-6">
                <p className="text-[0.85rem] m-0 leading-relaxed text-[var(--color-text)]">
                  <strong>تنويه مهم:</strong> نحن نختار المشاريع التي نؤمن بإمكانية تطويرها فعلياً. في حال تم قبول طلبك، سيتم تحديد جلسة استراتيجية أولية لدراسة مشروعك بعمق.
                </p>
              </div>
              <div className="form-step-actions flex flex-wrap justify-end gap-3 mt-6">
                <button type="button" onClick={() => setStep(3)} className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange hover:bg-[var(--color-orange-light)] text-[0.9rem]">السابق</button>
                <button type="submit" disabled={submitting} className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] disabled:opacity-70 disabled:cursor-not-allowed text-[0.85rem] leading-snug text-center">
                  {submitting ? 'جاري الإرسال...' : 'إرسال الطلب و دعنا نبدأ برحلة النمو معاً'}
                </button>
              </div>
            </div>
          )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}
