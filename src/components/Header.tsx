'use client';

type HeaderProps = {
  currentSection: number;
  totalSections: number;
  onGoToSection: (n: number) => void;
};

export default function Header({
  currentSection,
  totalSections,
  onGoToSection,
}: HeaderProps) {
  const progress = (currentSection / totalSections) * 100;

  return (
    <>
      <a
        href="#section-1"
        onClick={(e) => {
          e.preventDefault();
          onGoToSection(1);
        }}
        className="fixed top-[14px] right-3 z-[1001] flex items-center sm:top-[18px] sm:right-5"
        aria-label="خطوات - الصفحة الرئيسية"
      >
        <img
          src="/assets/img/logo.png"
          alt="وكالة خطوات"
          className="h-7 w-auto max-w-[110px] object-contain sm:h-9 sm:max-w-[140px]"
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = 'none';
            const next = t.nextElementSibling as HTMLElement;
            if (next) next.classList.remove('hidden');
          }}
        />
        <span className="hidden text-lg font-bold text-black">خطوات</span>
      </a>

      <div
        className="progress-bar fixed left-1/2 top-5 z-[1000] h-1 w-[min(280px,60vw)] -translate-x-1/2 rounded bg-black/10"
        role="progressbar"
        aria-valuenow={currentSection}
        aria-valuemin={1}
        aria-valuemax={totalSections}
      >
        <div
          className="h-full rounded bg-black transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
        <div
          className={`progress-dot absolute -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm transition-[left] duration-300 ease-out ${
            currentSection === 8 || currentSection === 9
              ? 'bg-[#ea580c]'
              : 'bg-black'
          }`}
          style={{ left: `${progress}%` }}
        />
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-bold text-gray-500">
          {currentSection}/{totalSections}
        </span>
      </div>
    </>
  );
}
