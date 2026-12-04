"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BURGER_ITEMS,
  PASTA_ITEMS,
  SANDWICH_ITEMS,
} from "@/data/pastaBurgers";
import {
  BurgerSketchArt,
  ChiliSparkAccent,
  DipSauceBowlAccent,
  HotSteamWisps,
  MenuElementIcon,
  PastaSketchArt,
  SandwichSketchArt,
} from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface PastaBurgersSectionProps {
  searchQuery: string;
}

export function PastaBurgersSection({ searchQuery }: PastaBurgersSectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredPasta = PASTA_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.halfPrice.toLowerCase().includes(q) ||
      item.fullPrice.toLowerCase().includes(q) ||
      "pasta".includes(q)
  );

  const filteredBurgers = BURGER_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.price.toLowerCase().includes(q) ||
      (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
      "burger".includes(q)
  );

  const filteredSandwiches = SANDWICH_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.price.toLowerCase().includes(q) ||
      "sandwich".includes(q) ||
      "fries dip sauce".includes(q)
  );

  const hasPastaOrBurger =
    filteredPasta.length > 0 || filteredBurgers.length > 0;
  const hasSandwich = filteredSandwiches.length > 0;

  if (q && !hasPastaOrBurger && !hasSandwich) {
    return null;
  }

  return (
    <section
      id="pasta-burgers"
      className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-[#1b1b1b] text-white py-12 sm:py-16"
    >
      {/* Scroll-animated edge & corner accents across Pasta, Burger, Sandwich */}
      <ScrollFoodDecor
        kind="pasta"
        tone="dark"
        className="absolute top-4 -right-10 sm:-right-8"
        sizeClass="w-36 h-36 sm:w-48 sm:h-48"
        rotateRange={[-12, 12]}
        yRange={[24, -24]}
      />
      <ScrollFoodDecor
        kind="burger"
        tone="dark"
        className="absolute top-[42%] -left-12 sm:-left-10"
        sizeClass="w-36 h-36 sm:w-52 sm:h-52"
        rotateRange={[-14, 14]}
        yRange={[28, -28]}
      />
      <ScrollFoodDecor
        kind="pizza-slice"
        tone="dark"
        className="absolute bottom-2 -right-10 sm:-right-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[18, -14]}
        yRange={[20, -20]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 space-y-14">
        {/* ================= PASTA ================= */}
        {filteredPasta.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-[#242424] border border-white/10 shadow-2xl p-4 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left: Pasta Sketch + Header */}
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-[#d92027] flex items-center justify-center text-white">
                    <MenuElementIcon kind="pasta" className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wider">
                    Pasta
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 mb-4">
                  Oven-baked creamy &amp; signature pastas in Half &amp; Full
                  servings.
                </p>
                <div className="flex flex-col items-center">
                  <HotSteamWisps className="w-16 h-9 -mb-2" />
                  <div className="animate-float-slow rounded-2xl bg-[#1a1a1a] border border-white/10 p-3">
                    <PastaSketchArt className="w-24 h-24 sm:w-28 sm:h-28" />
                  </div>
                </div>
              </div>

              {/* Right: Pasta Items with Half / Full Price Columns */}
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/15">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                    Flavour
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-3 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                    <span className="min-w-[54px] sm:min-w-[66px] text-center px-2 sm:px-2.5 py-1 rounded bg-white/10 text-neutral-200">
                      Half
                    </span>
                    <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 sm:px-2.5 py-1 rounded bg-[#d92027] text-white">
                      Full
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-white/10">
                  {filteredPasta.map((item) => (
                    <div
                      key={item.id}
                      className="py-3.5 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-between gap-2 sm:gap-3"
                    >
                      <span className="font-bold text-sm sm:text-lg text-white leading-snug">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 font-display text-sm sm:text-lg font-bold">
                        <span className="min-w-[54px] sm:min-w-[66px] text-center px-2 sm:px-3 py-1 rounded-lg bg-[#181818] border border-white/15 text-neutral-100">
                          {item.halfPrice}
                        </span>
                        <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 sm:px-3 py-1 rounded-lg bg-[#d92027] text-white">
                          {item.fullPrice}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= BURGERS ================= */}
        {filteredBurgers.length > 0 && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#d92027] flex items-center justify-center text-white shadow-lg shadow-[#d92027]/30 shrink-0">
                  <MenuElementIcon
                    kind="burger"
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fde100]">
                    Crispy, Grilled &amp; Signature
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-white leading-none">
                      Burger
                    </h2>
                    <ChiliSparkAccent className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                    <DipSauceBowlAccent className="w-7 h-6 shrink-0" />
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-[#242424] border border-white/10 px-4 py-2">
                <BurgerSketchArt className="w-14 h-14" />
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  {filteredBurgers.length} Choices
                </span>
              </div>
            </motion.div>

            {/* 4-Column Dark Adaptive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredBurgers.map((burger, idx) => (
                <motion.article
                  key={burger.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min((idx % 4) * 0.05, 0.2),
                  }}
                  whileHover={{
                    y: -4,
                    rotate: idx % 2 === 0 ? -0.6 : 0.6,
                    scale: 1.015,
                  }}
                  className={`card-shimmer group rounded-2xl p-5 border-2 transition-all flex items-center justify-between gap-3 shadow-lg ${
                    burger.isCustom
                      ? "bg-gradient-to-br from-[#2b2218] to-[#1e1e1e] border-[#f5a623]/60 hover:border-[#fde100]"
                      : "bg-[#242424] border-white/10 hover:border-[#d92027]"
                  }`}
                >
                  <div>
                    <h3
                      className={`font-display text-xl font-bold uppercase tracking-wide transition-colors ${
                        burger.isCustom
                          ? "text-[#fde100]"
                          : "text-white group-hover:text-[#fde100]"
                      }`}
                    >
                      {burger.name}
                    </h3>
                    {burger.subtitle ? (
                      <p className="text-xs font-semibold text-amber-200/80 mt-0.5">
                        {burger.subtitle}
                      </p>
                    ) : (
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Freshly prepared to order
                      </p>
                    )}
                  </div>

                  <span
                    className={`shrink-0 px-3 py-1 rounded-lg font-display text-lg font-bold tracking-wide transition-colors ${
                      burger.isCustom
                        ? "bg-[#d92027] text-white px-4"
                        : "bg-[#171717] group-hover:bg-[#d92027] text-[#fde100] group-hover:text-white border border-white/10"
                    }`}
                  >
                    {burger.price}
                  </span>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* ================= SANDWICH ================= */}
        {hasSandwich && (
          <div id="sandwiches" className="scroll-mt-36 sm:scroll-mt-40 pt-2">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#242424] border border-white/15 flex items-center justify-center text-[#fde100] shrink-0">
                  <SandwichSketchArt className="w-9 h-9" />
                </div>
                <div>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-white leading-none">
                    Sandwich
                  </h2>
                  {/* Signature PDF Red Pill Caption */}
                  <span className="inline-block mt-2 px-3.5 py-1 rounded-full bg-[#d92027] text-white text-xs font-bold tracking-wide">
                    Served with French Fries &amp; Dip Sauce
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3-Column Balanced Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredSandwiches.map((sandwich, idx) => (
                <motion.article
                  key={sandwich.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl bg-[#242424] border-2 border-white/10 hover:border-[#d92027] p-5 flex items-center justify-between gap-3 shadow-lg transition-all ${
                    filteredSandwiches.length % 2 === 1 &&
                    idx === filteredSandwiches.length - 1
                      ? "sm:col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#fde100] transition-colors">
                      {sandwich.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Includes French Fries &amp; Dip Sauce
                    </p>
                  </div>

                  <span className="shrink-0 px-3.5 py-1.5 rounded-lg bg-[#d92027] text-white font-display text-xl font-bold tracking-wide">
                    {sandwich.price}
                  </span>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
