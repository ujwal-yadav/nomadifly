import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-[75vh] min-h-175 max-h-160">
      <Image
        src="/images/hero.png"
        alt="Mountain monastery landscape in Bhutan"
        fill
        sizes="100vw"
        className="object-cover animate-[ken-burns_20s_ease-in-out_infinite_alternate]"
        preload
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/35 to-black/5" />
      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-end h-full pb-20">
        <div className="max-w-130">
          <h1 className="hero-animate font-serif font-semibold text-[36px] sm:text-[46px] lg:text-[54px] text-white leading-[1.12] tracking-tight [text-shadow:0_2px_20px_rgba(0,0,0,0.3)]" style={{ animationDelay: "0.2s" }}>
            Travel Bhutan like
            <br />
            you&apos;re being
            <br />
            welcomed by
            <br />
            <span className="text-gold italic font-bold">old friends.</span>
          </h1>

          <div className="hero-divider mt-4 h-px bg-gold/60" style={{ animationDelay: "0.5s" }} />

          <p className="hero-animate mt-4 text-white/70 text-[14px] leading-relaxed max-w-96" style={{ animationDelay: "0.6s" }}>
            Immersive, small-group and custom journeys
            through Bhutan, thoughtfully curated with
            local culture, warm hosts, and stress-free planning.
          </p>

          <div className="hero-animate mt-7 flex flex-wrap gap-3" style={{ animationDelay: "0.8s" }}>
            <a
              href="/trips"
              className="bg-forest-dark hover:bg-forest text-white px-6 py-2.5 rounded-full text-[13px] font-semibold transition-colors"
            >
              Explore Trips
            </a>
            <a
              href="/custom-trips"
              className="bg-forest-dark/80 hover:bg-forest-dark text-white px-6 py-2.5 rounded-full text-[13px] font-semibold transition-colors inline-flex items-center gap-2"
            >
              Plan Your Bhutan Journey
              <span className="text-sm" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
