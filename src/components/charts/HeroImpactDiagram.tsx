'use client';

import { motion, useReducedMotion } from 'framer-motion';

type HeroImpactDiagramProps = {
  /** يتحكم برسم الخط والنقاط بعد ظهور الحاوية (تسلسل بعد النص) */
  draw: boolean;
};

export default function HeroImpactDiagram({ draw }: HeroImpactDiagramProps) {
  const prefersReducedMotion = useReducedMotion();

  // "Level" diagram:
  // - Two intersecting axes (only first quarter visible).
  // - A black wavy line drawn progressively.
  // - Orange points on the line that keep glowing.
  const originX = 70;
  const originY = 110;
  const width = 320;

  const points = [
    { x: 112, y: 92 },
    { x: 152, y: 70 },
    { x: 192, y: 50 },
    { x: 245, y: 30 },
  ];

  const pathD = [
    `M ${originX} ${originY}`,
    // Segment 1 (through points[0])
    `C 88 108, 100 104, ${points[0].x} ${points[0].y}`,
    // Segment 2 (through points[1])
    `C 126 82, 138 78, ${points[1].x} ${points[1].y}`,
    // Segment 3 (through points[2])
    `C 164 60, 176 60, ${points[2].x} ${points[2].y}`,
    // Segment 4 (through points[3])
    `C 206 40, 226 36, ${points[3].x} ${points[3].y}`,
    // Segment 5 (continue to top-right)
    `C 260 24, 275 22, 290 20`,
  ].join(' ');

  const prefersGlow = !prefersReducedMotion;

  return (
    <div className="w-full max-w-[min(100%,420px)] sm:max-w-[320px] mx-auto flex justify-center">
      <svg
        viewBox="0 0 320 140"
        className="h-[200px] w-full max-w-[400px] sm:h-[140px] sm:max-w-[320px]"
        aria-hidden
      >
        <defs>
          <clipPath id="firstQuarterClip">
            {/* Only the first quarter (x >= originX, y <= originY) */}
            <rect x={originX} y={0} width={width - originX} height={originY} />
          </clipPath>
          <filter id="orangeGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Axes/grid confined to first quarter */}
        <g clipPath="url(#firstQuarterClip)">
          {/* x-axis */}
          <line
            x1={originX}
            y1={originY}
            x2={290}
            y2={originY}
            stroke="rgba(0,0,0,0.32)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* y-axis */}
          <line
            x1={originX}
            y1={originY}
            x2={originX}
            y2={18}
            stroke="rgba(0,0,0,0.32)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* subtle helper ticks */}
          {Array.from({ length: 7 }).map((_, i) => {
            const x = originX + i * 30;
            const y = originY - i * 12;
            return (
              <g key={i} opacity={0.5}>
                <line x1={x} y1={originY} x2={x} y2={originY - 8} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
                <line x1={originX} y1={y} x2={originX + 8} y2={y} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
              </g>
            );
          })}

          {/* Wavy black line (progressively drawn) */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="rgba(0,0,0,0.85)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={prefersReducedMotion ? { pathLength: 1 } : { pathLength: draw ? 1 : 0 }}
            transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Orange points that keep glowing */}
          {points.map((p, idx) => (
            <g key={idx} filter="url(#orangeGlow)">
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={7}
                fill="rgba(234,88,12,0.22)"
                animate={draw ? { opacity: 1 } : { opacity: 0.55 }}
                transition={{ duration: 0.4 }}
              />
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={4}
                fill="rgba(234,88,12,0.98)"
                initial={{ scale: prefersGlow ? 0.9 : 1 }}
                animate={
                  prefersGlow && draw
                    ? { scale: [1, 1.35, 1], opacity: [0.95, 1, 0.95] }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  prefersGlow && draw
                    ? {
                        duration: 2.4,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }
                    : { duration: 0.2 }
                }
              />
            </g>
          ))}
        </g>

        {/* origin point */}
        <circle cx={originX} cy={originY} r="3.2" fill="rgba(0,0,0,0.55)" />
      </svg>
    </div>
  );
}

