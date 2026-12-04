"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FlameLogoMark,
  MenuElementIcon,
  RestaurantStampSeal,
  WavyDivider,
} from "./MenuArtwork";
import type { MenuIconKind } from "@/data/categories";

const HERO_ELEMENTS: { kind: MenuIconKind; label: string; delay: number }[] = [
  { kind: "pizza", label: "Pizzas", delay: 0 },
  { kind: "burger", label: "Burgers", delay: 0.35 },
  { kind: "fries", label: "Fries", delay: 0.7 },
  { kind: "drumstick", label: "Drumsticks", delay: 1.05 },
];

const HERO_EMBERS = [
  { left: "12%", size: 6, duration: 5.5, delay: 0 },
  { left: "24%", size: 4, duration: 7.2, delay: 1.1 },
  { left: "38%", size: 5, duration: 6.4, delay: 0.6 },
  { left: "54%", size: 4, duration: 8.0, delay: 1.8 },
  { left: "72%", size: 5, duration: 6.8, delay: 0.4 },
  { left: "86%", size: 6, duration: 5.8, delay: 1.5 },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#242424] min-h-[500px] sm:min-h-[560px] md:min-h-[600px] lg:min-h-[650px] 2xl:min-h-[680px] flex flex-col justify-between"
    >
      {/* Full-Section Background Layer 1: Seamless blurred ambient edge fill */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden hidden sm:block">
        <img
          src="/images/flame9-hero.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="w-full h-full object-cover object-center scale-110 blur-xl opacity-65"
        />
      </div>

      {/* Full-Section Background Layer 2: Crisp FLAME 9 building constrained inside max-w-[1536px] so ultrawide monitors stay balanced */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{
          opacity: 1,
          scale: [1, 1.035, 1],
        }}
        transition={{
          opacity: { duration: 0.9, ease: "easeOut" },
          scale: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute inset-0 pointer-events-none select-none flex items-center justify-center will-change-transform"
      >
        <div className="w-full max-w-[1536px] h-full mx-auto flex items-center justify-center md:justify-end">
          <img
            src="/images/flame9-hero.jpg"
            alt="FLAME 9 Restaurant Building — Main Peoples Colony Road, Vehari"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover md:object-contain object-center md:object-right opacity-95 md:[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_92%,transparent_100%)]"
          />
        </div>
      </motion.div>

      {/* Atmospheric Dark Scrims for crisp text readability on top of the building background */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/75 via-black/60 to-black/80 md:bg-gradient-to-r md:from-[#121212]/95 md:via-[#121212]/72 md:to-black/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-black/70 to-transparent"
        aria-hidden="true"
      />

      {/* Warm Ambient Flame Ember Particles gently rising across the hero */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {HERO_EMBERS.map((ember, idx) => (
          <motion.span
            key={idx}
            initial={{ y: "105%", opacity: 0 }}
            animate={{
              y: ["105%", "15%"],
              opacity: [0, 0.75, 0],
              x: [0, idx % 2 === 0 ? 18 : -18, 0],
            }}
            transition={{
              duration: ember.duration,
              delay: ember.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute bottom-0 rounded-full bg-gradient-to-t from-[#d92027] to-[#fde100] blur-[1px]"
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
            }}
          />
        ))}
      </div>

      {/* Overlay Foreground Content with Staggered Entrance Choreography */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:py-12 lg:py-14 flex flex-col justify-center">
        <div className="max-w-xl flex flex-col items-center md:items-start text-center md:text-left">
          {/* Animated Service Badge */}
          <motion.span
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-[#d92027]/85 backdrop-blur-sm border border-[#fde100]/40 text-[#fde100] text-[11px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase mb-4 sm:mb-5 shadow-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#fde100] animate-ping" />
            <span>Dine In • Take Away • Delivery</span>
          </motion.span>

          {/* Animated Brand Lockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <FlameLogoMark className="mb-3 drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]" />
          </motion.div>

          {/* Tagline with Animated Expanding Gold Rules */}
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
              className="origin-right h-[2px] w-5 sm:w-10 bg-[#f5a623]"
            />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
              className="text-[11px] sm:text-sm font-bold tracking-[0.18em] sm:tracking-[0.26em] text-[#fde100] uppercase drop-shadow whitespace-nowrap"
            >
              CREAVE BITE REPEAT
            </motion.p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
              className="origin-left h-[2px] w-5 sm:w-10 bg-[#f5a623]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: "easeOut" }}
            className="text-neutral-100 text-sm sm:text-base max-w-md mb-6 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          >
            Signature Pizzas, Loaded Deals, Flame-Grilled Burgers, Crispy
            Drumsticks, Platters &amp; Wraps — explore our complete menu in one
            clean scroll.
          </motion.p>

          {/* PDF Cover 4 Mini Line-Art Food Elements with Spring Hover Pop */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-4 mb-6 sm:mb-7">
            {HERO_ELEMENTS.map((item, idx) => (
              <motion.div
                key={item.kind}
                initial={{ opacity: 0, y: 18, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.4 + idx * 0.08,
                  duration: 0.45,
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                }}
                whileHover={{ y: -6, scale: 1.08, rotate: idx % 2 === 0 ? -4 : 4 }}
                className="group flex flex-col items-center gap-1.5 cursor-default"
              >
                <div
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-black/65 backdrop-blur-md border border-white/20 group-hover:border-[#fde100] group-hover:bg-[#d92027]/30 flex items-center justify-center text-white shadow-lg shadow-black/40 animate-float-slow transition-colors"
                  style={{ animationDelay: `${item.delay}s` }}
                >
                  <MenuElementIcon
                    kind={item.kind}
                    className="w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform"
                  />
                </div>
                <span className="text-[11px] font-semibold text-neutral-200 group-hover:text-[#fde100] drop-shadow transition-colors">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Hero CTA Buttons with Animated Scroll Arrow & Hover Sheen */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3 w-full sm:w-auto"
          >
            <motion.a
              href="#category-strip"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#d92027] hover:bg-[#be181f] text-white font-display text-base sm:text-lg tracking-wider uppercase shadow-xl shadow-black/50 transition-colors group"
            >
              <span>Explore Menu</span>
              <motion.svg
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path
                  d="M12 5V19M12 19L6 13M12 19L18 13"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.a>

            <motion.a
              href="tel:03026458000"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/25 hover:border-[#f5a623]/70 text-white font-semibold text-xs sm:text-base shadow-lg transition-colors text-center"
            >
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse shrink-0" />
              <span>Main Peoples Colony Rd, Vehari • 0302-6458000</span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Rotating Circular Restaurant Stamp Seal in bottom-right clear area */}
      <div className="hidden lg:block absolute bottom-16 right-8 z-20 pointer-events-none">
        <RestaurantStampSeal className="w-28 h-28 drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]" />
      </div>

      {/* Signature Wavy Ribbon Transition into Category Explorer Strip */}
      <div className="relative z-10">
        <WavyDivider fill="#d92027" />
      </div>
    </section>
  );
}
