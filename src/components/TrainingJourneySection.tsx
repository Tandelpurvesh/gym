import { useMemo, useState } from 'react';
import { WEEKLY_JOURNEY } from '../data/gymData';

const CHART_WIDTH = 300;
const CHART_HEIGHT = 175;
const PAD_X = 20;
const PAD_TOP = 20;
const PAD_BOTTOM = 16;

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return path;
}

export function TrainingJourneySection() {
  const [selectedDayIdx, setSelectedDayIdx] = useState(3);
  const selectedDay = WEEKLY_JOURNEY[selectedDayIdx];

  const { points, linePath, areaPath } = useMemo(() => {
    const usableW = CHART_WIDTH - PAD_X * 2;
    const usableH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

    const pts = WEEKLY_JOURNEY.map((entry, idx) => {
      const x = PAD_X + (idx / (WEEKLY_JOURNEY.length - 1)) * usableW;
      const clamped = Math.max(0, Math.min(60, entry.minutes));
      const y = PAD_TOP + (1 - clamped / 60) * usableH;
      return { x, y };
    });

    const smoothLine = buildSmoothPath(pts);
    const area = `${smoothLine} L ${pts[pts.length - 1].x} ${CHART_HEIGHT - PAD_BOTTOM} L ${pts[0].x} ${CHART_HEIGHT - PAD_BOTTOM} Z`;
    return { points: pts, linePath: smoothLine, areaPath: area };
  }, []);

  const activePoint = points[selectedDayIdx];

  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#07080A] overflow-hidden"
    >
      <div className="absolute inset-0 perspective-grid pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1140px] mx-auto flex flex-col items-center">
        <h2 className="font-display uppercase font-bold text-center tracking-[0.02em] leading-[0.95] text-[clamp(2.4rem,5.2vw,4.25rem)] [text-wrap:balance] mb-12 sm:mb-14">
          <span className="block text-white">MOVE BETTER</span>
          <span className="block text-[#B8C1CC]">RECOVER STRONGER</span>
          <span className="block text-[#484F5B]">GO FURTHER</span>
        </h2>

        {/* Sculptural Minimal Aqua Glass Card — faithful to the reference silhouette */}
        <div className="w-full max-w-[420px] aqua-journey-card backdrop-blur-2xl rounded-[34px] border border-white/25 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[0.04em] text-[#081A1A] uppercase leading-none">
                TRAINING JOURNEY
              </h3>
              <p className="text-xs font-medium text-[#113131]/85 mt-1.5">
                {selectedDay.dayFull} · {selectedDay.sessionTitle}
              </p>
            </div>
            <span className="font-mono text-sm font-semibold text-[#081A1A] tabular-nums">
              {selectedDay.minutes} min
            </span>
          </div>

          <div className="relative w-full">
            <svg
              viewBox={`0 0 ${CHART_WIDTH + 28} ${CHART_HEIGHT}`}
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label={`Weekly training curve highlighting ${selectedDay.dayFull} at ${selectedDay.minutes} minutes`}
            >
              <defs>
                <linearGradient id="journeyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF7A2F" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#FF6A1A" stopOpacity="0.02" />
                </linearGradient>
                <filter id="emberLineGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {[60, 45, 30, 15, 0].map((tick) => {
                const y =
                  PAD_TOP + (1 - tick / 60) * (CHART_HEIGHT - PAD_TOP - PAD_BOTTOM);
                return (
                  <g key={tick}>
                    <line
                      x1={PAD_X}
                      x2={CHART_WIDTH - PAD_X}
                      y1={y}
                      y2={y}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                    <text
                      x={CHART_WIDTH + 6}
                      y={y + 3.5}
                      fill="rgba(255,255,255,0.72)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              <line
                x1={activePoint.x}
                x2={activePoint.x}
                y1={activePoint.y}
                y2={CHART_HEIGHT - PAD_BOTTOM}
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />

              <path d={areaPath} fill="url(#journeyAreaGrad)" />

              <path
                d={linePath}
                fill="none"
                stroke="#FF863E"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#emberLineGlow)"
              />

              {points.map((pt, idx) => {
                const isSelected = idx === selectedDayIdx;
                return (
                  <g
                    key={WEEKLY_JOURNEY[idx].dayFull}
                    onClick={() => setSelectedDayIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                    {isSelected && (
                      <circle cx={pt.x} cy={pt.y} r="10" fill="#FF6A1A" fillOpacity="0.34" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.5 : 2.8}
                      fill={isSelected ? '#FF6A1A' : 'rgba(255,255,255,0.72)'}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 2 : 0}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            role="tablist"
            aria-label="Select training day of the week"
            className="grid grid-cols-7 gap-2 mt-5 pt-4 border-t border-white/15"
          >
            {WEEKLY_JOURNEY.map((day, idx) => {
              const isSelected = idx === selectedDayIdx;
              return (
                <button
                  key={day.dayFull}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${day.dayFull}: ${day.sessionTitle}`}
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`h-9 w-9 mx-auto rounded-full text-xs font-semibold flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'bg-[#FF6A1A] text-white shadow-[0_0_24px_rgba(255,106,26,0.75)]'
                      : 'bg-black/30 text-white/75 hover:bg-black/50 hover:text-white border border-white/10'
                  }`}
                >
                  {day.dayShort}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
