import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center" dir="rtl">
      <h1 className="text-2xl font-bold text-[var(--color-text)]">الصفحة غير موجودة</h1>
      <Link href="/" className="text-orange font-semibold underline">
        العودة للرئيسية
      </Link>
    </div>
  );
}
