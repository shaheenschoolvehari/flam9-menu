"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FlameLogoMark } from "./MenuArtwork";
import { FlameScrollProgress } from "./ScrollFoodDecor";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Navbar({ searchQuery, onSearchChange }: NavbarProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top PDF-inspired service utility strip */}
      <div className="bg-[#121212] border-b border-white/10 text-[11px] sm:text-xs text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium tracking-wider uppercase text-amber-300">
            <span className="inline-block w-2 h-2 rounded-full bg-[#d92027] animate-pulse" />
            <span>Dine In • Take Away • Delivery</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-neutral-300">
            <span>Main Peoples Colony Road, Vehari</span>
            <span className="text-white/25">|</span>
            <a
              href="tel:03026458000"
              className="font-semibold text-white hover:text-[#fde100] transition-colors"
            >
              0302-6458000
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="bg-[#1b1b1b]/95 backdrop-blur-md border-b-2 border-[#d92027] shadow-lg shadow-black/40"
      >
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#top"
            className="shrink-0 focus:outline-none group"
            aria-label="FLAME 9 Home"
          >
            <FlameLogoMark
              compact
              className="group-hover:scale-105 transition-transform duration-200"
            />
          </a>

          {/* Menu Search Bar (No Cart / Pure Menu Navigation) */}
          <div className="flex-1 max-w-md hidden md:block">
            <label className="relative block">
              <span className="sr-only">Search Flame 9 Menu</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M20 20L16.2 16.2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search deals, pizzas, burgers, pasta..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#2a2a2a] border border-white/10 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] transition-all"
              />
            </label>
          </div>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Toggle menu search"
              aria-expanded={mobileSearchOpen}
              className={`md:hidden w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                mobileSearchOpen || searchQuery.trim()
                  ? "border-[#fde100] bg-[#d92027] text-white"
                  : "border-white/15 bg-white/5 hover:bg-white/10 text-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M20 20L16.2 16.2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <a
              href="#category-strip"
              className="px-3 sm:px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors"
            >
              Menu
            </a>
            <a
              href="tel:03026458000"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#d92027] hover:bg-[#b8181f] text-xs sm:text-sm font-bold tracking-wide text-white shadow-md shadow-[#d92027]/30 hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hidden sm:inline">0302-6458000</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </div>

        {/* Collapsible Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search deals, pizzas, burgers, pasta..."
              autoFocus
              className="w-full px-4 py-2 rounded-full bg-[#2a2a2a] border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#f5a623]"
            />
          </div>
        )}

        {/* Glowing Scroll Progress Indicator */}
        <FlameScrollProgress />
      </motion.nav>
    </header>
  );
}
