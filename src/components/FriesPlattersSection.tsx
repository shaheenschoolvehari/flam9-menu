"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  DRUMSTICK_TIERS,
  FRIES_ITEMS,
  NUGGET_ITEMS,
  PLATTER_ITEMS,
} from "@/data/friesPlatters";
import {
  ChiliSparkAccent,
  DipSauceBowlAccent,
  DrumsticksSketchArt,
  FriesSketchArt,
  HotSteamWisps,
  MenuElementIcon,
  OreganoLeafAccent,
  PlatterSketchArt,
  RedRibbonWave,
  WavyDivider,
} from "./MenuArtwork";
import { ScrollFoodDecor } from "./ScrollFoodDecor";

interface SectionSearchProps {
  searchQuery: string;
}

export function FriesDrumsticksSection({ searchQuery }: SectionSearchProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredFries = FRIES_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.prices.some((p) => p.toLowerCase().includes(q)) ||
      "fries".includes(q)
  );

  const filteredNuggets = NUGGET_ITEMS.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.pcs5.toLowerCase().includes(q) ||
      item.pcs10.toLowerCase().includes(q) ||
      "chicken nuggets".includes(q)
  );

  const showDrumsticks =
    !q ||
    "crispy drumsticks".includes(q) ||
    "dip sauce".includes(q) ||
    DRUMSTICK_TIERS.some(
      (t) => t.qty.toLowerCase().includes(q) || t.price.toLowerCase().includes(q)
    );

  const showFriesBlock = filteredFries.length > 0 || filteredNuggets.length > 0;

  if (q && !showFriesBlock && !showDrumsticks) {
    return null;
  }

  return (
    <section
      id="fries-chicken"
      className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-white text-[#1b1b1b]"
    >
      {/* Corner & edge scroll-animated food elements */}
      <ScrollFoodDecor
        kind="fries"
        tone="light"
        className="absolute top-2 -left-10 sm:-left-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52"
        rotateRange={[-16, 8]}
        yRange={[20, -24]}
      />
      <ScrollFoodDecor
        kind="drumstick"
        tone="light"
        className="absolute top-[55%] -right-10 sm:-right-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52"
        rotateRange={[14, -14]}
        yRange={[24, -24]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-14 sm:pb-16 space-y-12">
        {/* ================= 1. FRIES & CHICKEN ================= */}
        {showFriesBlock && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="text-center max-w-2xl mx-auto mb-8"
            >
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d92027] mb-1">
                Crispy Sides &amp; Starters
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                <ChiliSparkAccent className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#1b1b1b]">
                  Fries &amp; Chicken
                </h2>
                <OreganoLeafAccent className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
              </div>
              <RedRibbonWave className="w-full max-w-md mx-auto h-5 mt-2" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Main Fries & Nuggets Menu Box */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-8 rounded-3xl bg-[#fafafa] border-2 border-neutral-200 shadow-sm p-4 sm:p-7 space-y-6"
              >
                {filteredFries.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b-2 border-[#d92027]/20 pb-2.5 mb-3">
                      <div className="flex items-center gap-2">
                        <MenuElementIcon
                          kind="fries"
                          className="w-5 h-5 sm:w-6 sm:h-6 text-[#1b1b1b] shrink-0"
                        />
                        <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide">
                          Loaded &amp; Classic Fries
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                        <span className="min-w-[54px] sm:min-w-[64px] text-center px-2 py-0.5 rounded bg-neutral-200 text-neutral-700">
                          Reg
                        </span>
                        <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 py-0.5 rounded bg-[#d92027] text-white">
                          Large
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-neutral-200">
                      {filteredFries.map((item) => (
                        <div
                          key={item.id}
                          className="py-3 px-2 -mx-2 rounded-xl hover:bg-red-50/70 transition-colors flex items-center justify-between gap-2 sm:gap-3"
                        >
                          <span className="font-bold text-sm sm:text-lg text-[#1b1b1b] leading-snug">
                            {item.name}
                          </span>
                          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 font-display text-sm sm:text-lg font-bold">
                            <span className="min-w-[54px] sm:min-w-[64px] text-center px-2 sm:px-2.5 py-1 rounded-lg bg-white border border-neutral-300 text-[#1b1b1b]">
                              {item.prices[0]}
                            </span>
                            <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 sm:px-2.5 py-1 rounded-lg bg-[#232323] text-white">
                              {item.prices[1]}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredNuggets.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b-2 border-[#d92027]/20 pb-2.5 mb-3">
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#d92027]">
                        Chicken Nuggets
                      </h3>
                      <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                        <span className="min-w-[54px] sm:min-w-[64px] text-center px-2 py-0.5 rounded bg-[#d92027] text-white">
                          5-PCS
                        </span>
                        <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 py-0.5 rounded bg-[#1b1b1b] text-[#fde100]">
                          10-PCS
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-neutral-200">
                      {filteredNuggets.map((item) => (
                        <div
                          key={item.id}
                          className="py-3 px-2 -mx-2 rounded-xl hover:bg-red-50/70 transition-colors flex items-center justify-between gap-2 sm:gap-3"
                        >
                          <span className="font-bold text-sm sm:text-lg text-[#1b1b1b] leading-snug">
                            {item.name}
                          </span>
                          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 font-display text-sm sm:text-lg font-bold">
                            <span className="min-w-[54px] sm:min-w-[64px] text-center px-2 sm:px-2.5 py-1 rounded-lg bg-white border border-[#d92027]/40 text-[#d92027]">
                              {item.pcs5}
                            </span>
                            <span className="min-w-[56px] sm:min-w-[68px] text-center px-2 sm:px-2.5 py-1 rounded-lg bg-[#d92027] text-white">
                              {item.pcs10}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* PDF Vector Fries Illustration Feature Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-4 rounded-3xl bg-[#1f1f1f] text-white p-6 flex flex-col items-center justify-center text-center border-2 border-[#d92027]/40 shadow-xl"
              >
                <div className="flex flex-col items-center mb-3">
                  <HotSteamWisps className="w-20 h-11 -mb-2" />
                  <div className="animate-float-slow">
                    <FriesSketchArt className="w-40 h-40" />
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#fde100] text-[#1b1b1b] text-xs font-extrabold uppercase tracking-wider mb-2">
                  Freshly Fried
                </span>
                <p className="font-display text-2xl font-bold uppercase tracking-wide">
                  Golden Crispy &amp; Loaded
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xs">
                  Available in Regular &amp; Large portions, plus crispy 5-Pcs
                  &amp; 10-Pcs Nugget packs.
                </p>
              </motion.div>
            </div>
          </div>
        )}

        {/* ================= 2. CRISPY DRUMSTICKS ================= */}
        {showDrumsticks && (
          <div id="crispy-drumsticks" className="scroll-mt-36 sm:scroll-mt-40">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border-2 border-[#d92027]/25 bg-white shadow-lg overflow-hidden"
            >
              <div className="bg-[#d92027] px-5 sm:px-6 py-3.5 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                  Crispy Drumsticks
                </h2>
                <span className="inline-block self-center sm:self-auto px-3 py-0.5 rounded-full bg-black/25 text-[#fde100] text-xs font-bold uppercase tracking-wider">
                  Served With Dip Sauce
                </span>
              </div>

              <div className="p-4 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
                <div className="md:col-span-5 flex items-center justify-center sm:justify-start gap-3 sm:gap-4">
                  <div className="flex flex-col items-center shrink-0">
                    <HotSteamWisps
                      color="rgba(217, 32, 39, 0.58)"
                      className="w-14 h-9 -mb-2.5"
                    />
                    <div className="animate-float-slow">
                      <DrumsticksSketchArt className="w-24 h-20 sm:w-32 sm:h-28" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#1b1b1b]">
                        Drumsticks
                      </h3>
                      <DipSauceBowlAccent className="w-7 h-6 shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-600 mt-0.5">
                      Served With Dip Sauce
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 grid grid-cols-3 gap-1.5 sm:gap-3">
                  {DRUMSTICK_TIERS.map((tier) => (
                    <motion.div
                      key={tier.qty}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="rounded-2xl bg-[#fafafa] border-2 border-neutral-200 hover:border-[#d92027] p-2 sm:p-4 text-center transition-colors shadow-sm"
                    >
                      <span className="inline-block px-1.5 sm:px-2.5 py-0.5 rounded-md bg-[#d92027] text-white font-display text-[11px] sm:text-sm font-bold tracking-wider uppercase mb-1.5 sm:mb-2 whitespace-nowrap">
                        {tier.qty}
                      </span>
                      <p className="font-display text-base sm:text-2xl font-bold text-[#1b1b1b] whitespace-nowrap">
                        {tier.price}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Wave transition into Dark Charcoal PASTA / BURGER / SANDWICH */}
      <WavyDivider fill="#1b1b1b" bg="#ffffff" />
    </section>
  );
}

export function PlattersSection({ searchQuery }: SectionSearchProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredPlatters = PLATTER_ITEMS.filter(
    (platter) =>
      !q ||
      platter.name.toLowerCase().includes(q) ||
      platter.price.toLowerCase().includes(q) ||
      platter.items.some((line) => line.toLowerCase().includes(q)) ||
      "platters".includes(q)
  );

  if (q && filteredPlatters.length === 0) {
    return null;
  }

  return (
    <section
      id="platters"
      className="scroll-mt-36 sm:scroll-mt-40 relative overflow-hidden bg-white text-[#1b1b1b]"
    >
      {/* White wavy transition out of Crimson Red Its Trending */}
      <WavyDivider fill="#ffffff" bg="#c81b22" />

      {/* Edge & corner accents */}
      <ScrollFoodDecor
        kind="shawarma"
        tone="light"
        className="absolute top-12 -right-10 sm:-right-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[-10, 14]}
        yRange={[20, -20]}
      />
      <ScrollFoodDecor
        kind="wings"
        tone="light"
        className="absolute -bottom-6 -left-10 sm:-left-8"
        sizeClass="w-32 h-32 sm:w-44 sm:h-44"
        rotateRange={[12, -12]}
        yRange={[16, -16]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-14 sm:pb-16">
        <div className="rounded-2xl bg-[#d92027] px-6 py-3.5 mb-6 text-center shadow-md">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wider text-white">
            Platters
          </h2>
        </div>

        <div
          className={`grid gap-5 ${
            filteredPlatters.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {filteredPlatters.map((platter, idx) => (
            <motion.article
              key={platter.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-3xl bg-[#fafafa] border-2 border-neutral-200 hover:border-[#d92027] p-5 sm:p-6 shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#1b1b1b] group-hover:text-[#d92027] transition-colors">
                    {platter.name}
                  </h3>
                  <span className="px-3 py-1 rounded-lg bg-[#232323] group-hover:bg-[#d92027] text-white font-display text-lg font-bold transition-colors">
                    {platter.price}
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm sm:text-base font-medium text-neutral-700">
                  {platter.items.map((line, lineIdx) => (
                    <li key={lineIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d92027] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PDF Platter Vector Sketch */}
              <div className="shrink-0 self-center sm:self-end rounded-2xl bg-white border border-neutral-200 p-3 group-hover:scale-105 transition-transform">
                <PlatterSketchArt className="w-28 h-20" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
