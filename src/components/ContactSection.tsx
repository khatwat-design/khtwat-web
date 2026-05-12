'use client';

import { useEffect, useMemo, useState } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import {
  ARAB_COUNTRIES,
  DIAL_OPTIONS,
  dialForCountry,
  whatsappPlaceholderForCountry,
} from '@/lib/arabCountries';

export default function ContactSection({ active }: { active: boolean }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [country, setCountry] = useState('');
  const [phoneCode, setPhoneCode] = useState('');

  const waPlaceholder = useMemo(
    () => whatsappPlaceholderForCountry(country),
    [country]
  );

  useEffect(() => {
    const d = dialForCountry(country);
    if (d) setPhoneCode(d);
    else setPhoneCode('');
  }, [country]);

  const resolvePhoneCode = (form: HTMLFormElement): string | null => {
    const fd = new FormData(form);
    const raw = String(fd.get('phone_code') ?? '').trim();
    if (raw === '__other__') {
      let custom = String(fd.get('phone_code_custom') ?? '').trim();
      if (!custom) return null;
      custom = custom.replace(/\s/g, '');
      if (!custom.startsWith('+')) custom = `+${custom}`;
      return custom;
    }
    if (!raw) return null;
    return raw;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitError(null);
    const phone_code = resolvePhoneCode(form);
    if (!phone_code) {
      setSubmitError('يرجى اختيار مفتاح الدولة أو إدخاله يدوياً.');
      return;
    }

    const fd = new FormData(form);
    const platforms = fd.getAll('platform').map((x) => String(x));

    const payload = {
      fullname: String(fd.get('fullname') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      country: String(fd.get('country') ?? '').trim(),
      phone_code,
      whatsapp: String(fd.get('whatsapp') ?? '').replace(/\s/g, ''),
      store_url: String(fd.get('store_url') ?? '').trim(),
      product_category: String(fd.get('product_category') ?? '').trim(),
      store_age: String(fd.get('store_age') ?? '').trim(),
      orders_monthly: String(fd.get('orders_monthly') ?? '').trim(),
      aov: String(fd.get('aov') ?? '').trim(),
      has_campaigns: String(fd.get('has_campaigns') ?? '').trim(),
      platforms,
      main_problem: String(fd.get('main_problem') ?? '').trim(),
      budget: String(fd.get('budget') ?? '').trim(),
      goal_90: String(fd.get('goal_90') ?? '').trim(),
      why_us: String(fd.get('why_us') ?? '').trim(),
      extra_info: String(fd.get('extra_info') ?? '').trim(),
    };

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setSubmitError(data.error || 'تعذّر إرسال الطلب. حاول لاحقاً.');
        return;
      }
      form.reset();
      setCountry('');
      setPhoneCode('');
      setStep(1);
      // تحسين تجربة الانتقال: استخدم reload كامل لتفادي تعارض نظام "الأقسام" (overflow: hidden).
      if (typeof window !== 'undefined') {
        const fbq = (window as any).fbq;
        if (typeof fbq === 'function') {
          fbq('track', 'Lead');
          fbq('trackCustom', 'ContactFormSubmitted', {
            country: payload.country,
          });
        }
        window.location.href = '/thank-you';
      }
    } catch {
      setSubmitError('تعذّر الاتصال بالخادم. تحقق من الشبكة وحاول مجدداً.');
    } finally {
      setSubmitting(false);
    }
  };

  const goNext = () => {
    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    const stepEl = document.querySelector(`[data-step="${step}"]`);
    const required = stepEl?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      '[required]'
    );
    let valid = true;
    required?.forEach((f) => {
      if (!f?.value?.trim()) valid = false;
    });
    if (step === 1 && form) {
      const code = resolvePhoneCode(form);
      if (!code) valid = false;
    }
    if (valid && step < 4) setStep(step + 1);
    else if (!valid) {
      required?.forEach((f) => f?.reportValidity());
      if (step === 1 && form && !resolvePhoneCode(form)) {
        setSubmitError('اختر مفتاح الدولة أو أدخل المفتاح يدوياً في حقل «أخرى».');
      }
    }
  };

  return (
    <section className="section contact-section overflow-y-auto bg-[var(--color-bg-alt)] py-12" id="section-11">
      <Reveal active={active}>
        <div className="section-content contact-content max-w-[620px] w-[94%] mx-auto text-right">
          <h2 className="section-title">تواصل معنا</h2>
          <p className="contact-intro text-[0.95rem] leading-relaxed mb-4 text-[var(--color-text)]">
            إذا كنت تمتلك متجراً وتبحث عن طريقة واضحة لزيادة المبيعات وتحسين أداء الإعلانات، يشرفنا التواصل معك. في
            وكالة خطوات نعمل مع المتاجر التي تمتلك منتجات قوية ومخزوناً جاهزاً وتريد بناء منظومة تسويق بالأداء تساعدها
            على تحقيق نمو حقيقي في المبيعات.
          </p>
          <div className="form-instruction-wrap rounded-xl border border-orange/20 bg-[var(--color-orange-light)] p-4 mb-8">
            <p className="form-instruction text-[0.88rem] leading-relaxed m-0 text-[var(--color-text)]">
              املأ النموذج التالي وسيقوم فريقنا بمراجعة المعلومات والتواصل معك لمناقشة فرص النمو في متجرك. يرجى تعبئة
              النموذج بدقة؛ سيتم التواصل معك خلال 24–48 ساعة.
            </p>
          </div>
          {submitError && (
            <p
              className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-sm font-semibold text-red-200"
              role="alert"
            >
              {submitError}
            </p>
          )}
          <form
            id="contactForm"
            className="contact-form bg-white p-4 sm:p-8 rounded-2xl shadow-md border border-[var(--color-grey-light)] text-right"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-steps-indicator flex justify-center gap-2 mb-8">
              {[1, 2, 3, 4].map((s) => (
                <span
                  key={s}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${step === s ? 'bg-orange scale-125' : 'bg-[var(--color-grey-light)]'}`}
                  aria-hidden
                />
              ))}
            </div>

            <div className={`form-step ${step === 1 ? '' : 'hidden'}`} data-step="1">
                <div className="form-row mb-4">
                  <label htmlFor="fullname" className="block text-sm font-semibold mb-1 text-[var(--color-text)]">
                    الاسم الكامل <span className="text-orange">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    required
                    placeholder="الاسم الكامل"
                    autoComplete="name"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg font-sans text-[var(--color-text)] focus:border-orange focus:ring-2 focus:ring-orange/15"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="email" className="block text-sm font-semibold mb-1">
                    البريد الإلكتروني <span className="text-orange">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@domain.com"
                    autoComplete="email"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange focus:ring-2 focus:ring-orange/15"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="country" className="block text-sm font-semibold mb-1">
                    الدولة / السوق المستهدف <span className="text-orange">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange focus:ring-2 focus:ring-orange/15"
                  >
                    <option value="">اختر الدولة</option>
                    {ARAB_COUNTRIES.map((c) => (
                      <option key={c.ar} value={c.ar}>
                        {c.ar}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">
                    عند اختيار الدولة يُحدَّد مفتاح الاتصال تلقائياً؛ يمكنك تعديله إن لزم.
                  </p>
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="whatsapp" className="block text-sm font-semibold mb-1">
                    رقم الواتساب <span className="text-orange">*</span>
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row sm:gap-2">
                    <select
                      name="phone_code"
                      required
                      value={phoneCode}
                      onChange={(e) => {
                        const v = e.target.value;
                        setPhoneCode(v);
                      }}
                      aria-label="مفتاح الدولة"
                      className="w-full sm:w-[200px] shrink-0 px-2 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange text-sm"
                    >
                      <option value="">مفتاح الدولة</option>
                      {DIAL_OPTIONS.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      required
                      placeholder={waPlaceholder}
                      className="flex-1 min-w-0 px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                      inputMode="numeric"
                      autoComplete="tel-national"
                    />
                  </div>
                  {phoneCode === '__other__' ? (
                    <div className="mt-2">
                      <label htmlFor="phone_code_custom" className="block text-xs font-semibold mb-1 text-[var(--color-text-muted)]">
                        أدخل مفتاح الدولة (مثال: 964 أو +964)
                      </label>
                      <input
                        type="text"
                        id="phone_code_custom"
                        name="phone_code_custom"
                        placeholder="+964"
                        className="w-full max-w-xs px-3 py-2 border border-[var(--color-grey-light)] rounded-lg text-sm focus:border-orange"
                        dir="ltr"
                      />
                    </div>
                  ) : null}
                </div>
                <div className="form-step-actions flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={goNext}
                    className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] transition-all text-[0.9rem]"
                  >
                    التالي
                  </button>
                </div>
              </div>

            <div className={`form-step ${step === 2 ? '' : 'hidden'}`} data-step="2">
                <div className="form-row mb-4">
                  <label htmlFor="store_url" className="block text-sm font-semibold mb-1">
                    رابط المتجر الإلكتروني
                  </label>
                  <input
                    type="url"
                    id="store_url"
                    name="store_url"
                    placeholder="https://..."
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="product_category" className="block text-sm font-semibold mb-1">
                    ما هو المنتج أو الفئة الرئيسية التي تبيعها؟
                  </label>
                  <textarea
                    id="product_category"
                    name="product_category"
                    rows={3}
                    placeholder="وصف المنتج أو الفئة"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="store_age" className="block text-sm font-semibold mb-1">
                    منذ متى بدأ المتجر بالعمل؟
                  </label>
                  <select
                    id="store_age"
                    name="store_age"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  >
                    <option value="">اختر</option>
                    <option value="أقل من 3 أشهر">أقل من 3 أشهر</option>
                    <option value="3 – 12 شهر">3 – 12 شهر</option>
                    <option value="أكثر من سنة">أكثر من سنة</option>
                  </select>
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="orders_monthly" className="block text-sm font-semibold mb-1">
                    متوسط عدد الطلبات الشهري حالياً؟
                  </label>
                  <select
                    id="orders_monthly"
                    name="orders_monthly"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  >
                    <option value="">اختر</option>
                    <option value="أقل من 100 طلب">أقل من 100 طلب</option>
                    <option value="100 – 500 طلب">100 – 500 طلب</option>
                    <option value="500 – 2000 طلب">500 – 2000 طلب</option>
                    <option value="أكثر من 2000 طلب">أكثر من 2000 طلب</option>
                  </select>
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="aov" className="block text-sm font-semibold mb-1">
                    متوسط قيمة الطلب (AOV) تقريباً؟
                  </label>
                  <input
                    type="text"
                    id="aov"
                    name="aov"
                    placeholder="بالدولار أو العملة المحلية"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-step-actions flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange cursor-pointer hover:bg-[var(--color-orange-light)] text-[0.9rem]"
                  >
                    السابق
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] text-[0.9rem]"
                  >
                    التالي
                  </button>
                </div>
              </div>

            <div className={`form-step ${step === 3 ? '' : 'hidden'}`} data-step="3">
                <div className="form-row mb-4">
                  <label htmlFor="has_campaigns" className="block text-sm font-semibold mb-1">
                    هل سبق أن أطلقت حملات إعلانية؟
                  </label>
                  <select
                    id="has_campaigns"
                    name="has_campaigns"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  >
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
                  <label htmlFor="main_problem" className="block text-sm font-semibold mb-1">
                    ما هي أكبر مشكلة تواجهك حالياً؟
                  </label>
                  <select
                    id="main_problem"
                    name="main_problem"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  >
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
                  <label htmlFor="budget" className="block text-sm font-semibold mb-1">
                    ما هي ميزانيتك الإعلانية الشهرية المتاحة؟
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  >
                    <option value="">اختر</option>
                    <option value="أقل من 1,500">أقل من 1,500</option>
                    <option value="من 2,000 الى 4,000">من 2,000 الى 4,000</option>
                    <option value="اكثر من 5,000">اكثر من 5,000</option>
                  </select>
                </div>
                <div className="form-step-actions flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange hover:bg-[var(--color-orange-light)] text-[0.9rem]"
                  >
                    السابق
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl hover:bg-[#c2410c] text-[0.9rem]"
                  >
                    التالي
                  </button>
                </div>
              </div>

            <div className={`form-step ${step === 4 ? '' : 'hidden'}`} data-step="4">
                <div className="form-row mb-4">
                  <label htmlFor="goal_90" className="block text-sm font-semibold mb-1">
                    ما هو هدفك خلال الـ 90 يوم القادمة؟
                  </label>
                  <textarea
                    id="goal_90"
                    name="goal_90"
                    rows={3}
                    placeholder="اكتب هدفك"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="why_us" className="block text-sm font-semibold mb-1">
                    لماذا تريد العمل معنا تحديداً؟
                  </label>
                  <textarea
                    id="why_us"
                    name="why_us"
                    rows={3}
                    placeholder="سبب رغبتك بالعمل مع خطوات"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-row mb-4">
                  <label htmlFor="extra_info" className="block text-sm font-semibold mb-1">
                    معلومات إضافية عن مشروعك
                  </label>
                  <textarea
                    id="extra_info"
                    name="extra_info"
                    rows={3}
                    placeholder="أي معلومات إضافية"
                    className="w-full px-3 py-2.5 border border-[var(--color-grey-light)] rounded-lg focus:border-orange"
                  />
                </div>
                <div className="form-notice rounded-xl border border-orange/25 bg-[var(--color-orange-light)] p-4 my-6">
                  <p className="text-[0.85rem] m-0 leading-relaxed text-[var(--color-text)]">
                    <strong>تنويه مهم:</strong> نحن نختار المشاريع التي نؤمن بإمكانية تطويرها فعلياً. في حال تم قبول
                    طلبك، سيتم تحديد جلسة استراتيجية أولية لدراسة مشروعك بعمق.
                  </p>
                </div>
                <div className="form-step-actions flex flex-wrap justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-5 py-2.5 bg-transparent text-orange font-bold rounded-xl border-2 border-orange hover:bg-[var(--color-orange-light)] text-[0.9rem]"
                  >
                    السابق
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 bg-orange text-white font-bold rounded-xl border-none cursor-pointer hover:bg-[#c2410c] disabled:opacity-70 disabled:cursor-not-allowed text-[0.85rem] leading-snug text-center"
                  >
                    {submitting ? 'جاري الإرسال...' : 'إرسال الطلب و دعنا نبدأ برحلة النمو معاً'}
                  </button>
                </div>
              </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
