import { GYM_INFO } from '../data/gymData';
import { BrandMark } from './Navbar';

export function Footer() {
  return (
    <footer className="bg-[#050608] border-t border-white/[0.06] py-12 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <BrandMark className="w-4 h-4 text-[#FF6A1A]" />
            <span className="font-display text-lg font-bold tracking-[0.12em] uppercase">
              {GYM_INFO.name}
            </span>
            <span className="text-neutral-600" aria-hidden="true">·</span>
            <span className="text-sm text-neutral-400">{GYM_INFO.hindiName}</span>
          </div>
          <p className="mt-3 text-xs text-neutral-500 max-w-[54ch] leading-relaxed">
            {GYM_INFO.fullAddress} · {GYM_INFO.plusCode}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            {GYM_INFO.hoursFull} ·{' '}
            <a
              href={GYM_INFO.phoneHref}
              className="text-neutral-300 hover:text-[#FF6A1A] font-mono transition-colors"
            >
              {GYM_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-400">
          <a href="#journey" className="hover:text-white transition-colors">
            Journey
          </a>
          <a href="#training" className="hover:text-white transition-colors">
            Training
          </a>
          <a href="#programs" className="hover:text-white transition-colors">
            Programs
          </a>
          <a href="#space" className="hover:text-white transition-colors">
            Space
          </a>
          <a
            href={GYM_INFO.mapsDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#4CE0D2] transition-colors"
          >
            Google Maps
          </a>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-600">
        <span>© {new Date().getFullYear()} {GYM_INFO.name}, Virar East.</span>
        <span>
          {GYM_INFO.rating} ★ ({GYM_INFO.reviewCount} reviews on Google)
        </span>
      </div>
    </footer>
  );
}
