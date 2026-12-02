import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onBookTrial: () => void;
}

const NAV_LINKS = [
  { label: 'Journey', href: '#journey' },
  { label: 'Training', href: '#training' },
  { label: 'Programs', href: '#programs' },
  { label: 'Space', href: '#space' },
  { label: 'Visit', href: '#visit' },
];

export function BrandMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 4H19L13.5 11.2C13.1 11.7 13.1 12.3 13.5 12.8L19 20H5L10.5 12.8C10.9 12.3 10.9 11.7 10.5 11.2L5 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Navbar({ onBookTrial }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#07080A]/82 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Minimal Brand Wordmark (exact reference restraint) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A] rounded-sm"
        >
          <BrandMark className="w-4 h-4 text-white/90" />
          <span className="font-display text-lg font-bold tracking-[0.12em] uppercase">
            {GYM_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean quiet nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-neutral-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single ember-orange primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTrial}
            className="px-5 py-2 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white text-xs sm:text-sm font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080A]"
          >
            Book a Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center text-white hover:bg-white/12 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#07080A]/96 backdrop-blur-2xl border-t border-white/10 px-6 py-5 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-base text-neutral-200 hover:text-white border-b border-white/[0.06] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
