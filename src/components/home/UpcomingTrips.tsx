"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { TRIPS } from "@/lib/constants";
import {
  HeartIcon,
  CalendarIcon,
  ClockIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
} from "@/components/icons";
import TripModal from "./TripModal";

type Trip = (typeof TRIPS)[number];

export default function UpcomingTrips() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -340 : 340,
      behavior: "smooth",
    });
  }

  return (
    <section id="upcoming-trips" className="py-14 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-2">
              Upcoming Trips
            </p>
            <h2 className="font-serif text-2xl sm:text-[28px] text-gray-900 leading-snug">
              Handpicked journeys, ready when you are.
            </h2>
          </div>
          <a
            href="/trips"
            className="max-sm:hidden flex items-center gap-1.5 text-[13px] font-medium text-gray-600 hover:text-forest transition-colors"
          >
            View all trips
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:pl-[max(1.5rem,calc((100%-80rem)/2+1.5rem))] lg:pr-8 snap-x snap-mandatory pb-2"
        >
          {TRIPS.map((trip) => (
            <article
              key={trip.id}
              className="min-w-72 sm:min-w-78 shrink-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 snap-start flex flex-col hover:-translate-y-1 group/card"
            >
              {/* Image */}
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={trip.image}
                  alt={trip.name}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
                {/* Tag */}
                <span
                  className={`absolute bottom-3 right-3 ${trip.tagColor} text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-md`}
                >
                  {trip.tag}
                </span>
                {/* Heart */}
                <button
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
                  aria-label="Save trip"
                >
                  <HeartIcon className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[11px] text-gray-400 mb-0.5">{trip.location}</p>
                <h3 className="font-bold text-gray-900 text-[14px] leading-snug mb-2">
                  {trip.name}
                </h3>

                <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3" />
                    {trip.dates}
                  </span>
                  <span className="flex items-center gap-1">
                    <ClockIcon className="w-3 h-3" />
                    {trip.duration}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-bold text-gray-900 text-[15px]">
                      &#8377;{trip.price.toLocaleString("en-IN")}
                    </span>
                    {trip.originalPrice && (
                      <span className="text-[12px] text-gray-400 line-through ml-1.5">
                        &#8377;{trip.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                    {trip.savings && (
                      <span className="block text-[11px] font-semibold text-forest mt-0.5">
                        Save &#8377;{trip.savings.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-coral">
                    {trip.spotsLeft} Spots Left
                  </span>
                </div>

                {/* Host */}
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100 mb-3">
                  <div className="w-6 h-6 rounded-full bg-forest/10 flex items-center justify-center shrink-0">
                    <span className="text-[8px] font-bold text-forest">N</span>
                  </div>
                  <span className="text-[11px] text-gray-400">
                    Hosted by {trip.host.name}
                  </span>
                </div>

                {/* CTA */}
                <button
                  onClick={() => setSelectedTrip(trip)}
                  className="mt-auto w-full text-center bg-forest hover:bg-forest-dark text-white text-[12px] font-semibold py-2.5 rounded-lg transition-all cursor-pointer group/btn"
                >
                  View Trip Plan <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">&rarr;</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Scroll buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-[35%] -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center transition-shadow max-sm:hidden sm:flex cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon className="w-5 h-5 text-gray-500" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-[35%] -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center transition-shadow max-sm:hidden sm:flex cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRightIcon className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Mobile link */}
      <div className="sm:hidden text-center mt-6">
        <a
          href="/trips"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-forest"
        >
          View all trips
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </a>
      </div>
      {selectedTrip && (
        <TripModal trip={selectedTrip} onClose={() => setSelectedTrip(null)} />
      )}
    </section>
  );
}
