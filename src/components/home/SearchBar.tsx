"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { SearchIcon } from "@/components/icons";

const MONTHS = [
  "Any Month",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const TRIP_TYPES = [
  "All Types",
  "Festival Special",
  "Creator-led",
  "Slow Travel",
  "Customizable",
];

const DURATIONS = ["Any Duration", "5–7 Days", "8–10 Days", "11+ Days"];

type FieldKey = "month" | "tripType" | "duration";

const FIELD_ICONS = {
  destination: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  month: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  tripType: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  duration: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
};

export default function SearchBar() {
  const [month, setMonth] = useState("Any Month");
  const [tripType, setTripType] = useState("All Types");
  const [duration, setDuration] = useState("Any Duration");
  const [openDropdown, setOpenDropdown] = useState<FieldKey | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownPos, setDropdownPos] = useState({ left: 0, top: 0 });

  const fields: {
    key: FieldKey | "destination";
    label: string;
    value: string;
    icon: React.ReactNode;
    options?: string[];
    setter?: (v: string) => void;
  }[] = [
    { key: "destination", label: "Destination", value: "Bhutan", icon: FIELD_ICONS.destination },
    { key: "month", label: "Month", value: month, icon: FIELD_ICONS.month, options: MONTHS, setter: setMonth },
    { key: "tripType", label: "Trip Type", value: tripType, icon: FIELD_ICONS.tripType, options: TRIP_TYPES, setter: setTripType },
    { key: "duration", label: "Duration", value: duration, icon: FIELD_ICONS.duration, options: DURATIONS, setter: setDuration },
  ];

  const updateDropdownPos = useCallback((key: FieldKey) => {
    const btn = buttonRefs.current[key];
    const container = containerRef.current;
    if (!btn || !container) return;
    const btnRect = btn.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    setDropdownPos({
      left: btnRect.left - containerRect.left + btnRect.width / 2,
      top: btnRect.bottom - containerRect.top + 8,
    });
  }, []);

  useEffect(() => {
    if (openDropdown) updateDropdownPos(openDropdown);
  }, [openDropdown, updateDropdownPos]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        !Object.values(buttonRefs.current).some((btn) => btn?.contains(e.target as Node))
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeField = openDropdown ? fields.find((f) => f.key === openDropdown) : null;

  function handleSearch() {
    const section = document.getElementById("upcoming-trips");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div ref={containerRef} className={`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 -mt-8 relative ${openDropdown ? "z-50" : "z-20"}`}>
      <div className="bg-white rounded-full shadow-xl border border-gray-100 px-2 py-2 flex items-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5">
        <div className="flex items-center flex-1 overflow-x-auto">
          {fields.map((field, i) => (
            <div key={field.key} className="flex items-center">
              <button
                ref={(el) => { buttonRefs.current[field.key] = el; }}
                onClick={() => {
                  if (field.key === "destination") return;
                  setOpenDropdown(openDropdown === field.key ? null : (field.key as FieldKey));
                }}
                className={`flex items-center gap-2.5 px-4 py-2 rounded-full transition-colors whitespace-nowrap ${
                  openDropdown === field.key
                    ? "bg-forest/5 ring-1 ring-forest/20"
                    : "hover:bg-gray-50"
                } cursor-pointer`}
              >
                <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-forest shrink-0">
                  {field.icon}
                </span>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-medium leading-none mb-0.5">
                    {field.label}
                  </span>
                  <span className="block text-[13px] font-semibold text-gray-800 leading-none">
                    {field.value}
                  </span>
                </div>
                {field.key !== "destination" && (
                  <svg
                    className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${
                      openDropdown === field.key ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                )}
              </button>
              {i < fields.length - 1 && (
                <div className="w-px h-8 bg-gray-200 shrink-0" />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleSearch}
          className="bg-gold hover:bg-gold-dark text-white rounded-full px-6 py-3 text-[13px] font-semibold flex items-center gap-2 transition-all duration-300 shrink-0 ml-2 hover:shadow-lg cursor-pointer"
        >
          Search Trips
          <SearchIcon className="w-4 h-4" />
        </button>
      </div>

      {openDropdown && activeField?.options && activeField.setter && (
        <div
          ref={dropdownRef}
          className="absolute bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 w-48 z-100"
          style={{ left: dropdownPos.left - 96, top: dropdownPos.top }}
        >
          {activeField.options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                activeField.setter!(opt);
                setOpenDropdown(null);
              }}
              className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
                activeField.value === opt
                  ? "text-forest font-semibold bg-cream"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
