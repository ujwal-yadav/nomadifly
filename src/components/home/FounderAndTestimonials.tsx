import { TESTIMONIALS } from "@/lib/constants";
import { ArrowRightIcon } from "@/components/icons";

const colors = ["border-l-gold", "border-l-forest", "border-l-coral"];

export default function FounderAndTestimonials() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-14">
          {/* Founder note */}
          <div className="bg-sand rounded-2xl p-7 sm:p-8 flex flex-col border border-sand hover:border-gold/20 transition-colors duration-300">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-coral mb-5">
              A Note From Our Founder
            </p>

            {/* Quote marks */}
            <svg className="w-10 h-10 text-gold/30 mb-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
            </svg>

            <blockquote className="text-[14px] text-gray-600 leading-relaxed mb-auto">
              Nomadifly began with a simple belief: travel feels most
              meaningful when it feels personal. We design journeys where
              you&apos;re not just ticking off places, but entering the rhythm
              of a place &mdash; through its people, stories, and quiet
              moments.
            </blockquote>

            {/* Founder info */}
            <div className="mt-8 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-forest/15 flex items-center justify-center overflow-hidden">
                <span className="text-forest font-bold text-[13px]">TC</span>
              </div>
              <div>
                <p className="font-semibold text-[14px] text-gray-900 italic font-serif">
                  Tashi Choden
                </p>
                <p className="text-[12px] text-gray-500">Founder, Nomadifly</p>
              </div>
            </div>
            <a
              href="/about"
              className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-forest hover:text-forest-dark transition-colors w-fit"
            >
              Our Story
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Traveler stories */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                Traveler Stories
              </p>
              <a
                href="/reviews"
                className="flex items-center gap-1 text-[13px] font-medium text-gray-600 hover:text-forest transition-colors"
              >
                View all reviews
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={t.id}
                  className={`bg-sand rounded-xl p-5 flex flex-col justify-between border-l-4 ${colors[i % colors.length]} transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
                >
                  <p className="text-[13px] text-gray-600 leading-relaxed mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-bold text-[13px] text-gray-900">
                      {t.author}
                    </p>
                    <p className="text-[11px] text-gray-400 mb-2">{t.tripName}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <svg
                          key={idx}
                          className="w-3.5 h-3.5 text-gold"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
