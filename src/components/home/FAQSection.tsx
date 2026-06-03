"use client";

import { useRef } from "react";
import { FAQS } from "@/lib/constants";
import { ChevronRightIcon, ChevronLeftIcon } from "@/components/icons";

export default function FAQSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  }

  return (
    <section className="relative py-14 bg-cream overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-[28px] text-gray-900 mb-8">
          Common Questions
        </h2>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide -mr-4 sm:-mr-6 lg:-mr-8 pr-4 sm:pr-6 lg:pr-8 snap-x pb-2"
          >
          {FAQS.map((faq, i) => (
            <details
              key={i}
              className="min-w-64 sm:min-w-72 shrink-0 bg-white rounded-2xl snap-start group border border-gray-100 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 open:border-l-2 open:border-l-forest"
            >
              <summary className="p-5 cursor-pointer flex items-start justify-between gap-3 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-[13px] font-semibold text-gray-800 leading-relaxed">
                  {faq.question}
                </span>
                <span className="shrink-0 mt-0.5 w-7 h-7 rounded-full bg-forest/10 text-forest flex items-center justify-center group-open:rotate-45 transition-transform">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="details-content">
                <div>
                  <div className="px-5 pb-5">
                    <p className="text-[13px] text-gray-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>

        </div>
      </div>

      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center transition-shadow max-sm:hidden sm:flex cursor-pointer"
        aria-label="Scroll left"
      >
        <ChevronLeftIcon className="w-5 h-5 text-gray-500" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center transition-shadow max-sm:hidden sm:flex cursor-pointer"
        aria-label="Scroll right"
      >
        <ChevronRightIcon className="w-5 h-5 text-gray-500" />
      </button>
    </section>
  );
}
