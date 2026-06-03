"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { PhoneIcon, MenuIcon, CloseIcon } from "@/components/icons";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <svg className="w-8 h-8" viewBox="0 0 42 41" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill="#C4973B" d="M20.6035 40.0799C31.6493 40.0799 40.6035 31.1256 40.6035 20.0799C40.6035 9.03425 31.6493 0.0799561 20.6035 0.0799561C9.55781 0.0799561 0.603516 9.03425 0.603516 20.0799C0.603516 31.1256 9.55781 40.0799 20.6035 40.0799ZM23.6905 15.5325C25.3953 13.8276 25.3953 11.0635 23.6905 9.35861C21.9856 7.65373 19.2215 7.65373 17.5166 9.35861C15.8118 11.0635 15.8118 13.8276 17.5166 15.5325L20.6035 18.6194L23.6905 15.5325ZM25.151 23.1669C26.8559 24.8718 29.62 24.8718 31.3249 23.1669C33.0297 21.462 33.0297 18.6979 31.3249 16.993C29.62 15.2882 26.8559 15.2882 25.151 16.993L22.0641 20.08L25.151 23.1669ZM23.6905 30.8013C25.3953 29.0964 25.3953 26.3323 23.6905 24.6274L20.6035 21.5405L17.5166 24.6274C15.8118 26.3323 15.8118 29.0964 17.5166 30.8013C19.2215 32.5062 21.9856 32.5062 23.6905 30.8013ZM9.88214 23.1669C8.17731 21.462 8.17731 18.6979 9.88214 16.993C11.5871 15.2882 14.3512 15.2882 16.0561 16.993L19.143 20.08L16.0561 23.1669C14.3512 24.8718 11.5871 24.8718 9.88214 23.1669Z" clipRule="evenodd" fillRule="evenodd" />
            </svg>
            <span className="text-[18px] font-bold tracking-wider">
              NOMADI<span className="text-gold">FLY</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[13px] text-white/80 hover:text-white transition-colors font-medium after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="mailto:info@nomadifly.com"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 transition-colors"
              aria-label="Email us"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
            </a>
            <a
              href="tel:+91"
              className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
            </a>
            <Link
              href="/custom-trips"
              className="bg-gold hover:bg-gold-dark text-white text-[13px] font-semibold px-6 py-2.5 rounded-full transition-all shadow-[0_0_20px_rgba(196,151,59,0.3)] hover:shadow-[0_0_25px_rgba(196,151,59,0.5)] hover:-translate-y-px"
            >
              Plan a Trip
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-forest-dark/95 backdrop-blur-sm border-t border-white/10">
          <nav className="flex flex-col px-6 py-5 gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/80 hover:text-white py-1.5"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-4 border-t border-white/10 mt-1">
              <a
                href="tel:+91"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80"
              >
                <PhoneIcon className="w-4 h-4" />
              </a>
              <Link
                href="/custom-trips"
                className="bg-gold text-white text-sm font-semibold px-5 py-2 rounded-full"
              >
                Plan a Trip
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
