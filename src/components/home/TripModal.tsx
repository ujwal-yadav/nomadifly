"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { TRIPS } from "@/lib/constants";
import { CalendarIcon, ClockIcon } from "@/components/icons";

type Trip = (typeof TRIPS)[number];

export default function TripModal({
  trip,
  onClose,
}: {
  trip: Trip;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col my-8 mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto flex-1">
        {/* Hero image */}
        <div className="relative h-64 sm:h-80">
          <Image
            src={trip.image}
            alt={trip.name}
            fill
            sizes="768px"
            className="object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent rounded-t-2xl" />
          <div className="absolute bottom-4 left-5 right-5">
            <span className={`${trip.tagColor} text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-md`}>
              {trip.tag}
            </span>
            <h2 className="text-white font-serif text-2xl sm:text-3xl font-bold mt-2 leading-snug">
              {trip.name}
            </h2>
            <p className="text-white/70 text-[13px] mt-1">{trip.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-7">
          {/* Quick info bar */}
          <div className="flex flex-wrap gap-4 pb-5 border-b border-gray-100">
            <div className="flex items-center gap-1.5 text-[13px] text-gray-600">
              <CalendarIcon className="w-4 h-4 text-forest" />
              {trip.dates}
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-gray-600">
              <ClockIcon className="w-4 h-4 text-forest" />
              {trip.duration}
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-gray-600">
              <svg className="w-4 h-4 text-forest" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              Hosted by {trip.host.name}
            </div>
            <div className="ml-auto text-right">
              <span className="font-bold text-gray-900 text-xl">
                &#8377;{trip.price.toLocaleString("en-IN")}
              </span>
              {trip.originalPrice && (
                <span className="text-[13px] text-gray-400 line-through ml-2">
                  &#8377;{trip.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
              {trip.savings && (
                <span className="block text-[12px] font-semibold text-forest">
                  Save &#8377;{trip.savings.toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>

          {/* Highlights */}
          <div className="py-5 border-b border-gray-100">
            <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">Trip Highlights</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {trip.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-[13px] text-gray-600">
                  <svg className="w-4 h-4 text-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {h}
                </div>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div className="py-5 border-b border-gray-100">
            <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Day-by-Day Itinerary</h3>
            <div className="space-y-4">
              {trip.itinerary.map((item) => (
                <div key={item.day} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center">
                    <span className="text-[12px] font-bold text-forest">D{item.day}</span>
                  </div>
                  <div className="pt-1">
                    <h4 className="text-[14px] font-bold text-gray-900">{item.title}</h4>
                    <p className="text-[13px] text-gray-500 leading-relaxed mt-0.5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Includes / Excludes */}
          <div className="py-5 grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">What&apos;s Included</h3>
              <ul className="space-y-1.5">
                {trip.includes.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-gray-600">
                    <svg className="w-4 h-4 text-forest shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">Not Included</h3>
              <ul className="space-y-1.5">
                {trip.excludes.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-gray-500">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
        </div>

        {/* CTA — fixed at bottom */}
        <div className="flex flex-col sm:flex-row gap-3 p-5 sm:px-7 border-t border-gray-100 bg-white rounded-b-2xl shrink-0">
          <a
            href={`mailto:info@nomadifly.com?subject=Booking: ${trip.name}`}
            className="flex-1 text-center bg-forest hover:bg-forest-dark text-white text-[14px] font-semibold py-3 rounded-xl transition-all cursor-pointer hover:shadow-lg"
          >
            Book This Trip
          </a>
          <a
            href={`https://wa.me/?text=Hi! I'm interested in the ${trip.name} trip.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-white border-2 border-forest text-forest text-[14px] font-semibold py-3 rounded-xl transition-all cursor-pointer hover:bg-forest/5"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
