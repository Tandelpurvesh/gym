import { X } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO, GYM_PROGRAMS, type GymProgram, type ProgramCategory } from '../data/gymData';

type FilterKey = 'all' | ProgramCategory;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'EXERCISE' },
  { key: 'strength', label: 'STRENGTH' },
  { key: 'conditioning', label: 'CONDITIONING' },
  { key: 'recovery', label: 'RECOVERY & PT' },
];

export function ProgramsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedProgram, setSelectedProgram] = useState<GymProgram | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePrograms =
    activeFilter === 'all'
      ? GYM_PROGRAMS.slice(0, 3)
      : GYM_PROGRAMS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="programs"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#07080A] border-t border-white/[0.04]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display uppercase font-bold tracking-[0.02em] leading-[0.96] text-[clamp(2.25rem,4.6vw,3.75rem)] [text-wrap:balance]">
            <span className="block text-white">EXPLORE YOUR FREEDOM</span>
            <span className="block text-[#9DA5B2]">TO MOVE IN ANY SPORT</span>
          </h2>

          <p className="mt-4 text-sm text-neutral-400 max-w-[50ch] leading-relaxed">
            Whether lifting or running, support your training with structured strength,
            conditioning, and recovery sessions.
          </p>

          {/* Segmented dark pill filter matching reference */}
          <div
            role="tablist"
            aria-label="Filter training sessions"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-[#111318] border border-white/12"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = tab.key === activeFilter;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[11px] font-semibold tracking-[0.12em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A] ${
                    isActive
                      ? 'bg-[#FF6A1A] text-white shadow-[0_6px_20px_-4px_rgba(255,106,26,0.75)]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3:4 Atmospheric Cards — zero decorative corner icon badges */}
        <div
          className={`mt-12 grid gap-6 ${
            visiblePrograms.length === 2
              ? 'grid-cols-1 md:grid-cols-2 max-w-[800px] mx-auto'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {visiblePrograms.map((program) => {
            const isAqua = program.theme === 'aqua';
            const imgFailed = failedImages[program.id];

            return (
              <article
                key={program.id}
                onClick={() => setSelectedProgram(program)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProgram(program);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${program.title} session details`}
                className="group relative aspect-[3/4] rounded-[30px] overflow-hidden border border-white/15 bg-[#101216] cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A]"
              >
                {!imgFailed ? (
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [program.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`absolute inset-0 ${
                      isAqua
                        ? 'bg-gradient-to-br from-[#1b5e5b] via-[#10262b] to-[#07080A]'
                        : 'bg-gradient-to-br from-[#9c3e12] via-[#2c150c] to-[#07080A]'
                    }`}
                  />
                )}

                <div
                  className="absolute inset-0"
                  style={{
                    background: isAqua
                      ? 'linear-gradient(180deg, rgba(160, 224, 218, 0.34) 0%, rgba(16, 74, 74, 0.22) 45%, rgba(7, 8, 10, 0.88) 100%)'
                      : 'linear-gradient(180deg, rgba(226, 204, 192, 0.28) 0%, rgba(190, 74, 18, 0.22) 48%, rgba(7, 8, 10, 0.9) 100%)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75" />

                <div className="relative z-10 p-6">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.03em] text-white uppercase leading-none">
                    {program.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 mt-1.5 max-w-[24ch] leading-snug">
                    {program.subtitle}
                  </p>
                </div>

                {/* Frosted Bottom-Right Mini Routine Card matching reference */}
                <div className="absolute right-4 bottom-4 left-12 sm:left-16 z-10 rounded-[22px] p-4 backdrop-blur-xl border border-white/25 bg-gradient-to-br from-[#1C1E24]/75 via-[#101216]/85 to-[#07080A]/92 shadow-[0_18px_38px_-10px_rgba(0,0,0,0.85)]">
                  <div className="text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                    {program.overlayTitle}
                  </div>
                  <div className="text-[11px] text-neutral-300 mt-0.5">
                    {program.overlaySub}
                  </div>

                  <div className="mt-3 h-4 w-full rounded-lg bg-white/10 overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-md ${
                        isAqua
                          ? 'bg-gradient-to-r from-[#2BB5AA] to-[#4CE0D2]'
                          : 'bg-gradient-to-r from-[#E8520E] to-[#FF9248]'
                      }`}
                      style={{ width: `${program.progressPercent}%` }}
                    />
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-3xl font-bold text-white leading-none tabular-nums">
                        {program.durationMin}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-300 uppercase">
                        MIN
                      </span>
                    </div>

                    <div className="flex flex-col items-end">
                      <svg
                        viewBox="0 0 64 20"
                        className="w-14 h-5 overflow-visible"
                        aria-hidden="true"
                      >
                        <path
                          d="M 2 14 C 12 4, 18 18, 28 10 C 38 2, 46 17, 62 7"
                          fill="none"
                          stroke={isAqua ? '#4CE0D2' : '#FF7A2F'}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[10px] text-neutral-300 mt-0.5">
                        {program.paceLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Minimal Editorial Session Sheet */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="session-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="w-full max-w-[460px] rounded-[26px] bg-[#0D1014] border border-white/15 p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#4CE0D2]">
                  {selectedProgram.durationMin} MIN · {selectedProgram.paceLabel}
                </p>
                <h3
                  id="session-dialog-title"
                  className="font-display text-3xl font-bold text-white uppercase tracking-wide mt-1"
                >
                  {selectedProgram.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Close session details"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
              {selectedProgram.note}
            </p>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={GYM_INFO.phoneHref}
                className="text-xs font-mono text-neutral-300 hover:text-white"
              >
                {GYM_INFO.phoneDisplay}
              </a>
              <a
                href={`${GYM_INFO.whatsappBase}?text=${encodeURIComponent(
                  `Hi Life Fitness Gym, I'd like to ask about ${selectedProgram.title} training at your Virar East branch.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white text-xs sm:text-sm font-medium transition-colors"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
