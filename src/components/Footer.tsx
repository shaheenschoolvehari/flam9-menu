"use client";

import React, { useEffect, useState } from "react";
import { MENU_CATEGORIES } from "@/data/categories";
import {
  FlameLogoMark,
  FooterPizzaWheelArt,
  RestaurantStampSeal,
  ServiceHighlightsMiniCards,
  WavyDivider,
} from "./MenuArtwork";

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="relative bg-[#141414] text-white overflow-hidden">
        {/* Wavy transition from Dark Charcoal section into Footer */}
        <WavyDivider fill="#141414" bg="#1b1b1b" />

        <div className="max-w-7xl mx-auto px-4 pt-10 pb-10 sm:pb-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            {/* Left: FLAME 9 Cover Branding + Rotating Seal & 3 Service Mini-Cards */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <FlameLogoMark />
                  <p className="text-xs font-bold tracking-[0.26em] text-[#f5a623] uppercase">
                    CREAVE BITE REPEAT
                  </p>
                  <p className="text-sm font-semibold text-neutral-300 tracking-wide uppercase">
                    DINE IN • TAKE AWAY • DELIVERY
                  </p>
                  <p className="text-sm text-neutral-400">
                    Main Peoples Colony Road, Vehari
                  </p>
                </div>
                <RestaurantStampSeal className="w-16 h-16 sm:w-24 sm:h-24 shrink-0" />
              </div>

              <ServiceHighlightsMiniCards />

              <a
                href="tel:03026458000"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d92027] hover:bg-[#b8181f] text-sm font-bold text-white transition-colors"
              >
                <span>Order / Info: 0302-6458000</span>
              </a>
            </div>

            {/* Center/Right: Quick Menu Links (Howdy-inspired clean footer links) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#fde100] mb-4">
                  Quick Menu Jump
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-sm">
                  {MENU_CATEGORIES.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      className="px-3 py-2 rounded-xl bg-white/5 hover:bg-[#d92027]/25 border border-white/10 hover:border-[#d92027]/60 text-neutral-200 hover:text-white transition-all font-medium"
                    >
                      {cat.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Subtle diagonal culinary pattern accent strip */}
              <div className="h-3 w-full rounded-full pattern-diagonal-gold border border-white/10" />
            </div>
          </div>

          {/* Balanced Agency Credit Strip */}
          <div className="pt-5 pb-5 border-b border-white/10">
            <a
              href="https://www.falconswift.online"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-[#f5a623]/50 px-4 py-3 sm:px-5 sm:py-3.5 transition-all text-center sm:text-left"
            >
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5">
                <span className="text-xs sm:text-sm font-medium text-neutral-300">
                  Designed &amp; Managed by
                </span>
                <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-[#fde100] group-hover:text-white transition-colors">
                  Falcon Swift Pvt. Ltd.
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 group-hover:text-[#fde100] transition-colors whitespace-nowrap shrink-0">
                <span>www.falconswift.online</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>

          {/* Bottom Bar + PDF Half-Pizza Line-Art Wheel */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} FLAME 9 — Main Peoples Colony
              Road, Vehari. All menu prices in PKR.
            </p>
            <a
              href="#top"
              className="shrink-0 text-neutral-300 hover:text-[#fde100] font-semibold transition-colors"
            >
              Back to Top &uarr;
            </a>
          </div>
        </div>

        {/* Decorative bottom half-pizza line art matching PDF Page 1 cover (static, non-rotating) */}
        <div className="flex justify-center pointer-events-none select-none mt-2 opacity-75">
          <FooterPizzaWheelArt className="w-64 sm:w-80 h-auto" />
        </div>
      </footer>

      {/* Floating Back to Top Button (Shown on scroll; floating phone icon removed) */}
      {showBackToTop && (
        <div className="fixed bottom-4 right-4 z-50">
          <a
            href="#top"
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#242424] hover:bg-[#333333] border border-white/25 text-[#fde100] shadow-lg shadow-black/50 flex items-center justify-center transition-transform hover:scale-110"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path
                d="M12 19V5M12 5L6 11M12 5L18 11"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      )}
    </>
  );
}
