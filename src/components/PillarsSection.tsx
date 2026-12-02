import { useState } from 'react';
import { TRAINING_PILLARS, type TrainingPillar } from '../data/gymData';

/* Custom minimalist white athletic glyphs echoing the refined style of the reference tiles */
function PillarGlyph({ iconKey }: { iconKey: TrainingPillar['iconKey'] }) {
  switch (iconKey) {
    case 'strength':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 text-white">
          <rect x="6" y="17" width="4" height="14" rx="1.5" fill="currentColor" />
          <rect x="11.5" y="13" width="4.5" height="22" rx="1.8" fill="currentColor" />
          <rect x="16" y="22" width="16" height="4" rx="1.5" fill="currentColor" />
          <rect x="32" y="13" width="4.5" height="22" rx="1.8" fill="currentColor" />
          <rect x="38" y="17" width="4" height="14" rx="1.5" fill="currentColor" />
        </svg>
      );
    case 'cardio':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 text-white">
          <circle cx="28" cy="11" r="3.4" fill="currentColor" />
          <path
            d="M20 20.5L25.5 16.5L30.5 21L36 19.5M25.5 16.5L22.5 26.5L29.5 31.5L28 38.5M22.5 26.5L15 33.5L11.5 32.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mobility':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 text-white">
          <circle cx="24" cy="12" r="3.5" fill="currentColor" />
          <path
            d="M15 26.5C17.5 21 20.8 18.5 24 18.5C27.2 18.5 30.5 21 33 26.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M13 33.5C16.5 31 20 30 24 30C28 30 31.5 31 35 33.5"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M18.5 36.5H29.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'coaching':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 text-white">
          <circle cx="24" cy="11.5" r="3.4" fill="currentColor" />
          <path
            d="M16 14.5L24 19L32 14.5M24 19V30M24 30L18.5 38.5M24 30L29.5 38.5"
            stroke="currentColor"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function PillarsSection() {
  const [activeId, setActiveId] = useState<string>(TRAINING_PILLARS[0].id);
  const activePillar =
    TRAINING_PILLARS.find((pillar) => pillar.id === activeId) ?? TRAINING_PILLARS[0];

  return (
    <section
      id="training"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#090B0E] border-t border-white/[0.04]"
    >
      <div className="max-w-[920px] mx-auto flex flex-col items-center">
        <h2 className="font-display uppercase font-bold text-center tracking-[0.02em] leading-[0.96] text-[clamp(2.25rem,4.6vw,3.75rem)] [text-wrap:balance]">
          <span className="block text-white">FREEDOM TO MOVE</span>
          <span className="block text-[#9DA5B2]">POTENTIAL TO PERFORM</span>
        </h2>

        <p className="mt-4 text-sm text-neutral-400 text-center max-w-[48ch] leading-relaxed">
          Balanced strength, conditioning, mobility, and hands-on coaching under one roof in
          Virar East.
        </p>

        {/* Recessed Obsidian Dock with 4 Warm Ember-Glow Glass Tiles */}
        <div className="mt-10 sm:mt-12 w-full max-w-[700px]">
          <div className="rounded-[30px] bg-[#060709] border border-white/[0.1] p-3.5 sm:p-5 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.95)]">
            <div
              role="tablist"
              aria-label="Core training disciplines"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              {TRAINING_PILLARS.map((pillar) => {
                const isActive = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(pillar.id)}
                    className={`aspect-square rounded-[22px] border flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A] ${
                      isActive
                        ? 'ember-tile-glow-active border-[#FF863E]/55'
                        : 'ember-tile-glow border-white/12 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <PillarGlyph iconKey={pillar.iconKey} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-5 px-3.5 sm:px-5 text-center">
            {TRAINING_PILLARS.map((pillar) => {
              const isActive = pillar.id === activeId;
              return (
                <button
                  key={`${pillar.id}-label`}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`font-display uppercase tracking-[0.06em] text-base sm:text-lg leading-tight transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-neutral-500 hover:text-neutral-200 font-semibold'
                  }`}
                >
                  <span className="block">{pillar.titleLine1}</span>
                  <span className="block">{pillar.titleLine2}</span>
                </button>
              );
            })}
          </div>

          {/* Single quiet 1-line description (no extra box or button sprawl) */}
          <p className="mt-8 text-center text-sm text-neutral-300 max-w-[54ch] mx-auto leading-relaxed">
            {activePillar.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
