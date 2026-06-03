import { WHY_FEATURES } from "@/lib/constants";
import { ArrowRightIcon } from "@/components/icons";

const featureIcons: Record<string, React.ReactNode> = {
  smallGroup: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  localExperts: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  stays: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  pricing: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  support: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 18v-6a9 9 0 0118 0v6" />
      <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
    </svg>
  ),
  customize: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
};

export default function WhyTravelWithUs() {
  return (
    <section className="bg-linear-to-br from-forest via-forest-dark to-forest py-16 sm:py-20 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16 lg:items-start">
          {/* Left column */}
          <div className="mb-10 lg:mb-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-3">
              Why Travel With Nomadifly
            </p>
            <h2 className="font-serif text-[28px] sm:text-[34px] text-white leading-snug mb-6">
              Everything is planned.
              <br />
              Nothing feels packaged.
            </h2>
            <a
              href="/about"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[13px] font-semibold px-6 py-3 rounded-full border border-white/20 transition-colors"
            >
              Learn More About Us
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right column - 3x2 grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5">
            {WHY_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white/8 rounded-xl p-5 hover:bg-white/12 transition-all duration-300 border-l-2 border-transparent hover:border-gold"
              >
                <div className="w-11 h-11 rounded-full bg-gold/20 text-gold flex items-center justify-center mb-3">
                  {featureIcons[feature.icon]}
                </div>
                <h3 className="text-white font-bold text-[13px] mb-1">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-[12px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
