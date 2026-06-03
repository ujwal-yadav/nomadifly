export default function FooterCTA() {
  return (
    <section className="bg-linear-to-r from-forest-dark to-forest relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="text-white font-serif text-lg sm:text-xl leading-snug">
            Ready to experience Bhutan differently?
          </p>
          <p className="text-white/50 text-[12px] mt-1">
            Join an upcoming journey or tell us what kind of trip you&apos;re dreaming
          </p>
          <a href="mailto:info@nomadifly.com" className="text-gold/80 hover:text-gold text-[12px] mt-1.5 inline-flex items-center gap-1.5 transition-colors">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 7l-10 7L2 7" />
            </svg>
            info@nomadifly.com
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/trips"
            className="bg-coral hover:bg-coral-dark text-white text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Explore Upcoming Trips
          </a>
          <a
            href="/custom-trips"
            className="bg-gold hover:bg-gold-dark text-white text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Customize My Trip
          </a>
          <a
            href="/contact"
            className="bg-teal hover:bg-forest-light text-white text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg inline-flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            Talk to Us
          </a>
        </div>
      </div>
    </section>
  );
}
