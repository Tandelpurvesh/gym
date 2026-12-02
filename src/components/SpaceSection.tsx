import { useState } from 'react';
import { GYM_INFO } from '../data/gymData';

export function SpaceSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="space"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#090B0E] border-t border-white/[0.04]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs text-[#4CE0D2] font-medium">
              {GYM_INFO.hindiName} · Virar East
            </p>
            <h2 className="mt-2 font-display uppercase font-bold tracking-[0.02em] leading-[0.96] text-[clamp(2.2rem,4.2vw,3.5rem)] text-white [text-wrap:balance]">
              THE 3RD FLOOR AT M BARIA ESTATE
            </h2>
          </div>

          <p className="text-sm text-neutral-400 max-w-[42ch] leading-relaxed">
            An open, well-maintained training floor on 100 Feet Road near Manvelpada Talao —
            open early from 5:30 AM and running late until 11 PM every day.
          </p>
        </div>

        {/* Clean full-width architectural frame */}
        <div className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#101318] aspect-[16/9] max-h-[540px] w-full">
          {!imgFailed ? (
            <img
              src="/src/assets/images/gym_floor_facility_1796190606830.jpg"
              alt="Strength racks, functional turf lane, and dumbbell rows on the 3rd floor at Life Fitness Gym Virar East"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#19202a] via-[#101318] to-[#08090c]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/65 via-transparent to-transparent" />
        </div>

        {/* Unboxed hairline-separated verified gym facts (no SaaS cards or fabricated reviews) */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
              {GYM_INFO.rating} / 5
            </div>
            <a
              href={GYM_INFO.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-neutral-400 hover:text-[#4CE0D2] underline underline-offset-4 decoration-white/20 mt-2 tabular-nums transition-colors"
            >
              {GYM_INFO.reviewCount} Google reviews
            </a>
          </div>

          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
              11 PM
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              Open daily · 5:30 AM – 11:00 PM
            </p>
          </div>

          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-white leading-none">
              3RD FLOOR
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              M Baria Estate, Manvelpada
            </p>
          </div>

          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#4CE0D2] leading-none">
              100 FT RD
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              Near Talao, Virar East 401305
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
