import { Check, Copy, ExternalLink, Phone } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { GYM_INFO } from '../data/gymData';

const VISIT_SLOTS = [
  'Morning (5:30 AM – 10:00 AM)',
  'Midday (10:00 AM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Late Night (8:00 PM – 11:00 PM)',
];

export function VisitSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState(VISIT_SLOTS[2]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GYM_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (digits.length < 10 || digits.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = `${GYM_INFO.whatsappBase}?text=${encodeURIComponent(
    `Hi Life Fitness Gym Virar East, I'm ${name.trim() || 'interested in joining'}. I'd like to visit during ${slot}. My number is ${phone.trim() || ''}.`
  )}`;

  return (
    <section
      id="visit"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#07080A] border-t border-white/[0.04]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Real Verified Address, Direct Call, Directions & Real Google Map */}
          <div className="lg:col-span-6">
            <p className="text-xs text-[#4CE0D2] font-medium">
              {GYM_INFO.name} · {GYM_INFO.hindiName}
            </p>
            <h2 className="mt-2 font-display uppercase font-bold tracking-[0.02em] leading-[0.96] text-[clamp(2.2rem,4vw,3.4rem)] text-white [text-wrap:balance]">
              DROP IN ON 100 FEET ROAD
            </h2>

            <dl className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-neutral-500">Address</dt>
                <dd className="sm:col-span-2 text-neutral-200 leading-relaxed">
                  {GYM_INFO.addressLine1}
                  <br />
                  {GYM_INFO.addressLine2}
                  <br />
                  {GYM_INFO.cityStatePin}
                  <span className="block text-xs font-mono text-neutral-500 mt-1">
                    {GYM_INFO.plusCode}
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 pt-4 border-t border-white/[0.06]">
                <dt className="text-neutral-500">Hours</dt>
                <dd className="sm:col-span-2 text-neutral-200">
                  {GYM_INFO.hoursFull}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 pt-4 border-t border-white/[0.06]">
                <dt className="text-neutral-500">Phone</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={GYM_INFO.phoneHref}
                    className="font-mono text-white hover:text-[#FF6A1A] transition-colors"
                  >
                    {GYM_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={GYM_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={GYM_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/12 border border-white/10 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {GYM_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs text-neutral-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4CE0D2]" aria-hidden="true" />
                    <span className="text-[#4CE0D2]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>

            {/* Real Embedded Google Map (dark-toned cleanly to match obsidian studio theme) */}
            <div className="mt-8 rounded-[22px] overflow-hidden border border-white/10 bg-[#0D1015] h-[230px]">
              <iframe
                title="Life Fitness Gym Virar East on Google Maps"
                src={GYM_INFO.mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 invert-[92%] hue-rotate-180 contrast-95 grayscale-[30%]"
              />
            </div>
          </div>

          {/* Right Column: Clean Minimalist Visit Request (no fake pass ID generator) */}
          <div
            id="book-trial"
            className="lg:col-span-6 lg:pt-8 lg:pl-8 lg:border-l lg:border-white/[0.08]"
          >
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-[0.02em]">
              BOOK A TRIAL VISIT
            </h3>
            <p className="mt-2 text-sm text-neutral-400 leading-relaxed max-w-[44ch]">
              Leave your number and preferred time, or walk straight into the 3rd floor reception
              any day before 11 PM.
            </p>

            {submitted ? (
              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                <p className="text-base text-white font-medium">
                  Thanks, {name.trim()}. We’ve noted your preferred {slot.toLowerCase()} slot.
                </p>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  For immediate confirmation with the front desk, send your visit details on
                  WhatsApp or call{' '}
                  <a
                    href={GYM_INFO.phoneHref}
                    className="text-white font-mono hover:text-[#FF6A1A]"
                  >
                    {GYM_INFO.phoneDisplay}
                  </a>
                  .
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white text-sm font-medium transition-colors"
                  >
                    Message Desk on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                    }}
                    className="px-5 py-2.5 rounded-full text-sm text-neutral-300 hover:text-white cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="visit-name"
                    className="block text-xs text-neutral-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-0 bg-transparent border-0 border-b border-white/20 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#FF6A1A] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visit-phone"
                    className="block text-xs text-neutral-400 mb-2"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full h-11 px-0 bg-transparent border-0 border-b border-white/20 text-sm font-mono text-white placeholder:font-sans placeholder:text-neutral-600 focus:outline-none focus:border-[#FF6A1A] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visit-slot"
                    className="block text-xs text-neutral-400 mb-2"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="visit-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full h-11 px-0 bg-transparent border-0 border-b border-white/20 text-sm text-white focus:outline-none focus:border-[#FF6A1A] transition-colors"
                  >
                    {VISIT_SLOTS.map((item) => (
                      <option key={item} value={item} className="bg-[#0D1015] text-white">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#FF823A]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-[#FF6A1A] hover:bg-[#FF7D34] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request a Trial Visit
                  </button>
                  <a
                    href={GYM_INFO.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    Or message directly on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
