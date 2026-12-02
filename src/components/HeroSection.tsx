import { Phone } from 'lucide-react';
import { useState } from 'react';
import { GYM_INFO } from '../data/gymData';
import { BrandMark } from './Navbar';

const DOCK_ITEMS = [
  { label: 'TRAINING', href: '#training' },
  { label: 'JOURNEY', href: '#journey' },
  { label: 'PROGRAMS', href: '#programs' },
  { label: 'VISIT', href: '#visit' },
];

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[90vh] lg:min-h-[94vh] w-full pt-16 overflow-hidden flex flex-col justify-between bg-[#07080A]"
    >
      {/* Full-Bleed Dual-Tone Atmospheric Studio Photography */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {!imgFailed ? (
          <img
            src="/src/assets/images/hero_athlete_barbell_1796190604379.jpg"
            alt="Athlete holding an Olympic barbell under fiery amber and cool teal lighting at Life Fitness Gym Virar East"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-[center_20%] scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#8c360c] via-[#13181e] to-[#114242]" />
        )}

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 60% at 12% 24%, rgba(255, 106, 26, 0.30) 0%, transparent 70%), radial-gradient(56% 56% at 88% 36%, rgba(76, 224, 210, 0.20) 0%, transparent 72%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080A]/55 via-transparent to-[#07080A]" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#07080A] via-[#07080A]/82 to-transparent" />
      </div>

      {/* Pure Editorial Foreground Composition */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-6 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 pt-6 sm:pt-12 lg:pt-16">
          {/* Left Floating Frosted Glass Detail (matches reference pill stillness) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <div className="hero-metric-glass backdrop-blur-xl rounded-[24px] px-5 py-3.5 min-w-[196px] border border-white/25">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-medium tracking-[0.14em] text-white/90 uppercase">
                  GOOGLE RATING
                </span>
                <span className="text-[10px] font-mono text-white/85">
                  VIRAR EAST
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-white leading-none tabular-nums">
                    {GYM_INFO.rating}
                  </span>
                  <span className="text-xs text-white/85">/ 5</span>
                </div>
                <span className="text-[11px] text-white/90 tabular-nums">
                  {GYM_INFO.reviewCount} reviews
                </span>
              </div>
            </div>

            <p className="hidden lg:flex items-center gap-2.5 pt-28 text-[11px] font-medium tracking-[0.22em] text-white/85 uppercase">
              <span>STRENGTH</span>
              <span className="text-[#FF6A1A]" aria-hidden="true">·</span>
              <span>MOVE</span>
              <span className="text-[#FF6A1A]" aria-hidden="true">·</span>
              <span>RECOVER</span>
            </p>
          </div>

          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

          {/* Right Stacked Display Callout + Grounded Local Line */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right gap-4">
            <h1 className="font-display uppercase font-bold tracking-[0.02em] leading-[0.94] text-[clamp(2.5rem,4.4vw,3.9rem)] text-white [text-wrap:balance]">
              ROOM FOR BETTER
              <span className="block text-[#4CE0D2]">STRENGTH</span>
            </h1>

            <p className="text-sm leading-relaxed text-neutral-200/85 max-w-[30ch] lg:mt-20">
              {GYM_INFO.hindiName} at M Baria Estate, 3rd Floor, 100 Feet Road, Virar East. Open
              daily until 11 PM.
            </p>
          </div>
        </div>

        {/* Lower Centerpiece Wordmark + Floating Dark Glass Dock */}
        <div className="relative mt-10 sm:mt-14 pt-2 pb-4 flex flex-col items-center">
          <div
            className="font-display font-extrabold uppercase tracking-[0.04em] leading-[0.82] text-center select-none silver-display-text w-full"
            style={{ fontSize: 'clamp(4.2rem, 15.5vw, 13.5rem)' }}
          >
            DYNAMIC
          </div>

          <div className="-mt-7 sm:-mt-12 md:-mt-16 z-20 flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-[#12151B]/88 backdrop-blur-2xl border border-white/12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.95)] max-w-full overflow-x-auto">
            <a
              href="#journey"
              aria-label="Scroll to training journey"
              className="w-10 h-10 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <BrandMark className="w-4 h-4" />
            </a>

            <div className="flex items-center gap-1 sm:gap-2 px-1 sm:px-3">
              {DOCK_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-2.5 sm:px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] text-neutral-200 hover:text-white rounded-full hover:bg-white/[0.07] transition-colors whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href={GYM_INFO.phoneHref}
              aria-label={`Call Life Fitness Gym at ${GYM_INFO.phoneDisplay}`}
              title={`Call ${GYM_INFO.phoneDisplay}`}
              className="w-10 h-10 rounded-full bg-white hover:bg-neutral-100 text-[#07080A] flex items-center justify-center shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
