/**
 * Arab countries with dial codes — Iraq first, then alphabetical, then Other.
 */
export type ArabCountry = { ar: string; dial: string };

export const ARAB_COUNTRIES: ArabCountry[] = [
  { ar: 'العراق', dial: '+964' },
  { ar: 'الجزائر', dial: '+213' },
  { ar: 'البحرين', dial: '+973' },
  { ar: 'جيبوتي', dial: '+253' },
  { ar: 'مصر', dial: '+20' },
  { ar: 'الإمارات العربية المتحدة', dial: '+971' },
  { ar: 'إريتريا', dial: '+291' },
  { ar: 'فلسطين', dial: '+970' },
  { ar: 'الأردن', dial: '+962' },
  { ar: 'جزر القمر', dial: '+269' },
  { ar: 'الكويت', dial: '+965' },
  { ar: 'لبنان', dial: '+961' },
  { ar: 'ليبيا', dial: '+218' },
  { ar: 'موريتانيا', dial: '+222' },
  { ar: 'المغرب', dial: '+212' },
  { ar: 'عُمان', dial: '+968' },
  { ar: 'قطر', dial: '+974' },
  { ar: 'السعودية', dial: '+966' },
  { ar: 'الصومال', dial: '+252' },
  { ar: 'السودان', dial: '+249' },
  { ar: 'جنوب السودان', dial: '+211' },
  { ar: 'سوريا', dial: '+963' },
  { ar: 'تشاد', dial: '+235' },
  { ar: 'تونس', dial: '+216' },
  { ar: 'اليمن', dial: '+967' },
  { ar: 'أخرى', dial: '' },
];

export const DIAL_OPTIONS: { value: string; label: string }[] = (() => {
  const seen = new Set<string>();
  const out: { value: string; label: string }[] = [];
  for (const c of ARAB_COUNTRIES) {
    if (!c.dial || seen.has(c.dial)) continue;
    seen.add(c.dial);
    out.push({ value: c.dial, label: `${c.dial} — ${c.ar}` });
  }
  out.sort((a, b) => a.value.localeCompare(b.value, 'en'));
  out.push({ value: '__other__', label: 'أخرى (أدخل المفتاح يدوياً)' });
  return out;
})();

export function dialForCountry(arName: string): string | undefined {
  const row = ARAB_COUNTRIES.find((c) => c.ar === arName);
  if (!row?.dial) return undefined;
  return row.dial;
}
