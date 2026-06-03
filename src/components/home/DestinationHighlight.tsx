import Image from "next/image";
import { DESTINATION_TAGS } from "@/lib/constants";
import { ArrowRightIcon } from "@/components/icons";

const tagIcons: Record<string, React.ReactNode> = {
  "Monasteries & Culture": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
    </svg>
  ),
  "Local Food & Homes": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  "Festivals & Celebrations": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  ),
  "Scenic Valleys": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  "Soft Adventure": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  "Mindful Travel": (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ),
};

export default function DestinationHighlight() {
  return (
    <section className="py-14 bg-sand overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-coral mb-6">
          Destination Highlight
        </p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left - Text */}
          <div>
            <div className="w-10 h-px bg-coral mb-4" />
            <h2 className="font-serif text-[28px] sm:text-[34px] text-gray-900 leading-snug mb-4">
              Bhutan, experienced
              <br />
              slowly and meaningfully.
            </h2>
            <p className="text-[14px] text-gray-500 leading-relaxed max-w-md mb-8">
              From quiet monasteries and mountain valleys to family
              kitchens, local festivals, and scenic road journeys,
              Bhutan invites you to travel with presence.
            </p>
            <a
              href="/destinations"
              className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white text-[13px] font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Explore Bhutan
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right - Image with tag grid */}
          <div className="relative">
            {/* Tag pills grid - overlapping top of image */}
            <div className="grid grid-cols-3 gap-2.5 mb-4 lg:absolute lg:top-4 lg:left-4 lg:right-4 lg:z-10 lg:mb-0">
              {DESTINATION_TAGS.map((tag) => (
                <div
                  key={tag}
                  className="bg-white/95 lg:bg-white/90 lg:backdrop-blur-sm rounded-xl px-3 py-3 flex items-center gap-2 text-gray-700 transition-all duration-300 hover:bg-white hover:shadow-md hover:-translate-y-0.5 cursor-default"
                >
                  <span className="w-7 h-7 rounded-full bg-forest/10 flex items-center justify-center shrink-0 text-forest">
                    {tagIcons[tag]}
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">{tag}</span>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 lg:aspect-auto lg:h-105 group/img">
              <Image
                src="https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&q=80"
                alt="Bhutan temple with mountain backdrop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover/img:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
